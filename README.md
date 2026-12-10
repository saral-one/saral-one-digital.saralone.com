# Saral Digital by Saral One (`digital.saralone.com`)

Standalone SaaS product website for **Saral Digital** by **Saral One**, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React Server Components)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Validation:** Zod

## Project Structure
```text
digital_saralone/
├── public/
│   └── llms.txt
├── scripts/
│   └── seo-audit.mjs
├── src/
│   ├── app/
│   │   ├── api/demo/route.ts
│   │   ├── contact/page.tsx
│   │   ├── faq/page.tsx
│   │   ├── features/page.tsx
│   │   ├── how-it-works/page.tsx
│   │   ├── opengraph-image.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   ├── components/
│   │   ├── forms/DemoEnquiryForm.tsx
│   │   ├── layout/Header.tsx, Footer.tsx, MobileNav.tsx
│   │   ├── sections/...
│   │   ├── seo/JsonLd.tsx
│   │   └── ui/...
│   ├── config/
│   │   ├── content.ts
│   │   └── site.ts
│   └── lib/
│       ├── demo-schema.ts
│       └── metadata.ts
├── .env.example
└── next.config.ts
```

## Local Development
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Verification Commands
```bash
npx tsc --noEmit
npm run lint
npm run build
```

To run the automated SEO audit against a running production server:
```bash
npm run start
# In another terminal:
node scripts/seo-audit.mjs
```

## Environment Variables
See `.env.example`:
- `NEXT_PUBLIC_SITE_URL` — Canonical production URL (`https://digital.saralone.com`)
- `NEXT_PUBLIC_PARENT_URL` — Parent brand URL (`https://saralone.com`)
- `NEXT_PUBLIC_LOGIN_URL` — Product login URL (`https://login.saralone.com`)
- `DEMO_WEBHOOK_URL` — Optional backend/CRM webhook endpoint for demo enquiries
- `DEMO_WEBHOOK_SECRET` — Optional shared secret header (`X-Webhook-Secret`)
- `GOOGLE_SITE_VERIFICATION` — Optional Search Console verification token

## Deployment & Domain Configuration (`digital.saralone.com`)
1. **DNS:** Add a `CNAME` (or `A`/`AAAA` if required by host) record for `digital` on `saralone.com` pointing to your hosting provider (e.g., Vercel or reverse proxy).
2. **SSL/HTTPS:** Provision TLS certificate for `digital.saralone.com` and enforce HTTP -> HTTPS redirect at the edge/host.
3. **Host Isolation:** Ensure `digital.saralone.com` serves this Next.js application directly and does **not** redirect to `saralone.com`.
4. **Demo Form Integration:** Set `DEMO_WEBHOOK_URL` (and `DEMO_WEBHOOK_SECRET` if used) in production environment variables to route demo enquiries to Saral One's intake endpoint. Until configured, `/api/demo` returns HTTP `503` with a fallback link to `https://saralone.com/contact`.
