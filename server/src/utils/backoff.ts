import {
  BACKOFF_BASE_MS,
  BACKOFF_CAP_MS,
  POLL_JITTER_FRACTION,
} from "../config/constants.js";

// Full jitter: wait a random time between 0 and min(cap, base * 2^attempt).
// Spreads retries out so failed jobs do not all hit Judge0 at the same moment.
export const fullJitterBackoff = (attemptsMade: number): number => {
  const ceiling = Math.min(BACKOFF_CAP_MS, BACKOFF_BASE_MS * 2 ** attemptsMade);
  return Math.floor(Math.random() * ceiling);
};

// Poll delay with +/- jitter around the base interval.
export const jitteredDelay = (baseMs: number): number => {
  const spread = baseMs * POLL_JITTER_FRACTION;
  return Math.round(baseMs - spread + Math.random() * spread * 2);
};
