<h1 align="center">CodePro</h1>

<p align="center">
  The code execution engine running in production for the placement coding platform at St. Joseph's.<br>
  Students submit code, a queue feeds Judge0 workers, and results stream back live.
</p>

<p align="center">
  <a href="https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8">Live metrics</a> &nbsp;|&nbsp;
  <a href="#architecture">Architecture</a> &nbsp;|&nbsp;
  <a href="#run-it-locally">Run it locally</a> &nbsp;|&nbsp;
  <a href="#known-issues">Known issues</a>
</p>

<p align="center">
  <img alt="Node.js + Express" src="https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=nodedotjs">
  <img alt="React 19 + Vite" src="https://img.shields.io/badge/React%2019-Vite-61DAFB?style=flat-square&logo=react">
  <img alt="BullMQ + Redis" src="https://img.shields.io/badge/BullMQ-Redis-DC382D?style=flat-square&logo=redis">
  <img alt="Judge0" src="https://img.shields.io/badge/Judge0-sandbox-111827?style=flat-square">
</p>

CodePro is a code execution engine and online judge. The API accepts a submission with its test cases, puts it on a BullMQ queue, and a separate worker process runs it on Judge0, compares the output with the expected output, and reports a verdict (Accepted, Wrong Answer, Time Limit Exceeded, Runtime Error and so on). The browser follows progress over Server-Sent Events.

## What I built

The college platform is a shared project. **I built the coding engine**: the execution API, the queue and worker, the Judge0 integration, test-case evaluation and the live result stream. This repository is that engine plus a reference React client. Its `main` branch is what runs in production.

## Status

- **In production** at St. Joseph's, used for placement drives.
- Production setup (as I run it): one college server behind Cloudflare (DNS and TLS) with nginx in front, roughly 16 to 32 Judge0 worker containers and 4 to 5 Node.js backend nodes, all in Docker.
- Usage numbers below are copied from the live Grafana dashboard and dated. They are a snapshot, not a live counter.

## Running in production

Snapshot from **18 October 2026**:

| Metric | Value |
|---|---|
| Judge runs, all time | 41,350 |
| Submissions, all time | 16,220 |
| Tests taken, all time | 1,883 |
| Registered students | 814 |
| Active workers (DB) at capture | 8 |
| API latency p95, `/metrics`, last hour | 7.5 to 9.5 ms |

<a href="https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8"><img src="docs/production/live_pulse_totals.png" alt="Grafana: all-time totals and active workers"></a>

<sub>All-time counters and worker count.</sub>

<a href="https://grafana.stjosephsplacements.in/public-dashboards/b65e72b16769417c803e9001efa06da8"><img src="docs/production/judge_engine_latency_infra.png" alt="Grafana: request rate, p95 latency, CPU, memory, nginx connections"></a>

<sub>Request rate, p95 latency, CPU, memory and nginx connections. The p95 figure is the engine's own `/metrics` endpoint, not the full submit-to-verdict time.</sub>

## Architecture

```mermaid
graph TD
    Client[React client] <-->|REST + SSE| API[Express API]
    API -->|enqueue job| Redis[(Redis / BullMQ)]
    Worker[Worker process] <-->|dequeue| Redis
    Worker -->|submit code| Judge0[Judge0]
    Judge0 -->|status poll| Worker
    Worker -->|results| Redis
    API <-->|read/write| DB[(PostgreSQL)]
```

1. The client posts code and test cases. The API enqueues a job and returns a job ID.
2. The client opens an SSE stream for that ID.
3. A worker (`server/src/worker.ts`) takes the job, sends it to Judge0 and polls until it finishes.
4. The worker evaluates the output against the test cases (sample and hidden) and writes the verdict.
5. The API streams the verdict to the client.

Why a queue: submissions arrive in bursts during an exam, and the API should keep answering while Judge0 workers drain the backlog.

<details>
<summary><b>Repository structure</b></summary>

```
codepro/
├── client/              # React 19 + Vite + TypeScript, Monaco editor, Zustand
├── server/
│   └── src/
│       ├── controllers/ # auth, execution, problems, SSE, system
│       ├── services/    # judge0Service, executionService, workerService
│       ├── config/      # constants, queue setup
│       ├── db/          # connection, migrate, seed
│       ├── middlewares/ # auth
│       ├── routes/
│       ├── utils/       # SSE, storage, cleanup
│       ├── index.ts     # API entry
│       └── worker.ts    # standalone BullMQ worker
├── docs/production/     # Grafana screenshots
└── docker-compose.yml
```
</details>

## Run it locally

You need Node.js 18+, Redis, PostgreSQL and a reachable Judge0 instance.

```bash
# API
cd server
npm install
# create .env with the Redis URL, Judge0 URL and database connection
npm run dev

# worker (second terminal)
npm run dev:worker

# client (third terminal)
cd client
npm install
npm run dev
```

## Known issues

1. `docker-compose.yml` points at a `./backend` directory, but this repository uses `server/`. Fix the build context before using Compose.
2. There is no automated test suite in this repository yet.
3. There is no `.env.example` listing the required variables.
4. The numbers above are a dated snapshot and will drift from the live dashboard.

## License

Released under the [MIT License](LICENSE). Copyright (c) 2026 Saravana Priyan C.
