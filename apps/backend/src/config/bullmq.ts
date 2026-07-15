import { config } from "./env";

const url = new URL(config.REDIS_URL);

// BullMQ bundles its own ioredis version; passing a plain options object
// (rather than an ioredis instance from the app's own ioredis install)
// avoids a type conflict between the two copies of the package.
export const bullmqConnection = {
  host: url.hostname,
  port: Number(url.port || 6379),
  username: url.username || undefined,
  password: url.password || undefined,
};
