#!/usr/bin/env node
/**
 * Automated SEO & Technical Verification Audit for Saral Digital
 * Runs against a running Next.js server (default: http://localhost:3000)
 */

const BASE_URL = process.env.AUDIT_BASE_URL || "http://localhost:3000";
const EXPECTED_CANONICAL_ORIGIN = "https://digital.saralone.com";

const PUBLIC_ROUTES = [
  "/",
  "/features",
  "/features/google-business-profile",
  "/videos",
  "/how-it-works",
  "/faq",
  "/contact",
];

async function fetchText(path) {
  const res = await fetch(`${BASE_URL}${path}`, { redirect: "manual" });
  const text = await res.text();
  return { status: res.status, headers: res.headers, text };
}

function assert(condition, message, failures) {
  if (!condition) {
    failures.push(message);
  }
}

async function runAudit() {
  const failures = [];
  const summary = [];

  // 1. Check robots.txt
  const robots = await fetchText("/robots.txt");
  assert(robots.status === 200, `robots.txt returned ${robots.status}`, failures);
  assert(
    robots.text.includes("Sitemap: https://digital.saralone.com/sitemap.xml"),
    "robots.txt missing canonical sitemap URL",
    failures
  );
  assert(!robots.text.includes("Disallow: /\n"), "robots.txt has blanket Disallow: /", failures);
  summary.push(`robots.txt: HTTP ${robots.status}`);

  // 2. Check llms.txt
  const llms = await fetchText("/llms.txt");
  assert(llms.status === 200, `llms.txt returned ${llms.status}`, failures);
  assert(llms.text.includes("Saral Digital"), "llms.txt missing Saral Digital", failures);
  summary.push(`llms.txt: HTTP ${llms.status}`);

  // 3. Check sitemap.xml
  const sitemap = await fetchText("/sitemap.xml");
  assert(sitemap.status === 200, `sitemap.xml returned ${sitemap.status}`, failures);
  for (const route of PUBLIC_ROUTES) {
    const expectedUrl =
      route === "/"
        ? EXPECTED_CANONICAL_ORIGIN
        : `${EXPECTED_CANONICAL_ORIGIN}${route}`;
    assert(
      sitemap.text.includes(`<loc>${expectedUrl}</loc>`),
      `sitemap.xml missing ${expectedUrl}`,
      failures
    );
  }
  assert(
    !sitemap.text.includes("/api/"),
    "sitemap.xml should not include /api/ routes",
    failures
  );
  summary.push(`sitemap.xml: HTTP ${sitemap.status} (${PUBLIC_ROUTES.length} routes verified)`);

  // 4. Audit each public route
  const titles = new Set();
  const descriptions = new Set();

  for (const route of PUBLIC_ROUTES) {
    const page = await fetchText(route);
    assert(page.status === 200, `${route} returned HTTP ${page.status}`, failures);

    const xRobots = page.headers.get("x-robots-tag") || "";
    assert(
      !xRobots.toLowerCase().includes("noindex"),
      `${route} has X-Robots-Tag noindex`,
      failures
    );

    const metaNoindex = /<meta[^>]+name=["']robots["'][^>]+noindex/i.test(page.text);
    assert(!metaNoindex, `${route} contains meta robots noindex`, failures);

    const titleMatch = page.text.match(/<title>([^<]+)<\/title>/i);
    assert(Boolean(titleMatch), `${route} missing <title>`, failures);
    if (titleMatch) {
      assert(!titles.has(titleMatch[1]), `Duplicate title on ${route}: ${titleMatch[1]}`, failures);
      titles.add(titleMatch[1]);
    }

    const descMatch = page.text.match(
      /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i
    );
    assert(Boolean(descMatch), `${route} missing meta description`, failures);
    if (descMatch) {
      assert(
        !descriptions.has(descMatch[1]),
        `Duplicate description on ${route}`,
        failures
      );
      descriptions.add(descMatch[1]);
    }

    const expectedCanonical =
      route === "/"
        ? EXPECTED_CANONICAL_ORIGIN
        : `${EXPECTED_CANONICAL_ORIGIN}${route}`;
    assert(
      page.text.includes(`rel="canonical" href="${expectedCanonical}"`),
      `${route} missing expected canonical ${expectedCanonical}`,
      failures
    );

    const h1Count = (page.text.match(/<h1[\s>]/gi) || []).length;
    assert(h1Count === 1, `${route} has ${h1Count} H1 tags (expected 1)`, failures);

    const jsonLdCount = (page.text.match(/application\/ld\+json/gi) || []).length;
    assert(jsonLdCount >= 2, `${route} has only ${jsonLdCount} JSON-LD blocks`, failures);

    summary.push(`${route}: HTTP ${page.status}, H1=${h1Count}, JSON-LD=${jsonLdCount}`);
  }

  console.log("=== Saral Digital SEO Audit Summary ===");
  for (const line of summary) {
    console.log("PASS:", line);
  }

  if (failures.length > 0) {
    console.error("\nFAILURES:");
    for (const f of failures) {
      console.error(" -", f);
    }
    process.exit(1);
  }

  console.log("\nAll SEO checks passed.");
}

runAudit().catch((err) => {
  console.error("Audit error:", err);
  process.exit(1);
});
