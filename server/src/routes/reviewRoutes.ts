import { Router } from "express";
import rateLimit from "express-rate-limit";
import { reviewCode } from "../controllers/reviewController.js";
import { requireAuth, type AuthRequest } from "../middlewares/authMiddleware.js";

const router = Router();

// 10 reviews per user per hour
const perUser = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  keyGenerator: (req) => `u:${(req as AuthRequest).user?.userId ?? "anon"}`,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Review limit reached. Try again later." },
  validate: { keyGeneratorIpFallback: false },
});

router.post("/api/review", requireAuth, perUser, reviewCode);

export default router;
