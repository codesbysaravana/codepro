import { createHash } from "node:crypto";
import { redis } from "../config/queue.js";
import { IDEMPOTENCY_TTL_SECONDS } from "../config/constants.js";

interface SubmissionIdentity {
  userId: string;
  problemId: string | number;
  languageId: string | number;
  mode: "run" | "submit";
  code: string;
}

const keyFor = (hash: string): string => `idem:${hash}`;

// Same user + problem + language + mode + code always maps to the same key.
export const buildSubmissionKey = (s: SubmissionIdentity): string =>
  createHash("sha256")
    .update(
      [s.userId, s.problemId, s.languageId, s.mode, s.code].join("\u0000")
    )
    .digest("hex");

export type ClaimResult =
  | { claimed: true }
  | { claimed: false; jobId: string };

// Atomically claim the key. SET NX means only one of two racing requests wins.
export const claimSubmission = async (
  hash: string,
  jobId: string
): Promise<ClaimResult> => {
  const ok = await redis.set(
    keyFor(hash),
    jobId,
    "EX",
    IDEMPOTENCY_TTL_SECONDS,
    "NX"
  );
  if (ok === "OK") return { claimed: true };

  const existing = await redis.get(keyFor(hash));
  // Key expired between the two calls: treat this request as the owner.
  if (!existing) {
    await redis.set(keyFor(hash), jobId, "EX", IDEMPOTENCY_TTL_SECONDS);
    return { claimed: true };
  }
  return { claimed: false, jobId: existing };
};

// Free the key when the job never made it into the queue, so a retry can go through.
export const releaseSubmission = async (hash: string): Promise<void> => {
  await redis.del(keyFor(hash));
};
