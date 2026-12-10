-- Saral Digital CMS Schema for Hostinger MySQL 8+ / MariaDB
-- Run this migration via Hostinger phpMyAdmin or mysql CLI:
-- mysql -h "$DB_HOST" -P "${DB_PORT:-3306}" -u "$DB_USER" -p"$DB_PASSWORD" "$DB_NAME" < mysql/migrations/001_initial_schema.sql

CREATE TABLE IF NOT EXISTS admin_users (
  id VARCHAR(64) PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(32) NOT NULL DEFAULT 'admin',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_sessions (
  id VARCHAR(64) PRIMARY KEY,
  admin_email VARCHAR(255) NOT NULL,
  expires_at DATETIME NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_admin_sessions_email (admin_email),
  INDEX idx_admin_sessions_expires (expires_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_videos_status_order (status, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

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
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_features_status_order (status, display_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS site_sections (
  `key` VARCHAR(64) PRIMARY KEY,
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS seo_settings (
  page_key VARCHAR(64) PRIMARY KEY,
  meta_title VARCHAR(180) NOT NULL,
  meta_description TEXT NOT NULL,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS media_assets (
  id VARCHAR(64) PRIMARY KEY,
  filename VARCHAR(255) NOT NULL,
  url VARCHAR(512) NOT NULL,
  mime_type VARCHAR(100) NOT NULL,
  size_bytes INT NOT NULL,
  alt_text VARCHAR(255) NOT NULL DEFAULT '',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS demo_enquiries (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  contact VARCHAR(180) NOT NULL,
  business_name VARCHAR(180) NOT NULL,
  business_type VARCHAR(100) NOT NULL,
  locations VARCHAR(64) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
