# eBalance Backend Deployment

This document records how the `apps/backend` service was containerized and deployed to a Linode
server, the reasoning behind each decision, and the issues hit along the way (so future-you, or
anyone else touching this, doesn't have to rediscover them).

**Live server**: `https://172-239-109-23.sslip.io` (Linode Nanode 1GB, London region)

## Architecture overview

```
Internet
   |
   v
Caddy (ports 80/443, container)  -- automatic HTTPS, reverse proxy
   |
   v
backend (container, port 4000, bound to 127.0.0.1 only)
   |         \
   v          v
Redis        Supabase (managed Postgres, external)
(container)
```

- **Repo**: npm workspaces monorepo (`apps/backend`, `apps/mobile`, `packages/shared`), built with
  Turborepo. Kept as a single repo rather than splitting backend/mobile, since they share
  `packages/shared` and splitting would require publishing it to a registry to keep types in sync.
- **Backend**: Node/Express + Prisma + BullMQ (background jobs run in the same process as the API
  server, not a separate worker container — see "Why no PM2 / no separate worker" below).
- **Database**: Supabase (managed Postgres), not a self-hosted Postgres container.
- **Cache/queue**: Redis, self-hosted in a container on the same server.
- **Reverse proxy / TLS**: Caddy, self-hosted in a container.
- **Server**: Linode Nanode 1GB, London region.

## Why these choices

### Linode region: London
Nigeria has no Linode region. Most Nigerian international bandwidth (submarine cables like MainOne,
WACS, Glo-1, ACE) lands in the UK/Western Europe, so London gives the best latency/peering from
Nigerian ISPs among available regions. Frankfurt was the fallback alternative.

### Linode plan: Nanode 1GB
Chosen for budget reasons over the initially-recommended Linode 4GB. This box only has to run
Redis + the backend + Caddy (Postgres was later removed — see below), so the memory budget is:

| Service | mem_limit | Why |
|---|---|---|
| redis | 64m | Small footprint, Redis is lightweight |
| backend | 400m | Node + Prisma + BullMQ worker in one process |
| caddy | 64m | Reverse proxy only, minimal memory needs |

Total ceiling ~530m, leaving headroom under 1GB for the OS, Docker daemon, and swap. A 2GB swap
file was added on the server as a safety net against OOM kills, since 1GB RAM alone is tight for
even light traffic spikes.

### Supabase instead of a self-hosted Postgres container
Originally planned as a `postgres` service in `docker-compose.yml` (matching local dev). Switched
to Supabase to offload database hosting/backups from the 1GB box entirely — running Postgres
alongside everything else on a Nanode would have left very little memory margin. This also means
the `postgres` service, its `pgdata` volume, and the `POSTGRES_*` env vars were all removed from
`docker-compose.yml` and `.env.production.example` once Supabase was adopted.

### Supabase connection string: Session Pooler, not Direct or Transaction
This took two iterations to get right:
- **Direct connection** (`db.<ref>.supabase.co:5432`) resolves to an **IPv6-only** address unless
  you pay for Supabase's IPv4 add-on. Docker's default bridge network only gives containers IPv4,
  so the backend container could not route to it at all — failed with Prisma error `P1001: Can't
  reach database server`.
- **Transaction pooler** (port 6543) is IPv4-compatible but is designed for brief, stateless
  connections (serverless functions) and has known issues with Prisma running migrations, due to
  PgBouncer transaction-mode prepared-statement caching.
- **Session pooler** (port 5432, host `aws-0-<region>.pooler.supabase.com`) is IPv4-compatible
  *and* behaves like a normal persistent connection — the right fit for a long-running Express +
  BullMQ process, and safe for `prisma migrate deploy`. This is what `DATABASE_URL` uses.

### Caddy for HTTPS, with sslip.io instead of a real domain
No domain was available yet. Two options were considered:
- **Option A (chosen)**: use a free wildcard-DNS service like `sslip.io`, which resolves
  `<ip-with-dashes>.sslip.io` to the literal IP embedded in the hostname. Since it's a real,
  publicly resolvable DNS record, Caddy can issue a genuine Let's Encrypt certificate for it
  automatically — real trusted HTTPS, zero cost, no registration.
- **Option B (rejected)**: skip HTTPS, serve plain HTTP on the raw IP. Faster to wire up, but the
  backend handles JWT auth and passwords — sending those over plaintext was not acceptable even
  for early testing.

The `Caddyfile` uses `{$DOMAIN}` so the same config works whether `DOMAIN` is a real domain (later)
or an sslip.io hostname (now) — just change the env var, no config changes needed.

### Postgres/Redis/backend ports bound to 127.0.0.1
`docker-compose.yml` binds these to `127.0.0.1:<port>` rather than `0.0.0.0:<port>`, so they are
**not** reachable from the public internet — only from other containers on the same Docker network
(via service name, e.g. `redis:6379`) or from `localhost` on the server itself. Caddy is the only
service exposed publicly (ports 80/443). This limits the attack surface: without this, Redis
(no auth configured) and the backend's raw HTTP port would otherwise be openly reachable by anyone
scanning the internet — which does happen (see "Post-deploy" note below).

### Why no PM2
Docker already covers what PM2 would provide here:
- **Auto-restart on crash / reboot**: `restart: unless-stopped` on each service.
- **Log aggregation**: `docker compose logs`.

PM2's cluster mode (multiple Node processes across CPU cores) was deliberately *not* used: the
BullMQ worker runs inside the same process as the Express server (`server.ts` imports the worker
modules directly). Running multiple instances of that process — via PM2 cluster or otherwise —
would mean multiple BullMQ workers competing for the same queues, multiplying memory usage on a
box that's already memory-constrained. Single process is correct at this scale; horizontal scaling
later would be `docker compose up -d --scale backend=N` behind Caddy, on a bigger instance.

## Files created

| File | Purpose |
|---|---|
| `apps/backend/Dockerfile` | Multi-stage build: installs deps, generates Prisma client, builds via Turborepo, ships a lean runtime image |
| `.dockerignore` | Keeps `node_modules`, `apps/mobile`, `.env` files, and stale build artifacts out of the Docker build context |
| `docker-compose.yml` | Orchestrates `redis`, `backend`, `caddy` services |
| `Caddyfile` | Reverse proxy config, automatic HTTPS via `{$DOMAIN}` |
| `.env.production.example` (root) | Template for `DOMAIN` — copied to `.env` on the server |
| `apps/backend/.env.production.example` | Template for backend secrets (JWT, DB, Firebase, OpenAI, CORS) — copied to `apps/backend/.env` on the server |

Both `.env` files are gitignored and only exist on the server — they are not in version control and
must be recreated manually if the server is ever rebuilt.

## Bugs hit during setup, and the fixes

These were all caught by actually running the build/deploy, not by inspection — worth reading if
the deploy ever breaks again after touching the Dockerfile.

1. **`npx --prefix` is not a valid flag.** `--prefix` is an `npm` flag, not `npx`. Used originally
   for the Prisma generate step; fixed to a plain `npx prisma generate --schema=...`.

2. **Prisma client generated in the wrong build stage.** `prisma generate` was originally placed in
   the *runtime* stage, but `tsc` compiles in the *build* stage — meaning TypeScript compiled
   against an un-generated Prisma client and failed with dozens of "Module has no exported member"
   errors (`User`, `ReminderPeriod`, `BudgetThreshold`, etc. all missing). Fixed by moving
   `prisma generate` into the build stage, before `turbo run build`, and changing the runtime
   stage's `node_modules` copy source from the `deps` stage to the `build` stage (since the
   generated client now lives in the `build` stage's `node_modules/.prisma/client`).

3. **`tsconfig.tsbuildinfo` files were tracked in git.** Both `apps/backend/tsconfig.tsbuildinfo`
   and `packages/shared/tsconfig.tsbuildinfo` were committed, carrying stale incremental-build state
   from local development into the Docker build context — this caused a `TS6305` error about
   `packages/shared/dist/index.d.ts` not matching its source. Fixed by adding `*.tsbuildinfo` to
   `.gitignore` and `.dockerignore`, and running `git rm --cached` on both files.

4. **Alpine's `node:20-alpine` image ships without OpenSSL.** Prisma's query engine binary needs to
   detect the system's OpenSSL version to pick the right engine; without it, it logged a warning,
   defaulted to a guess, and then failed at runtime with `Could not parse schema engine response`
   (a non-JSON error from the engine trying to load a missing shared library). Fixed by adding
   `RUN apk add --no-cache openssl` to the base image stage.

5. **Supabase Direct Connection is IPv6-only** — see "Session Pooler" reasoning above. Symptom was
   `P1001: Can't reach database server`.

## Server setup steps (Linode)

```bash
# 1. Swap (critical on 1GB RAM)
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab

# 2. Firewall
sudo ufw allow OpenSSH
sudo ufw allow 80
sudo ufw allow 443
sudo ufw enable

# 3. Docker
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER

# 4. Clone
git clone <repo-url> ebalance
cd ebalance

# 5. Env files (filled in manually on the server, never committed)
cp .env.production.example .env                              # DOMAIN
cp apps/backend/.env.production.example apps/backend/.env    # DATABASE_URL, JWT secrets, etc.

# 6. Deploy
docker compose up -d --build
docker compose exec backend npx prisma migrate deploy
```

## Ongoing deploys

```bash
git pull
docker compose up -d --build
docker compose exec backend npx prisma migrate deploy   # only if new migrations exist
```

## Docker command reference

### Deploying / updating code
```bash
git pull
docker compose up -d --build          # rebuilds only what changed, restarts affected containers
docker compose exec backend npx prisma migrate deploy   # only when there are new migrations
```

### Checking status / health
```bash
docker compose ps                     # container status, ports, uptime
docker compose logs backend           # full logs for one service
docker compose logs -f backend        # follow logs live (Ctrl+C to stop)
docker compose logs --tail=50 backend # last 50 lines
docker compose logs                   # all services interleaved
```

### Restarting things
```bash
docker compose restart backend        # restart one service
docker compose restart                # restart everything
docker compose stop                   # stop all containers (keeps them, doesn't remove)
docker compose start                  # start them back up
docker compose down                   # stop and remove containers (volumes/data persist)
```

### Running one-off commands inside the backend container
```bash
docker compose exec backend sh                          # open a shell inside the running container
docker compose exec backend npx prisma migrate deploy    # run migrations
docker compose exec backend npx prisma studio            # inspect DB (usually easier to run locally against Supabase directly, since Studio's port isn't exposed)
docker compose exec backend node -e "console.log(process.env.NODE_ENV)"  # quick sanity checks
```

### Debugging a crash-looping container
```bash
docker compose ps                     # look for "Restarting" status
docker compose logs --tail=100 backend
docker inspect ebalance-backend-1 --format '{{.State.Health.Status}}'  # if a healthcheck exists
```

### Cleaning up disk space
Safe to run occasionally — won't touch running containers/volumes.
```bash
docker image prune -f                 # remove old dangling images (e.g. previous builds)
docker system df                      # see how much disk Docker is using
```

### Rarely needed, but good to know
```bash
docker compose down && docker compose up -d --build   # full teardown + rebuild (use if things get into a weird state)
docker volume ls                                       # list volumes (caddy_data/caddy_config live here)
```

⚠️ **Avoid `docker compose down -v`** unless volumes are meant to be wiped — this would delete
Caddy's TLS certs (regenerable, no big deal) and, on a setup with a local Postgres, the database
itself. Not a risk currently since Postgres was moved to Supabase, but worth knowing generally.

## Post-deploy notes

- Internet-wide scanners (e.g. "RecordedFuture Global Inventory Crawler") hitting the server in the
  logs is routine background noise once a server is publicly reachable — not a targeted attack.
- `CORS_ORIGIN`, JWT secrets, and any admin-only routes should be reviewed before real user traffic,
  since the endpoint is now publicly discoverable.
- Use `https://172-239-109-23.sslip.io` as the mobile app's `API_BASE_URL`. Swap `DOMAIN` in the
  root `.env` for a real domain later — no other config changes needed.
