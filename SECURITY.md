# Security policy

## Reporting a vulnerability

Please do not open a public issue for a security problem. Email **c.saravanapriyan@gmail.com** with:

- what you found and where,
- steps to reproduce,
- the impact you expect.

You will get a reply within a few days. Please give a reasonable time to fix the issue before sharing it.

## Scope

CodePro runs user-submitted code, but execution happens inside [Judge0](https://github.com/judge0/judge0) sandboxes, not in the API process. Reports about sandbox escapes, authentication bypass, rate-limit bypass, secret exposure and injection are all welcome.

## Notes for operators

- Set `JWT_SECRET` in production. The development fallback is not safe.
- Keep `GEMINI_API_KEY`, `RAPIDAPI_KEY` and `DATABASE_URL` in the server environment only.
- Never commit `.env` files.
