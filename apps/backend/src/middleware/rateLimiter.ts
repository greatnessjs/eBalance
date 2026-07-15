import { NextFunction, Request, Response } from "express";
import { redis } from "../config/redis";
import { ApiError } from "../lib/apiError";

interface RateLimiterOptions {
  windowMs: number;
  max: number;
  keyPrefix: string;
  /** Defaults to per-IP; pass a function to key by authenticated user instead. */
  keyGenerator?: (req: Request) => string;
}

/**
 * Fixed-window counter backed by Redis INCR+EXPIRE. Good enough at this
 * scale; swap for a sliding-window/token-bucket algorithm if burst-at-
 * window-boundary behavior ever becomes a real problem.
 */
export function rateLimiter(options: RateLimiterOptions) {
  const { windowMs, max, keyPrefix, keyGenerator } = options;

  return async (req: Request, _res: Response, next: NextFunction) => {
    const identity = keyGenerator ? keyGenerator(req) : req.ip ?? "unknown";
    const key = `ratelimit:${keyPrefix}:${identity}`;

    const count = await redis.incr(key);
    if (count === 1) {
      await redis.pexpire(key, windowMs);
    }

    if (count > max) {
      throw ApiError.tooManyRequests();
    }

    next();
  };
}
