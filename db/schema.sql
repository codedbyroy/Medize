-- Medize / Swasthya Setu — Cloudflare D1 (SQLite) schema
-- Apply: npx wrangler d1 execute medize --local --file db/schema.sql
-- Idempotent: safe to re-run (CREATE ... IF NOT EXISTS).

PRAGMA foreign_keys = ON;

-- ---------------------------------------------------------------------------
-- schemes: PM-JAY, CGHS, ECHS, ESIC and state health schemes.
-- Bilingual (EN/HI) metadata + document/eligibility checklist as JSON array.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS schemes (
  id              TEXT PRIMARY KEY,
  code            TEXT NOT NULL UNIQUE,
  name_en         TEXT NOT NULL,
  name_hi         TEXT NOT NULL,
  level           TEXT NOT NULL CHECK (level IN ('central', 'state')),
  state_code      TEXT,                       -- NULL for central schemes
  description_en  TEXT NOT NULL,
  description_hi  TEXT NOT NULL,
  eligibility_en  TEXT NOT NULL,
  eligibility_hi  TEXT NOT NULL,
  coverage_en     TEXT NOT NULL,
  coverage_hi     TEXT NOT NULL,
  documents_json  TEXT NOT NULL DEFAULT '[]'
                  CHECK (json_valid(documents_json)),   -- ChecklistItem[]
  helpline        TEXT,
  official_url    TEXT,
  source_url      TEXT,
  updated_at      TEXT NOT NULL DEFAULT (datetime('now')),
  CHECK (
    (level = 'central' AND state_code IS NULL) OR
    (level = 'state'   AND state_code IS NOT NULL)
  )
);

CREATE INDEX IF NOT EXISTS idx_schemes_level       ON schemes(level);
CREATE INDEX IF NOT EXISTS idx_schemes_state       ON schemes(state_code);
CREATE INDEX IF NOT EXISTS idx_schemes_level_state ON schemes(level, state_code);

-- ---------------------------------------------------------------------------
-- facilities: empanelled hospitals, Jan Aushadhi Kendras, blood banks,
-- emergency helplines. Bilingual (EN/HI) names & addresses.
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS facilities (
  id                 TEXT PRIMARY KEY,
  name_en            TEXT NOT NULL,
  name_hi            TEXT NOT NULL,
  facility_type      TEXT NOT NULL
                     CHECK (facility_type IN ('hospital', 'jan_aushadhi', 'blood_bank', 'helpline')),
  state_code         TEXT NOT NULL,          -- 'IN' for all-India rows
  state_name_en      TEXT NOT NULL,
  state_name_hi      TEXT NOT NULL,
  district           TEXT,
  city               TEXT,
  address_en         TEXT NOT NULL,
  address_hi         TEXT NOT NULL,
  phone              TEXT,
  helpline           TEXT,                   -- primary emergency number (e.g. '108')
  latitude           REAL,
  longitude          REAL,
  scheme_codes_json  TEXT NOT NULL DEFAULT '[]'
                     CHECK (json_valid(scheme_codes_json)),   -- SchemeCode[]
  documents_json     TEXT NOT NULL DEFAULT '[]'
                     CHECK (json_valid(documents_json)),      -- ChecklistItem[]
  is_24x7            INTEGER NOT NULL DEFAULT 0 CHECK (is_24x7 IN (0, 1)),
  cashless           INTEGER NOT NULL DEFAULT 0 CHECK (cashless IN (0, 1)),
  official_url       TEXT,
  source_url         TEXT,
  updated_at         TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_facilities_state        ON facilities(state_code);
CREATE INDEX IF NOT EXISTS idx_facilities_type         ON facilities(facility_type);
CREATE INDEX IF NOT EXISTS idx_facilities_district     ON facilities(state_code, district);
CREATE INDEX IF NOT EXISTS idx_facilities_state_type   ON facilities(state_code, facility_type);
CREATE INDEX IF NOT EXISTS idx_facilities_cashless     ON facilities(cashless) WHERE cashless = 1;
CREATE INDEX IF NOT EXISTS idx_facilities_24x7         ON facilities(is_24x7) WHERE is_24x7 = 1;
CREATE INDEX IF NOT EXISTS idx_facilities_search       ON facilities(state_code, facility_type, name_en);
