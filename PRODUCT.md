# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Indian patients and family caregivers (often on mobile in English or Hindi) looking up government health schemes (PM-JAY, CGHS, ECHS, ESIC, and state schemes), nearby empanelled hospitals, Jan Aushadhi Kendras, blood banks, emergency helplines, and required documents before visiting a facility.
- **Secondary:** Visitors evaluating Medize's personal health workspace (sample mode without sign-in; optional private sync when configured) and product quality reviewers.

## Product Purpose

Help anyone in India find which public health scheme or facility applies to them, verify what documents to bring, reach official emergency or scheme helplines safely, and organize health records — completely free and without requiring account creation.

Success means immediate first-value activation: a visitor arrives, picks a state/facility/scheme or tries a checklist/sample Visit Pack within seconds, and leaves prepared for the hospital counter or emergency call.

## Positioning

Combines a curated bilingual (EN/HI) scheme-empanelled hospital & document-checklist finder with a 166,960-record national district facility registry across 653 districts and 36 states/UTs — all grounded in published official sources, offline-resilient, and free with zero login friction.

## Operating Context

- Used on budget Android smartphones (390px/320px) over variable mobile connections as well as desktop browsers (1440px).
- Bilingual English and Hindi (Devanagari) switching without losing state or context.
- High-stakes moments (hospital admission, acute symptoms, lost paperwork) demand calm clarity, verified phone numbers only, clear helpline labels (`108` Ambulance, `112` Emergency, `104` Health advice, `14555` PM-JAY), and easy sharing (WhatsApp copy / Print checklist).

## Capabilities and Constraints

- **100% free & zero-login:** Do not invent SaaS pricing tiers, paid plans, billing flows, testimonials, or fake trial gates. Instant activation uses the live finder and interactive sample workspace.
- **Verified data only:** Never invent phone numbers, unverified `24x7` claims, addresses, or eligibility guarantees. Keep `callableNumber()` and `mapsSearchUrl()` safety guarantees intact.
- **Privacy first:** Catalogue-grounded guidance runs by default without external AI. Sending a question to an external LLM requires explicit opt-in; never expose raw vendor infrastructure jargon (`Cloudflare Access`, `Live API`, model names) as primary patient-facing copy.
- **Fail-closed private backend:** `/api/workspace/entries` and `/api/workspace/reports` continue returning HTTP 503 when auth env vars are unconfigured; the client checks `/api/workspace-status` first so normal visitors never trigger spurious 503 errors.
- **Offline resilience:** Public finder falls back cleanly to `src/data/catalog.ts`.
- **Routes preserved:** `/`, `/catalogue`, `/facilities`, `/workspace` (`/workspace/private`), `/health-guide`.

## Brand Commitments

- Name: **Medize** (`Swasthya Setu`).
- Voice: Calm, plain, honest, trustworthy, Indian public-health specific — never hypey, never developer-jargon heavy, never generic AI filler.
- Bilingual commitment: Equal care for English and Hindi (Devanagari) across headings, navigation, labels, city names, facility types, and accessibility attributes.

## Evidence on Hand

- `public/district-facilities/index.json` + 36 state JSON snapshots: **166,960 facilities · 653 districts · 36 states/UTs · 9 published government sources**.
- `db/seed.sql` & `src/data/catalog.ts`: **22 schemes · 251 curated entries** (`101` hospitals, `49` Jan Aushadhi Kendras, `47` blood banks, `54` helplines).
- No customer testimonials, press logos, pricing plans, or verified user counts exist on hand — do not fabricate any.

## Product Principles

1. **Instant value above the fold:** Put the live finder and real coverage numbers in the first viewport instead of brochure prose.
2. **Truth beats polish:** Label sample data clearly, refuse to invent phone numbers or diagnoses, and escalate acute symptoms (`108`/`112`) immediately.
3. **One calm system across every route:** Shared shell header, unified tokens, client-side routing, and instant EN/HI toggle with zero lost state.
4. **Built for Indian mobile reality:** Budget-screen readability, WhatsApp/print handoff, Devanagari typography with proper spacing, and minimal cognitive load.

## Accessibility & Inclusion

- WCAG AA contrast minimum: ≥4.5:1 for text, ≥3:1 for focus/hover borders and non-text UI boundaries in both Light and Dark themes.
- Full keyboard accessibility (focus trap + Escape + restore focus in modals, `aria-current="page"`, semantic `<h1>` on every route, proper Devanagari `lang` and `aria-label` localization).
