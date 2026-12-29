# Deployment

1. Authenticate with `wrangler login` in an authorized environment.
2. Create a D1 database named `money-miner-cloud` and place its ID in `wrangler.toml`.
3. Apply `wrangler d1 migrations apply money-miner-cloud --remote`.
4. Ensure a workers.dev subdomain is initialized in the Cloudflare dashboard.
5. Configure `OWNER_PASSWORD_HASH`, `SESSION_SECRET`, and OAuth secrets as Worker secrets.
6. Deploy with `npm run build && npm run deploy`.

No paid plan, domain, or external AI API is required. OAuth provider registration is owner-controlled and intentionally not faked by this codebase.

## Email OAuth setup

The Email Integration buttons now start official provider OAuth flows. Before they can redirect to Google or Microsoft, register a Web OAuth application with the provider and configure these Worker secrets:

- `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`
- `MICROSOFT_CLIENT_ID` and `MICROSOFT_CLIENT_SECRET`

Use these exact callback URLs:

- `https://money-miner-cloud.bhargavakush111.workers.dev/api/oauth/gmail/callback`
- `https://money-miner-cloud.bhargavakush111.workers.dev/api/oauth/outlook/callback`

The Worker already has `TOKEN_ENCRYPTION_KEY` configured. It stores only encrypted access and refresh tokens in D1, and requests send permission only; mailbox-reading permission is not requested by default.
