// Configuration constants

export const JUDGE0_URL: string =
  process.env.JUDGE0_CLOUD_URL ?? "https://judge0-ce.p.rapidapi.com";

export const PORT: number = Number(process.env.PORT ?? 5000);

// Job statuses (string literal union via `as const`)
export const JOB_STATUS = {
  QUEUED: "queued",
  PROCESSING: "processing",
  COMPLETED: "completed",
  FAILED: "failed",
  TIMEOUT: "timeout",
} as const;

// Optional: derive a JobStatus type if you want strong typing elsewhere
export type JobStatus = typeof JOB_STATUS[keyof typeof JOB_STATUS];

// Polling configuration
export const POLL_INTERVAL = 500; // ms
export const MAX_POLL_ATTEMPTS = 60; // 30 seconds total

// Cleanup configuration
export const JOB_MAX_AGE = 30 * 60 * 1000; // 30 minutes
export const CLEANUP_INTERVAL = 5 * 60 * 1000; // 5 minutes




// Idempotency: identical submissions inside this window reuse the same job
export const IDEMPOTENCY_TTL_SECONDS = 30;

// Backpressure
// Reject new work with 429 once this many jobs are waiting in the queue.
export const MAX_QUEUE_DEPTH: number = Number(process.env.MAX_QUEUE_DEPTH ?? 200);
// Hint sent in Retry-After (seconds) when the queue is full.
export const QUEUE_FULL_RETRY_AFTER_SECONDS = 5;
// Per-user limit on POST /run.
export const RUN_RATE_LIMIT_WINDOW_MS = 60 * 1000;
export const RUN_RATE_LIMIT_MAX: number = Number(process.env.RUN_RATE_LIMIT_MAX ?? 20);

// Retries with exponential backoff and full jitter
export const JOB_MAX_ATTEMPTS = 3;
export const BACKOFF_BASE_MS = 1000;
export const BACKOFF_CAP_MS = 15000;
// Poll interval varies by +/- this fraction so workers do not hit Judge0 in lockstep.
export const POLL_JITTER_FRACTION = 0.2;
