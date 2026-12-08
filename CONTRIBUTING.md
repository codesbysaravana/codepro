# Contributing to CodePro

Thanks for helping. Small, focused pull requests are easiest to review.

## Set up

1. Install Node.js 18 or newer, Redis, and PostgreSQL. You also need a Judge0 instance or RapidAPI access.
2. `npm run install:all` at the repo root.
3. Copy `.env.example` to `server/.env` and fill it in.
4. `npm run dev` starts the client, API and worker. See the README for details.

## Before you open a pull request

- Client: `cd client && npm run lint && npm run build`
- Server: `cd server && npm run build`

The same checks run in CI.

## Pull requests

- Branch from `main`. One change per pull request.
- Write commit messages as `type(scope): summary`, for example `fix(worker): stop retrying on timeout`.
- Say what changed and why. Add a screenshot for UI changes.
- Keep the ivory and amber look. Reuse the Tailwind tokens in `client/tailwind.config.js`.
- Do not commit secrets, `.env` files or build output.

## Reporting bugs and ideas

Use the issue templates. For security problems, follow [SECURITY.md](SECURITY.md) instead of opening a public issue.
