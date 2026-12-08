<p align="center">
  <img src="docs/assets/banner.png" alt="CodePro: Write it. Run it. Get the verdict." width="100%">
</p>

<p align="center">
  <a href="https://github.com/codesbysaravana/codepro/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/codesbysaravana/codepro/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-B8862B"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-0E0C09?logo=typescript&logoColor=E8D3A0">
  <img alt="Node 18+" src="https://img.shields.io/badge/node-18%2B-0E0C09">
</p>

# CodePro

CodePro is an online code execution engine and a practice platform on top of it. Code goes through an Express API into a BullMQ queue (Redis), a worker runs it on [Judge0](https://github.com/judge0/judge0), and the verdict comes back to a React client.

## What it does

- Runs code in Python, JavaScript and C++ against sample and hidden test cases, with verdicts (Accepted, Wrong Answer, Time Limit, Runtime Error).
- Queues every run, so the API stays responsive while workers drain the queue.
- Delivers results by polling or server-sent events.
- Gives hint-first AI review of a failing solution (see below).

## Screenshots

<p align="center">
  <img src="docs/assets/workspace-window.png" alt="The CodePro workspace: problem, editor and per-case verdict pipeline" width="100%">
</p>
<p align="center"><sub>The workspace window on the landing page. The run shown is a sample.</sub></p>

<p align="center">
  <img src="docs/assets/docs.png" alt="The in-app engine docs page" width="100%">
</p>
<p align="center"><sub>The in-app docs page. Every number on it is a constant in the source.</sub></p>

## Architecture

<p align="center">
  <img src="docs/assets/architecture.png" alt="Request flow: client, Express API, Redis and BullMQ, worker, Judge0, with PostgreSQL and Gemini beside the API" width="100%">
</p>

```mermaid
graph TD
    Client[React Client] <-->|REST + SSE| Express[Express API]
    Express -->|enqueue| Redis[(Redis / BullMQ)]
    Worker[Worker] <-->|dequeue| Redis
    Worker -->|submit + poll| Judge0[Judge0]
    Express <--> DB[(PostgreSQL)]
    Express -->|review| Gemini[Gemini API]
```

1. `POST /run` (auth required) checks the request, then enqueues a job and returns a `job_id`.
2. A worker (`server/src/worker.ts`) takes the job, sends code and test cases to Judge0 and polls until it finishes.
3. The worker compares output with the expected output and stores the verdict. The client reads it from `GET /job/:id` or `GET /events`.

## Keeping the engine up under load

Judge0 is the slow, shared dependency. Three changes protect it and the API. Each is its own commit.

**Idempotency.** The same user, problem, language, mode and code within 30 seconds returns the job already in flight, flagged `deduplicated: true`. The key is a SHA-256 of those fields, claimed in Redis with `SET NX`, so two racing requests cannot both create a job. A double click or a client retry does not run the code twice.

**Backpressure.** Two limits on `POST /run`:
- A per-user limit of 20 runs per minute (`RUN_RATE_LIMIT_MAX`), with `Retry-After` headers.
- A queue-depth cap of 200 waiting jobs (`MAX_QUEUE_DEPTH`). Above it the API answers `429` with `Retry-After: 5` and the current depth, instead of letting the queue grow without bound.

**Retries with exponential backoff and full jitter.** A failed job gets up to 3 attempts. The wait before a retry is a random value between 0 and `min(15 s, 1 s x 2^attempt)`. Randomising the whole range spreads retries out, so failed jobs do not all hit Judge0 together. Worker polling of Judge0 also varies by plus or minus 20 percent. A user-code timeout is not retried, since a retry would not change it.

### What has and has not been tested

These three changes were run end to end on a throwaway EC2 instance with Redis, against a **mock Judge0**. That checks the behaviour (deduplication, 429s, retry timing). It is **not a load test** and says nothing about throughput against a real Judge0. A job that times out ends with status `failed` (existing behaviour).

## AI review

The workspace has a Review tab with three levels: a nudge, an approach, a line review. The server calls a Gemini model (`GEMINI_MODEL`, default `gemini-3.5-flash-lite`) with the problem, your code and your last verdict. The prompt forbids a full solution, and code blocks over about 10 lines are stripped from replies. Limits: 10 reviews per user per hour, a daily cap of 200 (`REVIEW_DAILY_CAP`), code cut to 8000 characters, output capped at 700 tokens. The key (`GEMINI_API_KEY`) lives only in the server environment. Without it the endpoint returns a stub.

## Stack

- Client: React 19, TypeScript, Vite, Zustand, Monaco Editor, Tailwind.
- Server: Node.js, Express, TypeScript, BullMQ and ioredis, PostgreSQL (Neon-compatible), Judge0.
- Docker Compose file included.

## Configuration

| Variable | Purpose | Default |
| --- | --- | --- |
| `PORT` | API port | 5000 |
| `DATABASE_URL` | PostgreSQL | none |
| `JWT_SECRET` | Token signing. Set it in production. | dev fallback |
| `REDIS_URL` or `REDIS_HOST` / `REDIS_PORT` | Redis | 127.0.0.1:6379 |
| `JUDGE0_CLOUD_URL`, `RAPIDAPI_KEY`, `RAPIDAPI_HOST` | Judge0 | RapidAPI URL |
| `MAX_QUEUE_DEPTH` | Queue cap before 429 | 200 |
| `RUN_RATE_LIMIT_MAX` | Runs per user per minute | 20 |
| `GEMINI_API_KEY`, `GEMINI_MODEL`, `REVIEW_DAILY_CAP` | AI review | none, `gemini-3.5-flash-lite`, 200 |

## Project structure

```
client/   React app (pages, components, store)
server/   Express API and worker
  src/config/       constants and queue setup
  src/controllers/  route handlers
  src/services/     Judge0, worker, execution, review
  src/utils/        backoff, idempotency, SSE, cleanup
docs/production/    dashboard screenshots
```

## Getting started

### Prerequisites
- Node.js (v18+)
- Redis (running locally or accessible via URL)
- PostgreSQL (or Neon DB instance)
- Judge0 instance (or public API access)

### 1. Clone the repository
Make sure you are in the project root (`CodePro`).

### 2. Backend Setup
```bash
cd server
npm install
cp ../.env.example .env   # then fill in DATABASE_URL, Redis and Judge0 settings
npm run dev
# In a separate terminal, start the worker
npm run dev:worker
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

### 4. Docker Deployment
You can also run the application using Docker Compose:
```bash
docker-compose up --build
```
This will start the backend (API + Worker) and frontend (served via Nginx) containers.

## Running in production

This engine runs inside **CodePro**, a college placement coding platform operated by St. Joseph's Placements. The dashboard below is CodePro's — it monitors the engine live in production.

[Live metrics (CodePro production)](https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8)

As of the screenshots taken on **18 October 2026**:

- **Total Judge Runs (all time):** 41,350 — the total number of code executions sent to Judge0 since the platform launched.
- **Total Submissions (all time):** 16,220 — the number of student code submissions processed end-to-end through the BullMQ queue.
- **Total Tests Taken (all time):** 1,883 — the number of full exam attempts completed on the platform.
- **Workers Active (DB):** 8 — background worker processes registered and polling the queue at the time of capture.
- **Registered Students:** 814 — total student accounts on the platform.
- **API Latency p95 by Path (last 1 hour):** 7.5 – 9.5 ms — 95th-percentile response time on the `/metrics` endpoint of the execution engine.

---

[![Live Pulse — totals](docs/production/live_pulse_totals.png)](https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8)
*Live Pulse panel: all-time counters and active worker count.*

[![Judge Engine — API latency and infrastructure](docs/production/judge_engine_latency_infra.png)](https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8)
*Judge Engine section: API request rate, p95 latency, CPU, memory, and Nginx active connections.*

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). To report a security problem, read [SECURITY.md](SECURITY.md) first.

## License

[MIT](LICENSE) (c) 2026 Saravana Priyan.

## Author

Built by **Saravana Priyan**. Email: [c.saravanapriyan@gmail.com](mailto:c.saravanapriyan@gmail.com) · GitHub: [@codesbysaravana](https://github.com/codesbysaravana)
