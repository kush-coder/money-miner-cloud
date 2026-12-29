# Deployment

1. Authenticate with `wrangler login` in an authorized environment.
2. Create a D1 database named `money-miner-cloud` and place its ID in `wrangler.toml`.
3. Apply `wrangler d1 migrations apply money-miner-cloud --remote`.
4. Ensure a workers.dev subdomain is initialized in the Cloudflare dashboard.
5. Configure `OWNER_PASSWORD_HASH`, `SESSION_SECRET`, and OAuth secrets as Worker secrets.
6. Deploy with `npm run build && npm run deploy`.

No paid plan, domain, or external AI API is required. OAuth provider registration is owner-controlled and intentionally not faked by this codebase.
