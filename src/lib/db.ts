import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import type { VideoPlatform } from "@/lib/video-url";

export interface VideoRecord {
  id: string;
  title: string;
  seo_title: string | null;
  description: string;
  video_url: string;
  platform: VideoPlatform;
  embed_url: string | null;
  thumbnail_url: string | null;
  category: string;
  duration: string | null;
  display_order: number;
  status: "published" | "draft";
  is_featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface FeatureRecord {
  id: string;
  slug: string;
  category: string;
  title: string;
  description: string;
  illustration_key: string;
  accent_theme: "blue" | "orange" | "purple" | "pink" | "teal" | "indigo";
  highlights: string[];
  is_verified_capability: boolean;
  display_order: number;
  status: "published" | "draft";
  updated_at: string;
}

export interface SiteSectionRecord {
  key: string;
  eyebrow: string;
  heading: string;
  heading_highlight: string;
  description: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  is_visible: boolean;
  updated_at: string;
}

export interface SeoSettingRecord {
  page_key: string;
  meta_title: string;
  meta_description: string;
  updated_at: string;
}

export interface MediaAssetRecord {
  id: string;
  filename: string;
  url: string;
  mime_type: string;
  size_bytes: number;
  alt_text: string;
  created_at: string;
}

export interface DemoEnquiryRecord {
  id: string;
  name: string;
  contact: string;
  business_name: string;
  business_type: string;
  locations: string;
  created_at: string;
}

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "saral-digital.db");

let dbInstance: DatabaseSync | null = null;

function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS videos (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      seo_title TEXT,
      description TEXT NOT NULL DEFAULT '',
      video_url TEXT NOT NULL,
      platform TEXT NOT NULL CHECK (platform IN ('youtube', 'instagram')),
      embed_url TEXT,
      thumbnail_url TEXT,
      category TEXT NOT NULL DEFAULT 'Product Walkthrough',
      duration TEXT,
      display_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
      is_featured INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS features (
      id TEXT PRIMARY KEY,
      slug TEXT UNIQUE NOT NULL,
      category TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      illustration_key TEXT NOT NULL,
      accent_theme TEXT NOT NULL DEFAULT 'blue',
      highlights TEXT NOT NULL DEFAULT '[]',
      is_verified_capability INTEGER NOT NULL DEFAULT 0,
      display_order INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS site_sections (
      key TEXT PRIMARY KEY,
      eyebrow TEXT NOT NULL DEFAULT '',
      heading TEXT NOT NULL,
      heading_highlight TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      primary_cta_label TEXT NOT NULL DEFAULT '',
      primary_cta_href TEXT NOT NULL DEFAULT '',
      secondary_cta_label TEXT NOT NULL DEFAULT '',
      secondary_cta_href TEXT NOT NULL DEFAULT '',
      is_visible INTEGER NOT NULL DEFAULT 1,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS seo_settings (
      page_key TEXT PRIMARY KEY,
      meta_title TEXT NOT NULL,
      meta_description TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS media_assets (
      id TEXT PRIMARY KEY,
      filename TEXT NOT NULL,
      url TEXT NOT NULL,
      mime_type TEXT NOT NULL,
      size_bytes INTEGER NOT NULL,
      alt_text TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS demo_enquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      contact TEXT NOT NULL,
      business_name TEXT NOT NULL,
      business_type TEXT NOT NULL,
      locations TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  seedInitialData(db);
  dbInstance = db;
  return db;
}

function seedInitialData(db: DatabaseSync) {
  const now = new Date().toISOString();

  const featureCount = db
    .prepare("SELECT COUNT(*) as count FROM features")
    .get() as { count: number };

  if (featureCount.count === 0) {
    const initialFeatures: Omit<FeatureRecord, "updated_at">[] = [
      {
        id: "feat-gbp",
        slug: "google-business-profile",
        category: "LOCAL PRESENCE",
        title: "Google Business Profile Management",
        description:
          "Manage your profile details, Google posts, photos, and customer reviews across locations from one workspace.",
        illustration_key: "gbp",
        accent_theme: "blue",
        highlights: [
          "Keep business hours, categories, and service details updated",
          "Publish Google profile posts and updates consistently",
          "Monitor and respond to customer reviews from one place",
          "Support multiple business locations under one dashboard",
        ],
        is_verified_capability: true,
        display_order: 1,
        status: "published",
      },
      {
        id: "feat-fb",
        slug: "facebook-management",
        category: "SOCIAL MEDIA",
        title: "Facebook Management",
        description:
          "Plan, schedule, and publish Facebook page updates while managing comments and messages in one unified inbox.",
        illustration_key: "facebook",
        accent_theme: "indigo",
        highlights: [
          "AI-assisted post drafting for your Facebook business page",
          "Content calendar planning and scheduled publishing where supported",
          "Manage page comments and customer messages in one place",
        ],
        is_verified_capability: true,
        display_order: 2,
        status: "published",
      },
      {
        id: "feat-ig",
        slug: "instagram-management",
        category: "SOCIAL MEDIA",
        title: "Instagram Management",
        description:
          "Create engaging Instagram content with AI assistance, schedule posts where supported, and stay responsive to DMs.",
        illustration_key: "instagram",
        accent_theme: "pink",
        highlights: [
          "Plan and schedule Instagram posts from a visual calendar",
          "AI-powered caption and post assistance tailored to your business",
          "Centralised comment and direct message management",
        ],
        is_verified_capability: true,
        display_order: 3,
        status: "published",
      },
      {
        id: "feat-web",
        slug: "website-management",
        category: "WEB PRESENCE",
        title: "Website Management",
        description:
          "Build and manage your business website, connect your own custom domain, and capture leads with forms and QR codes.",
        illustration_key: "website",
        accent_theme: "teal",
        highlights: [
          "Business website creation and ongoing management",
          "Connect your own custom domain",
          "Built-in lead capture forms and scannable QR codes",
          "Hosting and website management where included in the selected plan",
        ],
        is_verified_capability: true,
        display_order: 4,
        status: "published",
      },
      {
        id: "feat-seo",
        slug: "local-seo",
        category: "SEARCH VISIBILITY",
        title: "Local SEO Monitoring",
        description:
          "Track local keywords, monitor nearby competitors, and keep your local business signals structured and consistent.",
        illustration_key: "local-seo",
        accent_theme: "orange",
        highlights: [
          "Track local search keywords relevant to your service areas",
          "Competitor analysis to benchmark local profile activity",
          "Website updates using business profile information, if supported",
        ],
        is_verified_capability: true,
        display_order: 5,
        status: "published",
      },
      {
        id: "feat-ai-content",
        slug: "ai-content-assistant",
        category: "AI TOOLS",
        title: "AI Content Assistance",
        description:
          "Draft social posts, captions, and profile updates faster with AI-powered content assistance aligned with your business.",
        illustration_key: "ai-content",
        accent_theme: "purple",
        highlights: [
          "AI-powered social media post assistance for Instagram and Facebook",
          "Consistent brand tone and business details across drafts",
          "Speed up weekly content planning and scheduling",
        ],
        is_verified_capability: true,
        display_order: 6,
        status: "published",
      },
      {
        id: "feat-reviews",
        slug: "review-management",
        category: "REPUTATION",
        title: "Review Management",
        description:
          "Monitor customer reviews as they arrive, respond promptly, and use QR codes to make feedback collection effortless.",
        illustration_key: "reviews",
        accent_theme: "orange",
        highlights: [
          "Centralised Google review monitoring across locations",
          "Reply to customer feedback from one dashboard",
          "QR codes to direct customers to your business profile or enquiry form",
        ],
        is_verified_capability: true,
        display_order: 7,
        status: "published",
      },
      {
        id: "feat-ai-auto",
        slug: "ai-automation",
        category: "AI TOOLS",
        title: "AI-Powered Automation",
        description:
          "Reduce repetitive weekly marketing tasks with scheduled publishing where supported and optional WhatsApp lead add-ons.",
        illustration_key: "ai-automation",
        accent_theme: "blue",
        highlights: [
          "Automated publishing where supported across channels",
          "Multi-location task organisation from a single workspace",
          "Optional paid WhatsApp messages add-on for new leads (subject to plan confirmation)",
        ],
        is_verified_capability: true,
        display_order: 8,
        status: "published",
      },
      // Unverified / optional capabilities kept as draft until explicitly confirmed
      {
        id: "feat-appointments",
        slug: "appointment-scheduling",
        category: "BOOKINGS",
        title: "Appointment Scheduling",
        description:
          "Calendar and appointment booking interface (confirm product availability before publishing).",
        illustration_key: "appointments",
        accent_theme: "teal",
        highlights: ["Confirm capability availability in Saral Digital before publishing."],
        is_verified_capability: false,
        display_order: 9,
        status: "draft",
      },
      {
        id: "feat-vcard",
        slug: "digital-business-card",
        category: "SMART IDENTITY",
        title: "Digital Business Card",
        description:
          "Digital contact card and smartphone sharing (confirm product availability before publishing).",
        illustration_key: "digital-card",
        accent_theme: "indigo",
        highlights: ["Confirm capability availability in Saral Digital before publishing."],
        is_verified_capability: false,
        display_order: 10,
        status: "draft",
      },
      {
        id: "feat-links",
        slug: "links-instant-website",
        category: "WEB PRESENCE",
        title: "Links Page and Instant Website",
        description:
          "Mobile landing page and connected links (confirm product availability before publishing).",
        illustration_key: "links-page",
        accent_theme: "pink",
        highlights: ["Confirm capability availability in Saral Digital before publishing."],
        is_verified_capability: false,
        display_order: 11,
        status: "draft",
      },
      {
        id: "feat-menu",
        slug: "smart-digital-menu",
        category: "HOSPITALITY",
        title: "Smart Digital Menu",
        description:
          "Restaurant menu and QR code experience (confirm product availability before publishing).",
        illustration_key: "digital-menu",
        accent_theme: "orange",
        highlights: ["Confirm capability availability in Saral Digital before publishing."],
        is_verified_capability: false,
        display_order: 12,
        status: "draft",
      },
    ];

    const stmt = db.prepare(`
      INSERT INTO features (
        id, slug, category, title, description, illustration_key,
        accent_theme, highlights, is_verified_capability, display_order, status, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const f of initialFeatures) {
      stmt.run(
        f.id,
        f.slug,
        f.category,
        f.title,
        f.description,
        f.illustration_key,
        f.accent_theme,
        JSON.stringify(f.highlights),
        f.is_verified_capability ? 1 : 0,
        f.display_order,
        f.status,
        now
      );
    }
  }

  const sectionCount = db
    .prepare("SELECT COUNT(*) as count FROM site_sections")
    .get() as { count: number };

  if (sectionCount.count === 0) {
    const sections: Omit<SiteSectionRecord, "updated_at">[] = [
      {
        key: "hero",
        eyebrow: "SARAL DIGITAL BY SARAL ONE",
        heading: "Your entire digital presence.",
        heading_highlight: "One intelligent dashboard.",
        description:
          "Manage your business profiles, social channels, website, customer interactions and local visibility from one powerful platform.",
        primary_cta_label: "Book a Free Demo",
        primary_cta_href: "/contact",
        secondary_cta_label: "Explore Features",
        secondary_cta_href: "/features",
        is_visible: true,
      },
      {
        key: "feature_catalogue",
        eyebrow: "PRODUCT CAPABILITIES",
        heading: "Every channel,",
        heading_highlight: "one dashboard",
        description:
          "Manage your business's digital presence through one connected platform.",
        primary_cta_label: "",
        primary_cta_href: "",
        secondary_cta_label: "",
        secondary_cta_href: "",
        is_visible: true,
      },
      {
        key: "powerful_features",
        eyebrow: "BUILT FOR MODERN TEAMS",
        heading: "Everything you need to manage",
        heading_highlight: "your digital presence",
        description:
          "Designed to replace disconnected marketing tools with one calm, structured workspace.",
        primary_cta_label: "",
        primary_cta_href: "",
        secondary_cta_label: "",
        secondary_cta_href: "",
        is_visible: true,
      },
      {
        key: "video_showcase",
        eyebrow: "PRODUCT WALKTHROUGH",
        heading: "See Saral Digital",
        heading_highlight: "in action",
        description:
          "Explore how businesses can manage their digital presence with one connected platform.",
        primary_cta_label: "View All Videos",
        primary_cta_href: "/videos",
        secondary_cta_label: "",
        secondary_cta_href: "",
        is_visible: true,
      },
    ];

    const stmt = db.prepare(`
      INSERT INTO site_sections (
        key, eyebrow, heading, heading_highlight, description,
        primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href,
        is_visible, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const s of sections) {
      stmt.run(
        s.key,
        s.eyebrow,
        s.heading,
        s.heading_highlight,
        s.description,
        s.primary_cta_label,
        s.primary_cta_href,
        s.secondary_cta_label,
        s.secondary_cta_href,
        s.is_visible ? 1 : 0,
        now
      );
    }
  }

  const seoCount = db
    .prepare("SELECT COUNT(*) as count FROM seo_settings")
    .get() as { count: number };

  if (seoCount.count === 0) {
    const defaults: Omit<SeoSettingRecord, "updated_at">[] = [
      {
        page_key: "home",
        meta_title: "Saral Digital | Manage Your Business's Digital Presence",
        meta_description:
          "Manage Google Business Profile, Instagram, Facebook, website and local SEO activities from one dashboard with Saral Digital by Saral One.",
      },
      {
        page_key: "features",
        meta_title: "Features | Google Business Profile, Social & Local SEO",
        meta_description:
          "Explore Saral Digital features: Google Business Profile management, Instagram and Facebook scheduling, website management, local SEO tracking, and multi-location support.",
      },
      {
        page_key: "videos",
        meta_title: "Video Showcase | See Saral Digital in Action",
        meta_description:
          "Watch product walkthroughs and feature demos showing how Saral Digital helps businesses manage their digital presence from one dashboard.",
      },
    ];

    const stmt = db.prepare(`
      INSERT INTO seo_settings (page_key, meta_title, meta_description, updated_at)
      VALUES (?, ?, ?, ?)
    `);

    for (const d of defaults) {
      stmt.run(d.page_key, d.meta_title, d.meta_description, now);
    }
  }
}

function mapVideoRow(row: Record<string, unknown>): VideoRecord {
  return {
    id: String(row.id),
    title: String(row.title),
    seo_title: row.seo_title ? String(row.seo_title) : null,
    description: String(row.description ?? ""),
    video_url: String(row.video_url),
    platform: (row.platform as VideoPlatform) || "youtube",
    embed_url: row.embed_url ? String(row.embed_url) : null,
    thumbnail_url: row.thumbnail_url ? String(row.thumbnail_url) : null,
    category: String(row.category ?? "Product Walkthrough"),
    duration: row.duration ? String(row.duration) : null,
    display_order: Number(row.display_order ?? 0),
    status: row.status === "published" ? "published" : "draft",
    is_featured: Boolean(row.is_featured),
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

function mapFeatureRow(row: Record<string, unknown>): FeatureRecord {
  let highlights: string[] = [];
  try {
    highlights = JSON.parse(String(row.highlights || "[]")) as string[];
  } catch {
    highlights = [];
  }

  return {
    id: String(row.id),
    slug: String(row.slug),
    category: String(row.category),
    title: String(row.title),
    description: String(row.description),
    illustration_key: String(row.illustration_key),
    accent_theme: (row.accent_theme as FeatureRecord["accent_theme"]) || "blue",
    highlights,
    is_verified_capability: Boolean(row.is_verified_capability),
    display_order: Number(row.display_order ?? 0),
    status: row.status === "published" ? "published" : "draft",
    updated_at: String(row.updated_at),
  };
}

function mapSectionRow(row: Record<string, unknown>): SiteSectionRecord {
  return {
    key: String(row.key),
    eyebrow: String(row.eyebrow ?? ""),
    heading: String(row.heading),
    heading_highlight: String(row.heading_highlight ?? ""),
    description: String(row.description ?? ""),
    primary_cta_label: String(row.primary_cta_label ?? ""),
    primary_cta_href: String(row.primary_cta_href ?? ""),
    secondary_cta_label: String(row.secondary_cta_label ?? ""),
    secondary_cta_href: String(row.secondary_cta_href ?? ""),
    is_visible: Boolean(row.is_visible),
    updated_at: String(row.updated_at),
  };
}

/* ---------------- VIDEOS ---------------- */

export function listVideos(options?: { publishedOnly?: boolean }): VideoRecord[] {
  const db = getDb();
  const sql = options?.publishedOnly
    ? "SELECT * FROM videos WHERE status = 'published' ORDER BY is_featured DESC, display_order ASC, created_at DESC"
    : "SELECT * FROM videos ORDER BY display_order ASC, created_at DESC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapVideoRow);
}

export function getVideoById(id: string): VideoRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM videos WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapVideoRow(row) : null;
}

export function createVideo(
  input: Omit<VideoRecord, "id" | "created_at" | "updated_at">
): VideoRecord {
  const db = getDb();
  const id = `vid_${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();

  db.prepare(`
    INSERT INTO videos (
      id, title, seo_title, description, video_url, platform, embed_url,
      thumbnail_url, category, duration, display_order, status, is_featured,
      created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.title,
    input.seo_title,
    input.description,
    input.video_url,
    input.platform,
    input.embed_url,
    input.thumbnail_url,
    input.category,
    input.duration,
    input.display_order,
    input.status,
    input.is_featured ? 1 : 0,
    now,
    now
  );

  return getVideoById(id)!;
}

export function updateVideo(
  id: string,
  input: Partial<Omit<VideoRecord, "id" | "created_at" | "updated_at">>
): VideoRecord | null {
  const existing = getVideoById(id);
  if (!existing) return null;

  const db = getDb();
  const now = new Date().toISOString();
  const next = { ...existing, ...input };

  db.prepare(`
    UPDATE videos SET
      title = ?, seo_title = ?, description = ?, video_url = ?,
      platform = ?, embed_url = ?, thumbnail_url = ?, category = ?,
      duration = ?, display_order = ?, status = ?, is_featured = ?, updated_at = ?
    WHERE id = ?
  `).run(
    next.title,
    next.seo_title,
    next.description,
    next.video_url,
    next.platform,
    next.embed_url,
    next.thumbnail_url,
    next.category,
    next.duration,
    next.display_order,
    next.status,
    next.is_featured ? 1 : 0,
    now,
    id
  );

  return getVideoById(id);
}

export function deleteVideo(id: string): boolean {
  const db = getDb();
  const result = db.prepare("DELETE FROM videos WHERE id = ?").run(id);
  return result.changes > 0;
}

/* ---------------- FEATURES ---------------- */

export function listFeatures(options?: { publishedOnly?: boolean }): FeatureRecord[] {
  const db = getDb();
  const sql = options?.publishedOnly
    ? "SELECT * FROM features WHERE status = 'published' AND is_verified_capability = 1 ORDER BY display_order ASC"
    : "SELECT * FROM features ORDER BY display_order ASC";
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapFeatureRow);
}

export function getFeatureBySlug(slug: string): FeatureRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM features WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapFeatureRow(row) : null;
}

export function getFeatureById(id: string): FeatureRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM features WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapFeatureRow(row) : null;
}

export function createFeature(
  input: Omit<FeatureRecord, "id" | "updated_at">
): FeatureRecord {
  const db = getDb();
  const id = `feat_${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  const safeStatus = input.is_verified_capability ? input.status : "draft";

  db.prepare(`
    INSERT INTO features (
      id, slug, category, title, description, illustration_key,
      accent_theme, highlights, is_verified_capability, display_order, status, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.slug,
    input.category,
    input.title,
    input.description,
    input.illustration_key,
    input.accent_theme,
    JSON.stringify(input.highlights),
    input.is_verified_capability ? 1 : 0,
    input.display_order,
    safeStatus,
    now
  );

  return getFeatureById(id)!;
}

export function updateFeature(
  id: string,
  input: Partial<Omit<FeatureRecord, "id" | "updated_at">>
): FeatureRecord | null {
  const existing = getFeatureById(id);
  if (!existing) return null;

  const db = getDb();
  const now = new Date().toISOString();
  const next = { ...existing, ...input };
  const safeStatus = next.is_verified_capability ? next.status : "draft";

  db.prepare(`
    UPDATE features SET
      slug = ?, category = ?, title = ?, description = ?, illustration_key = ?,
      accent_theme = ?, highlights = ?, is_verified_capability = ?,
      display_order = ?, status = ?, updated_at = ?
    WHERE id = ?
  `).run(
    next.slug,
    next.category,
    next.title,
    next.description,
    next.illustration_key,
    next.accent_theme,
    JSON.stringify(next.highlights),
    next.is_verified_capability ? 1 : 0,
    next.display_order,
    safeStatus,
    now,
    id
  );

  return getFeatureById(id);
}

/* ---------------- SITE SECTIONS ---------------- */

export function listSiteSections(): SiteSectionRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM site_sections ORDER BY key ASC")
    .all() as Record<string, unknown>[];
  return rows.map(mapSectionRow);
}

export function getSiteSection(key: string): SiteSectionRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM site_sections WHERE key = ?")
    .get(key) as Record<string, unknown> | undefined;
  return row ? mapSectionRow(row) : null;
}

export function updateSiteSection(
  key: string,
  input: Partial<Omit<SiteSectionRecord, "key" | "updated_at">>
): SiteSectionRecord | null {
  const existing = getSiteSection(key);
  if (!existing) return null;

  const db = getDb();
  const now = new Date().toISOString();
  const next = { ...existing, ...input };

  db.prepare(`
    UPDATE site_sections SET
      eyebrow = ?, heading = ?, heading_highlight = ?, description = ?,
      primary_cta_label = ?, primary_cta_href = ?,
      secondary_cta_label = ?, secondary_cta_href = ?,
      is_visible = ?, updated_at = ?
    WHERE key = ?
  `).run(
    next.eyebrow,
    next.heading,
    next.heading_highlight,
    next.description,
    next.primary_cta_label,
    next.primary_cta_href,
    next.secondary_cta_label,
    next.secondary_cta_href,
    next.is_visible ? 1 : 0,
    now,
    key
  );

  return getSiteSection(key);
}

/* ---------------- SEO SETTINGS ---------------- */

export function listSeoSettings(): SeoSettingRecord[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM seo_settings ORDER BY page_key ASC")
    .all() as unknown as SeoSettingRecord[];
}

export function getSeoSetting(pageKey: string): SeoSettingRecord | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM seo_settings WHERE page_key = ?")
    .get(pageKey) as SeoSettingRecord | undefined;
  return row ?? null;
}

export function updateSeoSetting(
  pageKey: string,
  metaTitle: string,
  metaDescription: string
): SeoSettingRecord {
  const db = getDb();
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO seo_settings (page_key, meta_title, meta_description, updated_at)
    VALUES (?, ?, ?, ?)
    ON CONFLICT(page_key) DO UPDATE SET
      meta_title = excluded.meta_title,
      meta_description = excluded.meta_description,
      updated_at = excluded.updated_at
  `).run(pageKey, metaTitle, metaDescription, now);
  return getSeoSetting(pageKey)!;
}

/* ---------------- MEDIA ASSETS ---------------- */

export function listMediaAssets(): MediaAssetRecord[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM media_assets ORDER BY created_at DESC")
    .all() as unknown as MediaAssetRecord[];
}

export function createMediaAsset(
  input: Omit<MediaAssetRecord, "id" | "created_at">
): MediaAssetRecord {
  const db = getDb();
  const id = `med_${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO media_assets (id, filename, url, mime_type, size_bytes, alt_text, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.filename,
    input.url,
    input.mime_type,
    input.size_bytes,
    input.alt_text,
    now
  );
  return {
    id,
    ...input,
    created_at: now,
  };
}

/* ---------------- DEMO ENQUIRIES ---------------- */

export function listDemoEnquiries(): DemoEnquiryRecord[] {
  const db = getDb();
  return db
    .prepare("SELECT * FROM demo_enquiries ORDER BY created_at DESC LIMIT 50")
    .all() as unknown as DemoEnquiryRecord[];
}

export function saveDemoEnquiry(
  input: Omit<DemoEnquiryRecord, "id" | "created_at">
): DemoEnquiryRecord {
  const db = getDb();
  const id = `enq_${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO demo_enquiries (id, name, contact, business_name, business_type, locations, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    input.name,
    input.contact,
    input.business_name,
    input.business_type,
    input.locations,
    now
  );
  return { id, ...input, created_at: now };
}
