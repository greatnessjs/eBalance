# syntax=docker/dockerfile:1

# Build from the monorepo root: docker build -f apps/backend/Dockerfile .

FROM node:20-alpine AS base
RUN apk add --no-cache openssl
WORKDIR /repo

FROM base AS deps
COPY package.json package-lock.json ./
COPY apps/backend/package.json apps/backend/package.json
COPY packages/shared/package.json packages/shared/package.json
RUN npm ci

FROM deps AS build
COPY tsconfig.base.json turbo.json ./
COPY packages/shared packages/shared
COPY apps/backend apps/backend
RUN npx prisma generate --schema=./apps/backend/prisma/schema.prisma
RUN npx turbo run build --filter=@ebalance/backend

FROM base AS runtime
ENV NODE_ENV=production
COPY --from=build /repo/node_modules ./node_modules
COPY --from=build /repo/packages/shared/dist ./packages/shared/dist
COPY --from=build /repo/packages/shared/package.json ./packages/shared/package.json
COPY --from=build /repo/apps/backend/dist ./apps/backend/dist
COPY --from=build /repo/apps/backend/package.json ./apps/backend/package.json
COPY --from=build /repo/apps/backend/prisma ./apps/backend/prisma

WORKDIR /repo/apps/backend
EXPOSE 4000
CMD ["node", "dist/server.js"]
