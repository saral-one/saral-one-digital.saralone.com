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
