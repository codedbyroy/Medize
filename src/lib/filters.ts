/**
 * Filter state shared by the URL, the API queries and the offline catalogue.
 * Pure functions only, so they are unit-tested in tests/ui.test.mjs.
 */
import type { Facility, FacilityType, Language, Scheme } from '../../shared/types';

export type Lang = Language;

export interface Filters {
  /** State/UT code (`KA`) or '' for All India. */
  state: string;
  /** Facility type or ''. */
  type: string;
  /** Central scheme code, `STATE` (state-level schemes), or ''. */
  scheme: string;
  q: string;
  lang: Lang;
}

/** Scheme-filter pill that selects state-level schemes (`scheme.level === 'state'`). */
export const STATE_SCHEME_FILTER = 'STATE';
export const CENTRAL_SCHEME_FILTERS = ['PMJAY', 'CGHS', 'ECHS', 'ESIC'] as const;
export const FACILITY_TYPES: FacilityType[] = ['hospital', 'jan_aushadhi', 'blood_bank', 'helpline'];

const FILTER_KEYS = ['state', 'type', 'scheme', 'q', 'lang'] as const;
const STATE_PATTERN = /^[A-Z]{2}$/;
const SCHEME_PATTERN = /^[A-Z][A-Z0-9_]{1,30}$/;

/** Reads filters from a query string. Invalid codes are dropped, not passed to the API. */
export function parseFilters(search: string): Filters {
  const params = new URLSearchParams(search);
  const state = params.get('state') ?? '';
  const type = params.get('type') ?? '';
  const scheme = params.get('scheme') ?? '';
  let savedHindi = false;
  try { savedHindi = localStorage.getItem('medize-language') === 'hi'; } catch { /* Storage is optional. */ }
  return {
    state: STATE_PATTERN.test(state) ? state : '',
    type: (FACILITY_TYPES as string[]).includes(type) ? type : '',
    scheme: SCHEME_PATTERN.test(scheme) ? scheme : '',
    q: (params.get('q') ?? '').slice(0, 200),
    lang: params.get('lang') === 'hi' || (!params.has('lang') && savedHindi) ? 'hi' : 'en',
  };
}

/** Writes non-empty filters back to a query string (stable key order). */
export function serializeFilters(filters: Filters): string {
  const params = new URLSearchParams();
  for (const key of FILTER_KEYS) {
    const value = filters[key];
    if (value) params.set(key, value);
  }
  return params.toString();
}

/** The scheme code to send as assist context; `STATE` and '' are not codes. */
export function schemeCodeOf(filters: Filters): string | undefined {
  return filters.scheme && filters.scheme !== STATE_SCHEME_FILTER ? filters.scheme : undefined;
}

/**
 * The scope to send with /api/assist: `'state'` when the visitor filtered for
 * state-level schemes, so the Worker answers about their own state scheme.
 */
export function schemeScopeOf(filters: Filters): 'state' | undefined {
  return filters.scheme === STATE_SCHEME_FILTER ? 'state' : undefined;
}

/** Query-string parameters for GET /api/facilities. `STATE` maps to `level=state`. */
export function facilityApiParams(filters: Filters, limit: number, offset: number) {
  const isStateFilter = filters.scheme === STATE_SCHEME_FILTER;
  return {
    state: filters.state || undefined,
    type: filters.type || undefined,
    scheme: schemeCodeOf(filters),
    level: isStateFilter ? 'state' : undefined,
    q: filters.q.trim() || undefined,
    limit,
    offset,
  };
}

/** Case-insensitive containment over several text fields; an empty needle matches all. */
export function matchesText(haystack: Array<string | null | undefined>, needle: string): boolean {
  const term = needle.trim().toLowerCase();
  if (!term) return true;
  return haystack.some((value) => (value ?? '').toLowerCase().includes(term));
}

/** Scheme codes whose level is `state` (used by the offline facility filter). */
export function stateSchemeCodes(schemes: readonly Scheme[]): Set<string> {
  return new Set(schemes.filter((scheme) => scheme.level === 'state').map((scheme) => scheme.code));
}

/** Whether a scheme card is shown for the active filters. */
export function schemeMatches(scheme: Scheme, filters: Filters): boolean {
  if (filters.scheme === STATE_SCHEME_FILTER && scheme.level !== 'state') return false;
  if (filters.scheme && filters.scheme !== STATE_SCHEME_FILTER && scheme.code !== filters.scheme) return false;
  // Central schemes apply everywhere; state schemes only in their own state.
  if (filters.state && scheme.stateCode && scheme.stateCode !== filters.state) return false;
  return matchesText([scheme.nameEn, scheme.nameHi, scheme.code], filters.q);
}

/** Whether a facility matches the active filters (mirrors GET /api/facilities). */
export function facilityMatches(facility: Facility, filters: Filters, stateCodes: ReadonlySet<string>): boolean {
  if (filters.state && facility.stateCode !== filters.state) return false;
  if (filters.type && facility.facilityType !== filters.type) return false;
  if (filters.scheme === STATE_SCHEME_FILTER) {
    if (!facility.schemeCodes.some((code) => stateCodes.has(code))) return false;
  } else if (filters.scheme && !facility.schemeCodes.includes(filters.scheme as Scheme['code'])) {
    return false;
  }
  return matchesText(
    [facility.nameEn, facility.nameHi, facility.city, facility.district, facility.addressEn, facility.addressHi],
    filters.q,
  );
}

/** Whether any filter other than the language is active. */
export function hasActiveFilters(filters: Filters): boolean {
  return Boolean(filters.state || filters.type || filters.scheme || filters.q.trim());
}
