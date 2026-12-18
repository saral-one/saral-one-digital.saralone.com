# Saral Digital by Saral One (`digital.saralone.com`)

Standalone SaaS product website and Admin CMS for **Saral Digital** by **Saral One**, built with Next.js App Router, TypeScript, Tailwind CSS, and Hostinger MySQL/MariaDB.

## Official Brand System
- **Primary:** Midnight Navy (`#0A1F4D`, hover `#102C68`)
- **Secondary:** Slate Grey (`#7D8796`)
- **Backgrounds:** White (`#FFFFFF`) & Light (`#F7F9FC`)
- **Borders:** `#E8ECF3`
- **Typography:** Space Grotesk (Headings 600/700) & Inter (Body 400/500/600)
- **Assets:** Official Saral One logo (`public/brand/saral-one-logo.webp`) and favicons (`src/app/icon.png`, `src/app/apple-icon.png`) sourced from `/assets/`.

## Hostinger MySQL/MariaDB & Persistent Storage
- **Database:** Hostinger MySQL 8+ / MariaDB via `mysql2/promise` (`DATABASE_URL` or `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`). Local development falls back to SQLite (`data/saral-digital.db`) when MySQL variables are unset.
- **Migrations:** Run `mysql/migrations/001_initial_schema.sql` against your Hostinger MySQL database:
  ```bash
  mysql -h "$DB_HOST" -P "${DB_PORT:-3306}" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < mysql/migrations/001_initial_schema.sql
  ```
- **Media Storage:** Set `UPLOAD_DIR` to a persistent directory outside `.next/` (e.g., `/home/uXXXXXXXXX/domains/digital.saralone.com/storage/uploads`). Uploaded images are served via `/api/media/[filename]` with MIME/size validation and safe deletion.
- **Hostinger Runtime Requirement:** Deploy using **Hostinger Node.js Web Hosting or VPS** (persistent Node.js server). Do **not** use `output: "export"` static export, as `/admin`, `/api/admin/*`, `/api/demo`, and `/api/media/*` require server-side execution.

## CRM Lead Sync

The `/api/demo` route sends the enquiry to the configured Google Sheets Apps Script webhook. The payload includes `fullName`, `email`, `phone`, `companyName`, `message`, and `remark`; `name`, `businessName`, `contact`, `businessType`, and `locations` remain available for compatibility with the earlier webhook payload. The `remark` value contains the selected business type and number of locations. Configure the Apps Script to append those six values in the matching sheet column order (`Full Name`, `Email`, `Phone Number`, `Company Name`, `Message`, `Remark`); do not prepend a timestamp unless the sheet has a timestamp column. The route treats an Apps Script JSON response with `success: false` as a failed delivery. The form accepts at least one of email or phone and the message is optional.

After Sheets accepts the enquiry, the server persists a CRM outbox record in MySQL and attempts `POST {CRM_API_BASE_URL}/public/v1/leads` with exactly `name`, `phone`, `email`, and `external_id`. Set `CRM_API_BASE_URL` to `https://wacrmbackend.magicbolt.in` (the route path is appended by the app). The CRM API key is used only by server-side code. A client-generated idempotency key and persistent server claim prevent duplicate submissions from reaching Sheets twice; the CRM `external_id` is derived from that key and reused for retries. CRM response status and a redacted summary of response fields are written to the server console. Failed CRM requests are retained and retried with exponential backoff; HTTP 429 responses honor `Retry-After` when supplied. HTTP 409 is stored as a terminal duplicate because the CRM reports that the phone already exists.

`DEMO_WEBHOOK_URL` must be set to the URL of the deployed Google Sheets Apps Script Web App that accepts the existing `/api/demo` POST payload. The deployment URL is intentionally not stored in source control; obtain it from the Apps Script deployment configuration. `DEMO_WEBHOOK_SECRET` is optional and is sent as `X-Webhook-Secret` only when the receiving script is configured to validate it.

Configure these server-only variables in Hostinger (never prefix them with `NEXT_PUBLIC_`):

```env
DEMO_WEBHOOK_URL=
DEMO_WEBHOOK_SECRET=
CRM_API_BASE_URL=
CRM_API_KEY=
CRM_RETRY_SECRET=
```

Set `CRM_RETRY_SECRET` to a randomly generated secret with at least 32 bytes of entropy. The CRM outbox and submission-idempotency tables are created automatically by the app's existing database initialization; to apply them explicitly before deployment, run:

```bash
mysql -h "$DB_HOST" -P "${DB_PORT:-3306}" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < mysql/migrations/002_crm_lead_sync.sql
```

Configure a Hostinger Cron Job to run every five minutes with this command, replacing the placeholder with the configured retry secret:

```bash
curl --fail --silent --show-error --request POST \
  --header "Authorization: Bearer <CRM_RETRY_SECRET>" \
  https://digital.saralone.com/api/cron/crm-leads
```

The endpoint processes up to ten due records per call; expired processing leases are reclaimed automatically. No separate worker or in-memory queue is used.

After setting environment variables and applying the migration, redeploy or restart the Node.js application. Verify by submitting the existing form once, confirming the same enquiry arrives in Google Sheets and the CRM, and checking the outbox:

```sql
SELECT external_id, status, attempts, crm_lead_id, last_error, next_attempt_at
FROM crm_lead_outbox
ORDER BY created_at DESC
LIMIT 10;
```

To test retries, temporarily configure an invalid CRM key or trigger a CRM 429 response, confirm the record becomes `failed` with a scheduled retry, then restore valid CRM settings and run the secured cron request after `next_attempt_at`.

## Local Development & Verification
```bash
npm install
cp .env.example .env.local
npm run dev
```

Verification:
```bash
npx tsc --noEmit
npm run lint
npm run build
```

Automated SEO audit against a running server (`npm run start`):
```bash
node scripts/seo-audit.mjs
```
