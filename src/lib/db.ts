import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import mysql, {
  type Pool,
  type ResultSetHeader,
  type RowDataPacket,
} from "mysql2/promise";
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

export interface CrmLeadOutboxRecord {
  externalId: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  status: "pending" | "processing" | "failed" | "synced" | "duplicate";
  crmLeadId: string | null;
  attempts: number;
  lastError: string | null;
  nextAttemptAt: number;
  lockedUntil: number | null;
}

export type DemoSubmissionClaim = "claimed" | "succeeded" | "processing";

/* ---------------- SEED DATA ---------------- */

const INITIAL_FEATURES: Omit<FeatureRecord, "updated_at">[] = [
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
    accent_theme: "blue",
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
    accent_theme: "indigo",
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
    accent_theme: "purple",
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
    accent_theme: "blue",
    highlights: ["Confirm capability availability in Saral Digital before publishing."],
    is_verified_capability: false,
    display_order: 12,
    status: "draft",
  },
];

const INITIAL_SECTIONS: Omit<SiteSectionRecord, "updated_at">[] = [
  {
    key: "hero",
    eyebrow: "SARAL DIGITAL BY SARAL ONE",
    heading: "Your entire digital presence.",
    heading_highlight: "One intelligent dashboard.",
    description:
      "Manage your business profiles, social channels, website, customer interactions and local visibility from one powerful platform.",
    primary_cta_label: "Book a Trial",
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

const INITIAL_SEO: Omit<SeoSettingRecord, "updated_at">[] = [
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

/* ---------------- DRIVER SELECTION ---------------- */

function hasMysqlConfig(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      (process.env.DB_HOST && process.env.DB_NAME && process.env.DB_USER)
  );
}

export function getDatabaseEngine(): "mysql" | "sqlite" {
  return hasMysqlConfig() ? "mysql" : "sqlite";
}

let mysqlPool: Pool | null = null;
let mysqlInitialized = false;

async function getMysqlPool(): Promise<Pool> {
  if (!mysqlPool) {
    if (process.env.DATABASE_URL) {
      mysqlPool = mysql.createPool(process.env.DATABASE_URL);
    } else {
      mysqlPool = mysql.createPool({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        waitForConnections: true,
        connectionLimit: 10,
      });
    }
  }

  if (!mysqlInitialized) {
    await ensureMysqlTablesAndSeed(mysqlPool);
    mysqlInitialized = true;
  }

  return mysqlPool;
}

async function ensureMysqlTablesAndSeed(pool: Pool) {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS videos (
      id VARCHAR(64) PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      seo_title VARCHAR(255) NULL,
      description TEXT NOT NULL,
      video_url VARCHAR(512) NOT NULL,
      platform ENUM('youtube', 'instagram') NOT NULL,
      embed_url VARCHAR(512) NULL,
      thumbnail_url VARCHAR(512) NULL,
      category VARCHAR(100) NOT NULL DEFAULT 'Product Walkthrough',
      duration VARCHAR(32) NULL,
      display_order INT NOT NULL DEFAULT 0,
      status ENUM('published', 'draft') NOT NULL DEFAULT 'draft',
      is_featured TINYINT(1) NOT NULL DEFAULT 0,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS features (
      id VARCHAR(64) PRIMARY KEY,
      slug VARCHAR(120) NOT NULL UNIQUE,
      category VARCHAR(80) NOT NULL,
      title VARCHAR(180) NOT NULL,
      description TEXT NOT NULL,
      illustration_key VARCHAR(255) NOT NULL,
      accent_theme VARCHAR(32) NOT NULL DEFAULT 'blue',
      highlights JSON NOT NULL,
      is_verified_capability TINYINT(1) NOT NULL DEFAULT 0,
      display_order INT NOT NULL DEFAULT 0,
      status ENUM('published', 'draft') NOT NULL DEFAULT 'draft',
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS site_sections (
      \`key\` VARCHAR(64) PRIMARY KEY,
      eyebrow VARCHAR(120) NOT NULL DEFAULT '',
      heading VARCHAR(255) NOT NULL,
      heading_highlight VARCHAR(180) NOT NULL DEFAULT '',
      description TEXT NOT NULL,
      primary_cta_label VARCHAR(80) NOT NULL DEFAULT '',
      primary_cta_href VARCHAR(255) NOT NULL DEFAULT '',
      secondary_cta_label VARCHAR(80) NOT NULL DEFAULT '',
      secondary_cta_href VARCHAR(255) NOT NULL DEFAULT '',
      is_visible TINYINT(1) NOT NULL DEFAULT 1,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS seo_settings (
      page_key VARCHAR(64) PRIMARY KEY,
      meta_title VARCHAR(180) NOT NULL,
      meta_description TEXT NOT NULL,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS media_assets (
      id VARCHAR(64) PRIMARY KEY,
      filename VARCHAR(255) NOT NULL,
      url VARCHAR(512) NOT NULL,
      mime_type VARCHAR(100) NOT NULL,
      size_bytes INT NOT NULL,
      alt_text VARCHAR(255) NOT NULL DEFAULT '',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS demo_enquiries (
      id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      contact VARCHAR(180) NOT NULL,
      business_name VARCHAR(180) NOT NULL,
      business_type VARCHAR(100) NOT NULL,
      locations VARCHAR(64) NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS crm_lead_outbox (
      external_id VARCHAR(64) PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      phone VARCHAR(120) NOT NULL,
      email VARCHAR(255) NOT NULL,
      notes TEXT NOT NULL,
      status VARCHAR(16) NOT NULL DEFAULT 'pending',
      crm_lead_id VARCHAR(128) NULL,
      attempts INT NOT NULL DEFAULT 0,
      last_error VARCHAR(255) NULL,
      next_attempt_at BIGINT NOT NULL,
      locked_until BIGINT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_crm_lead_outbox_due (status, next_attempt_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS demo_submission_keys (
      submission_id VARCHAR(64) PRIMARY KEY,
      status VARCHAR(16) NOT NULL DEFAULT 'processing',
      locked_until BIGINT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      INDEX idx_demo_submission_keys_status (status, locked_until)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  const [featCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) as count FROM features"
  );
  if (Number(featCountRows[0]?.count ?? 0) === 0) {
    for (const f of INITIAL_FEATURES) {
      await pool.query(
        `INSERT INTO features (id, slug, category, title, description, illustration_key, accent_theme, highlights, is_verified_capability, display_order, status)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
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
        ]
      );
    }
  }

  const [secCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) as count FROM site_sections"
  );
  if (Number(secCountRows[0]?.count ?? 0) === 0) {
    for (const s of INITIAL_SECTIONS) {
      await pool.query(
        `INSERT INTO site_sections (\`key\`, eyebrow, heading, heading_highlight, description, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, is_visible)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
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
        ]
      );
    }
  }

  const [seoCountRows] = await pool.query<RowDataPacket[]>(
    "SELECT COUNT(*) as count FROM seo_settings"
  );
  if (Number(seoCountRows[0]?.count ?? 0) === 0) {
    for (const d of INITIAL_SEO) {
      await pool.query(
        `INSERT INTO seo_settings (page_key, meta_title, meta_description) VALUES (?, ?, ?)`,
        [d.page_key, d.meta_title, d.meta_description]
      );
    }
  }
}

/* ---------------- SQLITE FALLBACK (LOCAL DEV ONLY) ---------------- */

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "saral-digital.db");
let sqliteInstance: DatabaseSync | null = null;

function getSqliteDb(): DatabaseSync {
  if (sqliteInstance) return sqliteInstance;

  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  const db = new DatabaseSync(DB_PATH);
  db.exec(`
    PRAGMA journal_mode = WAL;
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
    CREATE TABLE IF NOT EXISTS crm_lead_outbox (
      external_id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      notes TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'processing', 'failed', 'synced', 'duplicate')),
      crm_lead_id TEXT,
      attempts INTEGER NOT NULL DEFAULT 0,
      last_error TEXT,
      next_attempt_at INTEGER NOT NULL,
      locked_until INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_crm_lead_outbox_due
      ON crm_lead_outbox (status, next_attempt_at);
    CREATE TABLE IF NOT EXISTS demo_submission_keys (
      submission_id TEXT PRIMARY KEY,
      status TEXT NOT NULL DEFAULT 'processing'
        CHECK (status IN ('processing', 'succeeded', 'failed')),
      locked_until INTEGER,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_demo_submission_keys_status
      ON demo_submission_keys (status, locked_until);
  `);

  const now = new Date().toISOString();
  const fc = db.prepare("SELECT COUNT(*) as count FROM features").get() as { count: number };
  if (fc.count === 0) {
    const stmt = db.prepare(
      `INSERT INTO features (id, slug, category, title, description, illustration_key, accent_theme, highlights, is_verified_capability, display_order, status, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const f of INITIAL_FEATURES) {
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

  const sc = db.prepare("SELECT COUNT(*) as count FROM site_sections").get() as { count: number };
  if (sc.count === 0) {
    const stmt = db.prepare(
      `INSERT INTO site_sections (key, eyebrow, heading, heading_highlight, description, primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href, is_visible, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    );
    for (const s of INITIAL_SECTIONS) {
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

  const seoc = db.prepare("SELECT COUNT(*) as count FROM seo_settings").get() as { count: number };
  if (seoc.count === 0) {
    const stmt = db.prepare(
      `INSERT INTO seo_settings (page_key, meta_title, meta_description, updated_at) VALUES (?, ?, ?, ?)`
    );
    for (const d of INITIAL_SEO) {
      stmt.run(d.page_key, d.meta_title, d.meta_description, now);
    }
  }

  sqliteInstance = db;
  return db;
}

/* ---------------- MAPPERS ---------------- */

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
    created_at: new Date(String(row.created_at)).toISOString(),
    updated_at: new Date(String(row.updated_at)).toISOString(),
  };
}

function mapFeatureRow(row: Record<string, unknown>): FeatureRecord {
  let highlights: string[] = [];
  if (Array.isArray(row.highlights)) {
    highlights = row.highlights.map(String);
  } else {
    try {
      highlights = JSON.parse(String(row.highlights || "[]")) as string[];
    } catch {
      highlights = [];
    }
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
    updated_at: new Date(String(row.updated_at)).toISOString(),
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
    updated_at: new Date(String(row.updated_at)).toISOString(),
  };
}

/* ---------------- VIDEOS ---------------- */

export async function listVideos(options?: {
  publishedOnly?: boolean;
}): Promise<VideoRecord[]> {
  const sql = options?.publishedOnly
    ? "SELECT * FROM videos WHERE status = 'published' ORDER BY is_featured DESC, display_order ASC, created_at DESC"
    : "SELECT * FROM videos ORDER BY display_order ASC, created_at DESC";

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(sql);
    return rows.map(mapVideoRow);
  }
  const rows = getSqliteDb().prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapVideoRow);
}

export async function getVideoById(id: string): Promise<VideoRecord | null> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM videos WHERE id = ?",
      [id]
    );
    return rows[0] ? mapVideoRow(rows[0]) : null;
  }
  const row = getSqliteDb()
    .prepare("SELECT * FROM videos WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapVideoRow(row) : null;
}

export async function createVideo(
  input: Omit<VideoRecord, "id" | "created_at" | "updated_at">
): Promise<VideoRecord> {
  const id = `vid_${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `INSERT INTO videos (id, title, seo_title, description, video_url, platform, embed_url, thumbnail_url, category, duration, display_order, status, is_featured)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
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
      ]
    );
    return (await getVideoById(id))!;
  }

  getSqliteDb()
    .prepare(
      `INSERT INTO videos (id, title, seo_title, description, video_url, platform, embed_url, thumbnail_url, category, duration, display_order, status, is_featured, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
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

  return (await getVideoById(id))!;
}

export async function updateVideo(
  id: string,
  input: Partial<Omit<VideoRecord, "id" | "created_at" | "updated_at">>
): Promise<VideoRecord | null> {
  const existing = await getVideoById(id);
  if (!existing) return null;
  const next = { ...existing, ...input };

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `UPDATE videos SET title = ?, seo_title = ?, description = ?, video_url = ?, platform = ?, embed_url = ?, thumbnail_url = ?, category = ?, duration = ?, display_order = ?, status = ?, is_featured = ? WHERE id = ?`,
      [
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
        id,
      ]
    );
    return getVideoById(id);
  }

  getSqliteDb()
    .prepare(
      `UPDATE videos SET title = ?, seo_title = ?, description = ?, video_url = ?, platform = ?, embed_url = ?, thumbnail_url = ?, category = ?, duration = ?, display_order = ?, status = ?, is_featured = ?, updated_at = ? WHERE id = ?`
    )
    .run(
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
      new Date().toISOString(),
      id
    );

  return getVideoById(id);
}

export async function deleteVideo(id: string): Promise<boolean> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [result] = await pool.query("DELETE FROM videos WHERE id = ?", [id]);
    return (result as { affectedRows: number }).affectedRows > 0;
  }
  const result = getSqliteDb().prepare("DELETE FROM videos WHERE id = ?").run(id);
  return Number(result.changes) > 0;
}

/* ---------------- FEATURES ---------------- */

export async function listFeatures(options?: {
  publishedOnly?: boolean;
}): Promise<FeatureRecord[]> {
  const sql = options?.publishedOnly
    ? "SELECT * FROM features WHERE status = 'published' AND is_verified_capability = 1 ORDER BY display_order ASC"
    : "SELECT * FROM features ORDER BY display_order ASC";

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(sql);
    return rows.map(mapFeatureRow);
  }
  const rows = getSqliteDb().prepare(sql).all() as Record<string, unknown>[];
  return rows.map(mapFeatureRow);
}

export async function getFeatureBySlug(
  slug: string
): Promise<FeatureRecord | null> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM features WHERE slug = ?",
      [slug]
    );
    return rows[0] ? mapFeatureRow(rows[0]) : null;
  }
  const row = getSqliteDb()
    .prepare("SELECT * FROM features WHERE slug = ?")
    .get(slug) as Record<string, unknown> | undefined;
  return row ? mapFeatureRow(row) : null;
}

export async function getFeatureById(
  id: string
): Promise<FeatureRecord | null> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM features WHERE id = ?",
      [id]
    );
    return rows[0] ? mapFeatureRow(rows[0]) : null;
  }
  const row = getSqliteDb()
    .prepare("SELECT * FROM features WHERE id = ?")
    .get(id) as Record<string, unknown> | undefined;
  return row ? mapFeatureRow(row) : null;
}

export async function createFeature(
  input: Omit<FeatureRecord, "id" | "updated_at">
): Promise<FeatureRecord> {
  const id = `feat_${crypto.randomUUID().slice(0, 8)}`;
  const safeStatus = input.is_verified_capability ? input.status : "draft";

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `INSERT INTO features (id, slug, category, title, description, illustration_key, accent_theme, highlights, is_verified_capability, display_order, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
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
      ]
    );
    return (await getFeatureById(id))!;
  }

  getSqliteDb()
    .prepare(
      `INSERT INTO features (id, slug, category, title, description, illustration_key, accent_theme, highlights, is_verified_capability, display_order, status, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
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
      new Date().toISOString()
    );

  return (await getFeatureById(id))!;
}

export async function updateFeature(
  id: string,
  input: Partial<Omit<FeatureRecord, "id" | "updated_at">>
): Promise<FeatureRecord | null> {
  const existing = await getFeatureById(id);
  if (!existing) return null;
  const next = { ...existing, ...input };
  const safeStatus = next.is_verified_capability ? next.status : "draft";

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `UPDATE features SET slug = ?, category = ?, title = ?, description = ?, illustration_key = ?, accent_theme = ?, highlights = ?, is_verified_capability = ?, display_order = ?, status = ? WHERE id = ?`,
      [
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
        id,
      ]
    );
    return getFeatureById(id);
  }

  getSqliteDb()
    .prepare(
      `UPDATE features SET slug = ?, category = ?, title = ?, description = ?, illustration_key = ?, accent_theme = ?, highlights = ?, is_verified_capability = ?, display_order = ?, status = ?, updated_at = ? WHERE id = ?`
    )
    .run(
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
      new Date().toISOString(),
      id
    );

  return getFeatureById(id);
}

/* ---------------- SITE SECTIONS ---------------- */

export async function listSiteSections(): Promise<SiteSectionRecord[]> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM site_sections ORDER BY `key` ASC"
    );
    return rows.map(mapSectionRow);
  }
  const rows = getSqliteDb()
    .prepare("SELECT * FROM site_sections ORDER BY key ASC")
    .all() as Record<string, unknown>[];
  return rows.map(mapSectionRow);
}

export async function getSiteSection(
  key: string
): Promise<SiteSectionRecord | null> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM site_sections WHERE `key` = ?",
      [key]
    );
    return rows[0] ? mapSectionRow(rows[0]) : null;
  }
  const row = getSqliteDb()
    .prepare("SELECT * FROM site_sections WHERE key = ?")
    .get(key) as Record<string, unknown> | undefined;
  return row ? mapSectionRow(row) : null;
}

export async function updateSiteSection(
  key: string,
  input: Partial<Omit<SiteSectionRecord, "key" | "updated_at">>
): Promise<SiteSectionRecord | null> {
  const existing = await getSiteSection(key);
  if (!existing) return null;
  const next = { ...existing, ...input };

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `UPDATE site_sections SET eyebrow = ?, heading = ?, heading_highlight = ?, description = ?, primary_cta_label = ?, primary_cta_href = ?, secondary_cta_label = ?, secondary_cta_href = ?, is_visible = ? WHERE \`key\` = ?`,
      [
        next.eyebrow,
        next.heading,
        next.heading_highlight,
        next.description,
        next.primary_cta_label,
        next.primary_cta_href,
        next.secondary_cta_label,
        next.secondary_cta_href,
        next.is_visible ? 1 : 0,
        key,
      ]
    );
    return getSiteSection(key);
  }

  getSqliteDb()
    .prepare(
      `UPDATE site_sections SET eyebrow = ?, heading = ?, heading_highlight = ?, description = ?, primary_cta_label = ?, primary_cta_href = ?, secondary_cta_label = ?, secondary_cta_href = ?, is_visible = ?, updated_at = ? WHERE key = ?`
    )
    .run(
      next.eyebrow,
      next.heading,
      next.heading_highlight,
      next.description,
      next.primary_cta_label,
      next.primary_cta_href,
      next.secondary_cta_label,
      next.secondary_cta_href,
      next.is_visible ? 1 : 0,
      new Date().toISOString(),
      key
    );

  return getSiteSection(key);
}

/* ---------------- SEO SETTINGS ---------------- */

function mapSeoRow(r: Record<string, unknown>): SeoSettingRecord {
  return {
    page_key: String(r.page_key),
    meta_title: String(r.meta_title),
    meta_description: String(r.meta_description),
    updated_at: new Date(String(r.updated_at)).toISOString(),
  };
}

function mapMediaRow(r: Record<string, unknown>): MediaAssetRecord {
  return {
    id: String(r.id),
    filename: String(r.filename),
    url: String(r.url),
    mime_type: String(r.mime_type),
    size_bytes: Number(r.size_bytes),
    alt_text: String(r.alt_text ?? ""),
    created_at: new Date(String(r.created_at)).toISOString(),
  };
}

function mapEnquiryRow(r: Record<string, unknown>): DemoEnquiryRecord {
  return {
    id: String(r.id),
    name: String(r.name),
    contact: String(r.contact),
    business_name: String(r.business_name),
    business_type: String(r.business_type),
    locations: String(r.locations),
    created_at: new Date(String(r.created_at)).toISOString(),
  };
}

export async function listSeoSettings(): Promise<SeoSettingRecord[]> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM seo_settings ORDER BY page_key ASC"
    );
    return rows.map(mapSeoRow);
  }
  const rows = getSqliteDb()
    .prepare("SELECT * FROM seo_settings ORDER BY page_key ASC")
    .all() as Record<string, unknown>[];
  return rows.map(mapSeoRow);
}

export async function getSeoSetting(
  pageKey: string
): Promise<SeoSettingRecord | null> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM seo_settings WHERE page_key = ?",
      [pageKey]
    );
    return rows[0] ? mapSeoRow(rows[0]) : null;
  }
  const row = getSqliteDb()
    .prepare("SELECT * FROM seo_settings WHERE page_key = ?")
    .get(pageKey) as Record<string, unknown> | undefined;
  return row ? mapSeoRow(row) : null;
}

export async function updateSeoSetting(
  pageKey: string,
  metaTitle: string,
  metaDescription: string
): Promise<SeoSettingRecord> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `INSERT INTO seo_settings (page_key, meta_title, meta_description) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE meta_title = VALUES(meta_title), meta_description = VALUES(meta_description)`,
      [pageKey, metaTitle, metaDescription]
    );
    return (await getSeoSetting(pageKey))!;
  }

  getSqliteDb()
    .prepare(
      `INSERT INTO seo_settings (page_key, meta_title, meta_description, updated_at)
       VALUES (?, ?, ?, ?)
       ON CONFLICT(page_key) DO UPDATE SET meta_title = excluded.meta_title, meta_description = excluded.meta_description, updated_at = excluded.updated_at`
    )
    .run(pageKey, metaTitle, metaDescription, new Date().toISOString());

  return (await getSeoSetting(pageKey))!;
}

/* ---------------- MEDIA ASSETS ---------------- */

export async function listMediaAssets(): Promise<MediaAssetRecord[]> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM media_assets ORDER BY created_at DESC"
    );
    return rows.map(mapMediaRow);
  }
  const rows = getSqliteDb()
    .prepare("SELECT * FROM media_assets ORDER BY created_at DESC")
    .all() as Record<string, unknown>[];
  return rows.map(mapMediaRow);
}

export async function createMediaAsset(
  input: Omit<MediaAssetRecord, "id" | "created_at">
): Promise<MediaAssetRecord> {
  const id = `med_${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `INSERT INTO media_assets (id, filename, url, mime_type, size_bytes, alt_text) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, input.filename, input.url, input.mime_type, input.size_bytes, input.alt_text]
    );
    return { id, ...input, created_at: now };
  }

  getSqliteDb()
    .prepare(
      `INSERT INTO media_assets (id, filename, url, mime_type, size_bytes, alt_text, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(id, input.filename, input.url, input.mime_type, input.size_bytes, input.alt_text, now);

  return { id, ...input, created_at: now };
}

export async function deleteMediaAsset(id: string): Promise<MediaAssetRecord | null> {
  const all = await listMediaAssets();
  const target = all.find((a) => a.id === id);
  if (!target) return null;

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query("DELETE FROM media_assets WHERE id = ?", [id]);
  } else {
    getSqliteDb().prepare("DELETE FROM media_assets WHERE id = ?").run(id);
  }
  return target;
}

/* ---------------- DEMO ENQUIRIES ---------------- */

export async function listDemoEnquiries(): Promise<DemoEnquiryRecord[]> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM demo_enquiries ORDER BY created_at DESC LIMIT 50"
    );
    return rows.map(mapEnquiryRow);
  }
  const rows = getSqliteDb()
    .prepare("SELECT * FROM demo_enquiries ORDER BY created_at DESC LIMIT 50")
    .all() as Record<string, unknown>[];
  return rows.map(mapEnquiryRow);
}

export async function saveDemoEnquiry(
  input: Omit<DemoEnquiryRecord, "id" | "created_at">
): Promise<DemoEnquiryRecord> {
  const id = `enq_${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `INSERT INTO demo_enquiries (id, name, contact, business_name, business_type, locations) VALUES (?, ?, ?, ?, ?, ?)`,
      [id, input.name, input.contact, input.business_name, input.business_type, input.locations]
    );
    return { id, ...input, created_at: now };
  }

  getSqliteDb()
    .prepare(
      `INSERT INTO demo_enquiries (id, name, contact, business_name, business_type, locations, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)`
    )
    .run(id, input.name, input.contact, input.business_name, input.business_type, input.locations, now);

  return { id, ...input, created_at: now };
}

function mapCrmLeadOutboxRow(
  row: Record<string, unknown>
): CrmLeadOutboxRecord {
  return {
    externalId: String(row.external_id),
    name: String(row.name),
    phone: String(row.phone),
    email: String(row.email),
    notes: String(row.notes),
    status: String(row.status) as CrmLeadOutboxRecord["status"],
    crmLeadId: row.crm_lead_id == null ? null : String(row.crm_lead_id),
    attempts: Number(row.attempts),
    lastError: row.last_error == null ? null : String(row.last_error),
    nextAttemptAt: Number(row.next_attempt_at),
    lockedUntil: row.locked_until == null ? null : Number(row.locked_until),
  };
}

export async function enqueueCrmLead(
  input: Pick<
    CrmLeadOutboxRecord,
    "externalId" | "name" | "phone" | "email" | "notes"
  >,
  now: number
): Promise<void> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(
      `INSERT IGNORE INTO crm_lead_outbox
        (external_id, name, phone, email, notes, status, next_attempt_at)
       VALUES (?, ?, ?, ?, ?, 'pending', ?)`,
      [input.externalId, input.name, input.phone, input.email, input.notes, now]
    );
    return;
  }

  const timestamp = new Date(now).toISOString();
  getSqliteDb()
    .prepare(
      `INSERT OR IGNORE INTO crm_lead_outbox
        (external_id, name, phone, email, notes, status, next_attempt_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, 'pending', ?, ?, ?)`
    )
    .run(
      input.externalId,
      input.name,
      input.phone,
      input.email,
      input.notes,
      now,
      timestamp,
      timestamp
    );
}

export async function getCrmLeadOutboxEntry(
  externalId: string
): Promise<CrmLeadOutboxRecord | null> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT * FROM crm_lead_outbox WHERE external_id = ? LIMIT 1",
      [externalId]
    );
    return rows[0] ? mapCrmLeadOutboxRow(rows[0]) : null;
  }

  const row = getSqliteDb()
    .prepare("SELECT * FROM crm_lead_outbox WHERE external_id = ? LIMIT 1")
    .get(externalId) as Record<string, unknown> | undefined;
  return row ? mapCrmLeadOutboxRow(row) : null;
}

export async function listDueCrmLeadOutboxEntries(
  now: number,
  limit: number
): Promise<CrmLeadOutboxRecord[]> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [rows] = await pool.query<RowDataPacket[]>(
      `SELECT * FROM crm_lead_outbox
       WHERE (status IN ('pending', 'failed') AND next_attempt_at <= ?)
          OR (status = 'processing' AND locked_until IS NOT NULL AND locked_until <= ?)
       ORDER BY next_attempt_at ASC
       LIMIT ?`,
      [now, now, limit]
    );
    return rows.map(mapCrmLeadOutboxRow);
  }

  const rows = getSqliteDb()
    .prepare(
      `SELECT * FROM crm_lead_outbox
       WHERE (status IN ('pending', 'failed') AND next_attempt_at <= ?)
          OR (status = 'processing' AND locked_until IS NOT NULL AND locked_until <= ?)
       ORDER BY next_attempt_at ASC
       LIMIT ?`
    )
    .all(now, now, limit) as Record<string, unknown>[];
  return rows.map(mapCrmLeadOutboxRow);
}

export async function claimCrmLeadOutboxEntry(
  externalId: string,
  now: number,
  leaseUntil: number
): Promise<boolean> {
  const sql = `UPDATE crm_lead_outbox
    SET status = 'processing', attempts = attempts + 1, locked_until = ?, last_error = NULL
    WHERE external_id = ?
      AND ((status IN ('pending', 'failed') AND next_attempt_at <= ?)
        OR (status = 'processing' AND locked_until IS NOT NULL AND locked_until <= ?))`;

  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [result] = await pool.query<ResultSetHeader>(sql, [
      leaseUntil,
      externalId,
      now,
      now,
    ]);
    return result.affectedRows === 1;
  }

  const result = getSqliteDb()
    .prepare(sql)
    .run(leaseUntil, externalId, now, now);
  return result.changes === 1;
}

export async function markCrmLeadOutboxSynced(
  externalId: string,
  crmLeadId: string | null
): Promise<void> {
  const now = new Date().toISOString();
  await updateCrmLeadOutbox(
    `UPDATE crm_lead_outbox SET status = 'synced', crm_lead_id = ?,
       last_error = NULL, locked_until = NULL WHERE external_id = ?`,
    [crmLeadId, externalId],
    `UPDATE crm_lead_outbox SET status = 'synced', crm_lead_id = ?,
       last_error = NULL, locked_until = NULL, updated_at = ? WHERE external_id = ?`,
    [crmLeadId, now, externalId]
  );
}

export async function markCrmLeadOutboxDuplicate(
  externalId: string
): Promise<void> {
  const error = "CRM reported an existing phone number (HTTP 409)";
  const now = new Date().toISOString();
  await updateCrmLeadOutbox(
    `UPDATE crm_lead_outbox SET status = 'duplicate', last_error = ?,
       locked_until = NULL WHERE external_id = ?`,
    [error, externalId],
    `UPDATE crm_lead_outbox SET status = 'duplicate', last_error = ?,
       locked_until = NULL, updated_at = ? WHERE external_id = ?`,
    [error, now, externalId]
  );
}

export async function markCrmLeadOutboxFailed(
  externalId: string,
  error: string,
  nextAttemptAt: number
): Promise<void> {
  const now = new Date().toISOString();
  await updateCrmLeadOutbox(
    `UPDATE crm_lead_outbox SET status = 'failed', last_error = ?,
       next_attempt_at = ?, locked_until = NULL WHERE external_id = ?`,
    [error, nextAttemptAt, externalId],
    `UPDATE crm_lead_outbox SET status = 'failed', last_error = ?,
       next_attempt_at = ?, locked_until = NULL, updated_at = ? WHERE external_id = ?`,
    [error, nextAttemptAt, now, externalId]
  );
}

async function updateCrmLeadOutbox(
  mysqlSql: string,
  mysqlValues: (string | number | null)[],
  sqliteSql: string,
  sqliteValues: (string | number | null)[]
): Promise<void> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(mysqlSql, mysqlValues);
    return;
  }

  getSqliteDb().prepare(sqliteSql).run(...sqliteValues);
}

export async function claimDemoSubmission(
  submissionId: string,
  now: number,
  leaseUntil: number
): Promise<DemoSubmissionClaim> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    const [insertResult] = await pool.query<ResultSetHeader>(
      `INSERT IGNORE INTO demo_submission_keys
        (submission_id, status, locked_until) VALUES (?, 'processing', ?)`,
      [submissionId, leaseUntil]
    );
    if (insertResult.affectedRows === 1) return "claimed";

    const [updateResult] = await pool.query<ResultSetHeader>(
      `UPDATE demo_submission_keys
       SET status = 'processing', locked_until = ?
       WHERE submission_id = ?
         AND (status = 'failed'
           OR (status = 'processing' AND locked_until IS NOT NULL AND locked_until <= ?))`,
      [leaseUntil, submissionId, now]
    );
    if (updateResult.affectedRows === 1) return "claimed";

    const [rows] = await pool.query<RowDataPacket[]>(
      "SELECT status FROM demo_submission_keys WHERE submission_id = ? LIMIT 1",
      [submissionId]
    );
    return rows[0]?.status === "succeeded" ? "succeeded" : "processing";
  }

  const db = getSqliteDb();
  const timestamp = new Date(now).toISOString();
  const insertResult = db
    .prepare(
      `INSERT OR IGNORE INTO demo_submission_keys
        (submission_id, status, locked_until, created_at, updated_at)
       VALUES (?, 'processing', ?, ?, ?)`
    )
    .run(submissionId, leaseUntil, timestamp, timestamp);
  if (insertResult.changes === 1) return "claimed";

  const updateResult = db
    .prepare(
      `UPDATE demo_submission_keys
       SET status = 'processing', locked_until = ?, updated_at = ?
       WHERE submission_id = ?
         AND (status = 'failed'
           OR (status = 'processing' AND locked_until IS NOT NULL AND locked_until <= ?))`
    )
    .run(leaseUntil, timestamp, submissionId, now);
  if (updateResult.changes === 1) return "claimed";

  const row = db
    .prepare("SELECT status FROM demo_submission_keys WHERE submission_id = ?")
    .get(submissionId) as { status: string } | undefined;
  return row?.status === "succeeded" ? "succeeded" : "processing";
}

export async function markDemoSubmissionSucceeded(
  submissionId: string
): Promise<void> {
  await updateDemoSubmission(
    `UPDATE demo_submission_keys
     SET status = 'succeeded', locked_until = NULL WHERE submission_id = ?`,
    [submissionId],
    `UPDATE demo_submission_keys
     SET status = 'succeeded', locked_until = NULL, updated_at = ? WHERE submission_id = ?`,
    [new Date().toISOString(), submissionId]
  );
}

export async function markDemoSubmissionFailed(
  submissionId: string
): Promise<void> {
  await updateDemoSubmission(
    `UPDATE demo_submission_keys
     SET status = 'failed', locked_until = NULL WHERE submission_id = ?`,
    [submissionId],
    `UPDATE demo_submission_keys
     SET status = 'failed', locked_until = NULL, updated_at = ? WHERE submission_id = ?`,
    [new Date().toISOString(), submissionId]
  );
}

async function updateDemoSubmission(
  mysqlSql: string,
  mysqlValues: (string | number)[],
  sqliteSql: string,
  sqliteValues: (string | number)[]
): Promise<void> {
  if (hasMysqlConfig()) {
    const pool = await getMysqlPool();
    await pool.query(mysqlSql, mysqlValues);
    return;
  }

  getSqliteDb().prepare(sqliteSql).run(...sqliteValues);
}
