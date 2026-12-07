import { InfoPage, Code, Label } from "../components/info/InfoPage";

const toc: [string, string][] = [
  ["overview", "Overview"],
  ["auth", "Authentication"],
  ["run", "Run or submit"],
  ["job", "Get the result"],
  ["limits", "Limits and 429s"],
  ["idempotency", "Duplicate submits"],
  ["retries", "Retries and backoff"],
  ["review", "AI review"],
  ["config", "Configuration"],
];

function Sec({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-ink/15 pt-lg mb-xl">
      <h2 className="font-serif-display text-[40px] leading-[1.05] text-ink mb-sm">{title}</h2>
      <div className="font-body-md text-body-md text-ink/70 space-y-sm max-w-3xl">{children}</div>
    </section>
  );
}

const M = ({ children }: { children: React.ReactNode }) => <code className="font-code-md text-[12.5px] bg-ink/[0.06] rounded px-1.5 py-0.5 text-ink">{children}</code>;

export default function DocsPage() {
  return (
    <InfoPage eyebrow="Docs / the engine" title="How CodePro" accent="runs your code." lede="The API as it exists in the repo today. Every number on this page is a constant in the source, not a benchmark.">
      <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-xl">
        <aside className="hidden md:block">
          <nav className="sticky top-24 flex flex-col gap-sm">
            <Label>On this page</Label>
            {toc.map(([id, t]) => (
              <a key={id} href={`#${id}`} className="font-code-md text-[11px] uppercase tracking-[0.2em] text-ink/60 hover:text-gold transition-colors">{t}</a>
            ))}
          </nav>
        </aside>
        <div>
          <Sec id="overview" title="Overview">
            <p>A request goes to the Express API, which puts a job on a BullMQ queue in Redis and returns a <M>job_id</M>. A worker process takes the job, sends your code and the test cases to Judge0, polls until Judge0 finishes, compares the output and stores the verdict. The client reads the result by polling or over server-sent events.</p>
            <Code>{`client -> POST /run -> queue (Redis) -> worker -> Judge0
client <- GET /job/:id  or  GET /events (SSE)  <- verdict`}</Code>
            <p>Languages in the workspace: Python (71), JavaScript (63), C++ (54). Judge0's own list is at <M>GET /languages</M>.</p>
          </Sec>

          <Sec id="auth" title="Authentication">
            <p>Sign up or log in, then send the token as a bearer header. Tokens expire after 7 days.</p>
            <Code>{`POST /api/auth/signup   { "email": "...", "password": "..." }
POST /api/auth/login    { "email": "...", "password": "..." }
-> { "token": "<jwt>", ... }

Authorization: Bearer <jwt>`}</Code>
            <p><M>POST /run</M> and <M>POST /api/review</M> need the header. A missing or bad token returns 401.</p>
          </Sec>

          <Sec id="run" title="Run or submit">
            <p><M>mode: "run"</M> uses the sample test cases. <M>mode: "submit"</M> adds the hidden ones. Default is run.</p>
            <Code>{`POST /run
{
  "code": "...",
  "languageId": 71,
  "problemId": "two-sum",
  "mode": "run"
}

200 { "job_id": "<uuid>", "status": "queued" }
400 { "error": "code, languageId, and problemId are required" }
404 { "error": "Problem not found" }`}</Code>
          </Sec>

          <Sec id="job" title="Get the result">
            <Code>{`GET /job/:jobId
queued | processing -> { job_id, status, message }
completed           -> { job_id, status, result }
failed | timeout    -> 400 { job_id, status, error }
unknown id          -> 404

GET /events   (server-sent events stream)`}</Code>
            <p>Jobs are cleaned up after 30 minutes. A job that runs past 60 polls (about 30 seconds) ends with status <M>failed</M> and a timeout error.</p>
          </Sec>

          <Sec id="limits" title="Limits and 429s">
            <p>Two different 429s, so a client can tell them apart.</p>
            <Code>{`Per user:   20 runs per 60 seconds (RUN_RATE_LIMIT_MAX)
            429 { "error": "Too many runs. Slow down and retry shortly." }
            Retry-After and RateLimit headers are sent.

Queue full: 200 waiting jobs (MAX_QUEUE_DEPTH)
            429 { "error": "Server is busy...", "queue_depth": n, "retry_after_seconds": 5 }
            Retry-After: 5`}</Code>
            <p>Rejecting early keeps the queue from growing without bound when Judge0 is slower than the incoming traffic.</p>
          </Sec>

          <Sec id="idempotency" title="Duplicate submits">
            <p>The same user, problem, language, mode and code inside 30 seconds returns the job that is already queued instead of creating a second one. The response carries <M>deduplicated: true</M>. The key is a SHA-256 of those fields, claimed in Redis with <M>SET NX</M>, so two racing requests cannot both win. If a request is rejected after claiming, the key is released.</p>
          </Sec>

          <Sec id="retries" title="Retries and backoff">
            <p>A failed job is retried up to 3 attempts in total. The wait before each retry is a random value between 0 and <M>min(15s, 1s x 2^attempt)</M> (full jitter), so failed jobs do not hit Judge0 at the same moment. Worker polling also varies by plus or minus 20 percent.</p>
            <p>A user-code timeout is not retried, since a retry would not change the outcome.</p>
          </Sec>

          <Sec id="review" title="AI review">
            <p>Three levels, each a stronger hint: a nudge, an approach, a line review. The prompt tells the model never to write a full solution, and code blocks over about 10 lines are stripped from replies. The key stays on the server.</p>
            <Code>{`POST /api/review  (auth)
{ "problemId", "languageId", "code", "level": 1|2|3, "verdict": {...} }
-> { "level", "review", "stub" }

10 reviews per user per hour. Daily cap 200 (REVIEW_DAILY_CAP) then 503.
Code is cut to 8000 characters. Output is capped at 700 tokens.`}</Code>
            <p>Without a server key the endpoint returns a stub message instead of a review.</p>
          </Sec>

          <Sec id="config" title="Configuration">
            <Code>{`PORT, DATABASE_URL, JWT_SECRET
REDIS_URL  (or REDIS_HOST / REDIS_PORT)
JUDGE0_CLOUD_URL, RAPIDAPI_KEY, RAPIDAPI_HOST
MAX_QUEUE_DEPTH (200)  RUN_RATE_LIMIT_MAX (20)
GEMINI_API_KEY  GEMINI_MODEL  REVIEW_DAILY_CAP (200)`}</Code>
          </Sec>
        </div>
      </div>
    </InfoPage>
  );
}
