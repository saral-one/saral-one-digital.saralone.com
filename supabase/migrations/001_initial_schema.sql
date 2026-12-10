-- Saral Digital CMS Schema for PostgreSQL / Supabase
-- Run this migration in your Supabase SQL Editor or Postgres instance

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
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_videos_status_order ON videos (status, display_order);

CREATE TABLE IF NOT EXISTS features (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  illustration_key TEXT NOT NULL,
  accent_theme TEXT NOT NULL DEFAULT 'blue',
  highlights JSONB NOT NULL DEFAULT '[]'::jsonb,
  is_verified_capability BOOLEAN NOT NULL DEFAULT FALSE,
  display_order INTEGER NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('published', 'draft')),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_features_status_order ON features (status, display_order);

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
  is_visible BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS seo_settings (
  page_key TEXT PRIMARY KEY,
  meta_title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS media_assets (
  id TEXT PRIMARY KEY,
  filename TEXT NOT NULL,
  url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS demo_enquiries (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  contact TEXT NOT NULL,
  business_name TEXT NOT NULL,
  business_type TEXT NOT NULL,
  locations TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
