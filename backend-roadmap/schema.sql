-- ============================================================
-- NHANWEB STUDIO — Giai đoạn 2: MySQL Schema nhận đơn hàng
-- Chạy file này trong phpMyAdmin / MySQL khi nâng cấp lên PHP
-- ============================================================

CREATE DATABASE IF NOT EXISTS nhanweb_studio
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nhanweb_studio;

CREATE TABLE IF NOT EXISTS orders (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  order_code   VARCHAR(20)  NOT NULL UNIQUE,
  full_name    VARCHAR(120) NOT NULL,
  phone        VARCHAR(20)  NOT NULL,
  email        VARCHAR(160) NULL,
  website_type VARCHAR(100) NOT NULL,
  budget       VARCHAR(60)  NOT NULL,
  requirements TEXT         NOT NULL,
  status       ENUM('moi', 'da_tu_van', 'da_bao_gia', 'chot_don', 'huy')
               NOT NULL DEFAULT 'moi',
  admin_note   TEXT         NULL,
  created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_status (status),
  INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
