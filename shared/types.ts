/* Medize / Swasthya Setu — shared type contracts.
 *
 * Single source of truth for the Cloudflare Worker (D1 API), the React+Vite
 * frontend, the seed scraper and the AI-assist layer. Keep this file free of
 * runtime imports so it can be shared between the Worker and browser bundles.
 */

// ---------------------------------------------------------------------------
// Enumerations & primitive aliases
// ---------------------------------------------------------------------------

/** Health scheme programme codes. Central schemes are fixed; state codes are `<SCHEME>_<STATE>`. */
export type CentralSchemeCode = 'PMJAY' | 'CGHS' | 'ECHS' | 'ESIC';

/** State scheme codes as stored in `schemes.code` (unique, uppercase, snake_case). */
export type StateSchemeCode =
  | 'ARK_KA'
  | 'AAROGYASRI_AP'
  | 'AAROGYASRI_TS'
  | 'CMCHIS_TN'
  | 'KASP_KL'
  | 'MJPJAY_MH'
  | 'CHIRANJEEVI_RJ'
  | 'SWASTHYA_SATHI_WB'
  | 'BSKY_OD'
  | 'UJJWALA_UP'
  | 'ATAL_AMRIT_AS'
  | 'DDSSY_GA'
  | 'FARISHTE_DL'
  | 'SEHAT_JK'
  | 'HIMCARE_HP'
  | 'MMJAY_GJ'
  | 'SARBAT_PB'
  | 'CHIRAYU_HR';

export type SchemeCode = CentralSchemeCode | StateSchemeCode;

export type SchemeLevel = 'central' | 'state';

export type FacilityType = 'hospital' | 'jan_aushadhi' | 'blood_bank' | 'helpline';

export type Language = 'en' | 'hi';

/** ISO-3166-2:IN style state/UT codes used throughout Medize (plus `IN` for national rows). */
export type StateCode =
  | 'AP' | 'AR' | 'AS' | 'BR' | 'CG' | 'DL' | 'GA' | 'GJ' | 'HP' | 'HR'
  | 'JK' | 'JH' | 'KA' | 'KL' | 'LA' | 'MP' | 'MH' | 'OD' | 'PB' | 'PY'
  | 'RJ' | 'TN' | 'TS' | 'UP' | 'WB'
  | 'IN'; // national (all-India) rows

// ---------------------------------------------------------------------------
// Public-source catalog (provenance for scraped/normalized data)
// ---------------------------------------------------------------------------

export type SourceCategory = 'scheme' | 'facility' | 'helpline' | 'government';

export interface PublicSource {
  id: string;
  label: string;
  url: string;
  category: SourceCategory;
  /** Optional note about how/when the catalog entry was captured. */
  note?: string;
}

// ---------------------------------------------------------------------------
// Checklist items (document / eligibility checklists)
// ---------------------------------------------------------------------------

export interface ChecklistItem {
  /** Stable machine id, e.g. `aadhaar`, `ration_card`, `pmjay_family_id`. */
  id: string;
  /** Human label in English. */
  en: string;
  /** Human label in Hindi (Devanagari). */
  hi: string;
  /** Whether the document is mandatory for cashless admission / enrolment. */
  required: boolean;
  /** Optional English clarification. */
  noteEn?: string;
  /** Optional Hindi clarification. */
  noteHi?: string;
}

export type ChecklistKind = 'documents' | 'eligibility';

export interface Checklist {
  kind: ChecklistKind;
  schemeCode: SchemeCode;
  items: ChecklistItem[];
}

// ---------------------------------------------------------------------------
// Schemes
// ---------------------------------------------------------------------------

export interface Scheme {
  id: string;
  code: SchemeCode;
  nameEn: string;
  nameHi: string;
  level: SchemeLevel;
  /** `null` for central schemes; state code for state schemes. */
  stateCode: StateCode | null;
  descriptionEn: string;
  descriptionHi: string;
  eligibilityEn: string;
  eligibilityHi: string;
  coverageEn: string;
  coverageHi: string;
  /** Documents to carry — serialized `ChecklistItem[]`. */
  documents: ChecklistItem[];
  helpline: string | null;
  officialUrl: string | null;
  sourceUrl: string | null;
}

// ---------------------------------------------------------------------------
// Facilities
// ---------------------------------------------------------------------------

export interface Facility {
  id: string;
  nameEn: string;
  nameHi: string;
  facilityType: FacilityType;
  stateCode: StateCode;
  stateNameEn: string;
  stateNameHi: string;
  district: string | null;
  city: string | null;
  addressEn: string;
  addressHi: string;
  phone: string | null;
  /** Primary emergency/helpline associated with this facility (e.g. `108`). */
  helpline: string | null;
  latitude: number | null;
  longitude: number | null;
  /** Scheme codes under which the facility is usable — serialized `SchemeCode[]`. */
  schemeCodes: SchemeCode[];
  /** Admission documents — serialized `ChecklistItem[]`. */
  documents: ChecklistItem[];
  is24x7: boolean;
  cashless: boolean;
  officialUrl: string | null;
  sourceUrl: string | null;
}

// ---------------------------------------------------------------------------
// Filters (API + UI contracts)
// ---------------------------------------------------------------------------

export interface FacilityFilters {
  stateCode?: StateCode;
  district?: string;
  facilityType?: FacilityType;
  schemeCode?: SchemeCode;
  cashless?: boolean;
  is24x7?: boolean;
  /** Free-text query over EN/HI names, city, district. */
  search?: string;
  /** Optional geo-radius search (Kilometres) around lat/lng. */
  near?: { latitude: number; longitude: number; radiusKm: number };
  limit?: number;
  offset?: number;
}

export interface SchemeFilters {
  level?: SchemeLevel;
  stateCode?: StateCode;
  schemeCode?: SchemeCode;
  search?: string;
  limit?: number;
  offset?: number;
}

export type SortOption = 'name' | 'distance' | 'updated';

export interface Paged<T> {
  items: T[];
  total: number;
  limit: number;
  offset: number;
}

// ---------------------------------------------------------------------------
// AI assist contracts
//
// API keys (GROQ_API_KEY, GEMINI_API_KEY, OPENROUTER_API_KEY) are read from
// Worker secrets / environment at runtime only — never from code or config.
// ---------------------------------------------------------------------------

export type AiProvider = 'groq' | 'gemini' | 'openrouter';

/**
 * POST /api/assist request body. `query` is required; the context fields are
 * optional and empty strings are treated as "no filter" by the Worker.
 */
export interface AssistRequest {
  query: string;
  /** State/UT code, e.g. `KA`. */
  state?: StateCode;
  /** Facility type filter (`empanelled_hospital` is accepted as an alias of `hospital`). */
  type?: FacilityType | 'empanelled_hospital';
  /** Scheme code, e.g. `PMJAY` or `ARK_KA`. */
  schemeCode?: SchemeCode;
  /**
   * Set when the visitor selected the "State Schemes" filter. The Worker then
   * answers about the active state's own scheme(s) instead of a central scheme.
   */
  schemeScope?: 'state';
  lang?: Language;
  /** Set false to answer from the catalogue without contacting a model provider. */
  allowExternal?: boolean;
}

/**
 * POST /api/assist response. Both languages are always returned; the UI shows
 * the one matching the visitor's language. `providerUsed` is null when the
 * deterministic, catalog-grounded fallback answered (`fallbackUsed` = true).
 */
export interface AssistResponse {
  answerEn: string;
  answerHi: string;
  providerUsed: AiProvider | null;
  fallbackUsed: boolean;
  matchedSchemes: SchemeCode[];
  matchedFacilities: string[];
}

export interface EligibilityQuery {
  stateCode: StateCode;
  language?: Language;
  answers: Record<string, string | boolean>;
}

export interface EligibilityMatch {
  schemeCode: SchemeCode;
  schemeName: string;
  eligible: boolean;
  missingDocuments: ChecklistItem[];
  reasonEn: string;
  reasonHi: string;
}

export interface EligibilityResult {
  matches: EligibilityMatch[];
  checkedAt: string;
}

// ---------------------------------------------------------------------------
// API envelopes
// ---------------------------------------------------------------------------

/** GET /api/health — D1 reachability, row counts and provider-key presence (booleans only). */
export interface HealthResponse {
  ok: boolean;
  status: 'ok' | 'degraded';
  service: string;
  version: string;
  db: 'ready' | 'unavailable';
  counts: { schemes: number; facilities: number; states: number };
  providers: Record<AiProvider, boolean>;
}

/** GET /api/states item. */
export interface StateSummary {
  code: StateCode;
  nameEn: string;
  nameHi: string;
  facilityCount: number;
  schemeCount: number;
}

/** Envelope for list endpoints that are not paginated. */
export interface ListResponse<T> {
  items: T[];
}

export interface ApiError {
  error: string;
  code: string;
}

// ---------------------------------------------------------------------------
// D1 row shapes (snake_case ↔ camelCase mapping happens in the Worker)
// ---------------------------------------------------------------------------

export interface SchemeRow {
  id: string;
  code: string;
  name_en: string;
  name_hi: string;
  level: SchemeLevel;
  state_code: string | null;
  description_en: string;
  description_hi: string;
  eligibility_en: string;
  eligibility_hi: string;
  coverage_en: string;
  coverage_hi: string;
  documents_json: string;
  helpline: string | null;
  official_url: string | null;
  source_url: string | null;
}

export interface FacilityRow {
  id: string;
  name_en: string;
  name_hi: string;
  facility_type: FacilityType;
  state_code: string;
  state_name_en: string;
  state_name_hi: string;
  district: string | null;
  city: string | null;
  address_en: string;
  address_hi: string;
  phone: string | null;
  helpline: string | null;
  latitude: number | null;
  longitude: number | null;
  scheme_codes_json: string;
  documents_json: string;
  is_24x7: 0 | 1;
  cashless: 0 | 1;
  official_url: string | null;
  source_url: string | null;
}
