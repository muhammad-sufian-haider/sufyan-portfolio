Admin panel setup

This branch adds a minimal admin authentication flow and route protection using a single environment password and a signed httpOnly cookie.

Environment variables (set these in Vercel / locally):

- ADMIN_PASSWORD — the single admin password (do NOT commit)
- ADMIN_COOKIE_SECRET — long random secret used to sign the cookie (do NOT commit)

Recommended: generate a secret with:

  node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"

How it works

- POST /api/admin/login with { password } issues a signed cookie (7 days) on success.
- POST /api/admin/logout clears the cookie.
- middleware.ts protects /admin/* and redirects to /admin/login when unauthenticated.

Notes & next steps

- Rate limiting is strongly recommended for the login route. I left a TODO where you can wire Upstash Redis or Vercel Edge KV.
- The jose dependency was added to sign and verify tokens in a modern, Edge-friendly way.
- No secrets are committed. Set env vars in Vercel before testing in production.

Testing locally

- add ADMIN_PASSWORD and ADMIN_COOKIE_SECRET to your .env.local and run `pnpm install` / `npm install` then `npm run dev`.
- Visit /admin/login and sign in with ADMIN_PASSWORD.
