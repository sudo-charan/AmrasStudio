# Amra's Studio

A React + TypeScript + Vite storefront for handcrafted everlasting flowers in Margao, Goa. It includes a catalog, cart, existing guided customization wizard, WhatsApp inquiry coordination and an owner dashboard.

## Development

Use Node.js 24 LTS (Node 22.12+ also supported).

```sh
npm ci
npm run dev       # http://localhost:3000
npm run typecheck
npm run lint
npm test
npm run build
# After installing Chromium with: npx playwright install chromium
npm run test:e2e
```

With no backend configuration, the public homepage/catalog can be browsed and requests can be prepared for WhatsApp. There is **no fake admin login**, no customer data stored in browser storage, and no claim that an inquiry was saved online. The owner portal is disabled. The previous browser-only database is deliberately not imported or deleted; export any legitimate legacy records from the owner's original browser before switching, then clear legacy `amras_studio_db` and `amras_db` storage after verifying the export. Never migrate example customers or exposed credentials.

## Secure backend setup (dedicated Supabase project)

1. Create a dedicated project; do not reuse another app's database. Apply all SQL migrations in `supabase/migrations/` in chronological order using the Supabase CLI. For an existing project, inspect `supabase migration list` before applying any pending migrations; do not replay applied migrations. The migration creates seeded catalog/settings, private inquiries, owner-only writes, a catalog image bucket and realtime publication. It stores small, compressed reference photos in private inquiry records (not a public bucket).
2. In Authentication, disable public signups unless required; create the studio owner's user through the dashboard. Choose a unique password and never commit it. In SQL Editor, assign administrator authorization using the **actual user UUID** (not a user-editable field):

```sql
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"studio_admin":true}'::jsonb
where id = '<OWNER_USER_UUID>'::uuid;
```

3. Rotate the previous demo credential if reused anywhere. Sign in at `/admin` with the newly created owner account. The legacy URL redirects to `/admin` and is not a bypass. To revoke an owner, remove the app metadata flag, revoke that user's sessions, and allow existing access tokens to expire.
4. Copy `.env.example` to `.env.local` and set `VITE_SUPABASE_URL` (the HTTPS project URL), `VITE_SUPABASE_PUBLISHABLE_KEY` (the `sb_publishable_…` key), `VITE_SITE_URL` (HTTPS production domain if known). Never expose service role or secret keys. Configure the same public variables in Vercel and redeploy.
5. Validate in a dedicated staging project: anonymous catalog reads; no anonymous inquiry SELECT/UPDATE/DELETE; owner-only catalog/settings writes; secure image upload; order validation and status updates; second-browser sync; WhatsApp continuation. Verify the studio's actual phone/address, terms, delivery times and testimonials before going live. Enable production Auth protections and add CAPTCHA/IP-level anti-abuse at a server/edge boundary before advertising the guest submission endpoint. The included database rate limit (3 requests per normalized phone in ten minutes) is only one layer, and cannot prevent spam across invented phone numbers.

## Ordering workflow

Guest requests are saved as **Pending**, not paid/confirmed. The server validates availability, quantities and price estimates. The customer receives an unguessable UUID reference, then explicitly continues to WhatsApp and sends the prepared message. `/track` accepts that private bearer reference and exposes only the status (no customer details). The owner confirms payment, final shipping price and fulfillment separately. No payments are integrated. Keep inquiry references private.

## Verification and deployment

CI runs TypeScript, lint, unit tests, a PostgreSQL WASM database-policy regression suite, a production build, desktop/mobile browser tests, and dependency audit. The SQL test exercises the real migration using mocked managed Auth/Storage infrastructure: it is not a substitute for hosted Supabase integration tests. The default Vercel configuration supports SPA URLs, security headers, and hashed asset caching. The build generates a sitemap when the canonical site URL is configured.

The original visual identity and active customization wizard are preserved; image delivery uses optimized WebP assets (logical catalog image filenames stay compatible). The previous unused customization implementation and local database service were removed.

Before production: verify hosted rules and logs, test real mobile/browser order flow, configure account recovery/MFA, backup strategy, retention policy, and stronger anti-spam protection. Review privacy and terms with the business owner. Deploy only after these checks pass.
