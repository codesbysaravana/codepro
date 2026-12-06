import { rateLimit, ipKeyGenerator } from "express-rate-limit";
import type { Request } from "express";
import {
  RUN_RATE_LIMIT_MAX,
  RUN_RATE_LIMIT_WINDOW_MS,
} from "../config/constants.js";

// Per-user limit for POST /run. Runs after requireAuth, so req.user is set.
export const runRateLimiter = rateLimit({
  windowMs: RUN_RATE_LIMIT_WINDOW_MS,
  limit: RUN_RATE_LIMIT_MAX,
  standardHeaders: "draft-7", // sends RateLimit and Retry-After headers
  legacyHeaders: false,
  keyGenerator: (req: Request) => {
    const userId = (req as Request & { user?: { userId?: string | number } })
      .user?.userId;
    return userId ? `user:${userId}` : ipKeyGenerator(req.ip ?? "unknown");
  },
  message: { error: "Too many runs. Slow down and retry shortly." },
});
