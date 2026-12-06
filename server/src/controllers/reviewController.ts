import { type Response } from "express";
import { pool } from "../db/db.js";
import { redis } from "../config/queue.js";
import type { AuthRequest } from "../middlewares/authMiddleware.js";
import { generateReview, type ReviewLevel } from "../services/reviewService.js";

const LANGS: Record<number, string> = { 71: "Python", 63: "JavaScript", 54: "C++", 62: "Java" };
const DAILY_CAP = Number(process.env.REVIEW_DAILY_CAP ?? 200);

export const reviewCode = async (req: AuthRequest, res: Response): Promise<void> => {
  const { problemId, languageId, code, level, verdict } = req.body ?? {};
  const lvl = Number(level) as ReviewLevel;
  if (![1, 2, 3].includes(lvl) || typeof code !== "string" || !code.trim() || !LANGS[Number(languageId)]) {
    res.status(400).json({ error: "Invalid review request" });
    return;
  }

  // Global daily budget kill switch
  const dayKey = `review:day:${new Date().toISOString().slice(0, 10)}`;
  const used = await redis.incr(dayKey);
  if (used === 1) await redis.expire(dayKey, 60 * 60 * 36);
  if (used > DAILY_CAP) {
    res.status(503).json({ error: "Reviews are paused for today. Try again tomorrow." });
    return;
  }

  // Problem text comes from the database, never from the client
  const p = await pool.query("SELECT title, description FROM problems WHERE problem_id = $1 OR id::text = $1 LIMIT 1", [String(problemId)]);
  if (p.rows.length === 0) {
    res.status(404).json({ error: "Problem not found" });
    return;
  }

  try {
    const out = await generateReview({
      title: p.rows[0].title,
      description: p.rows[0].description,
      language: LANGS[Number(languageId)]!,
      code,
      level: lvl,
      verdict,
    });
    console.log(`[REVIEW] user=${req.user?.userId} level=${lvl} stub=${out.stub} tokens_in=${out.usage?.in ?? "-"} tokens_out=${out.usage?.out ?? "-"}`);
    res.json({ level: lvl, review: out.text, stub: out.stub });
  } catch (err) {
    console.error("[REVIEW] provider error:", (err as Error).message);
    res.status(502).json({ error: "The reviewer is unavailable right now." });
  }
};
