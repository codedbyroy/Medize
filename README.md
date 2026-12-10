# Medize (Swasthya Setu)

**Live Production URL:** [https://medize.leggeth069.workers.dev](https://medize.leggeth069.workers.dev)

Medize (Swasthya Setu) is a high-performance, bilingual (English & Hindi) Indian health scheme and facility finder. It provides lightning-fast (<5s) matching of central and state health schemes (such as PM-JAY, CGHS, ECHS, ESIC, and state schemes) alongside empanelled hospitals, Jan Aushadhi Kendras, blood banks, and emergency helplines.

---

## Key Features
- **<5s Instant Search & Filter:** 1-tap state, facility type, and scheme selector with URL-synced filter state.
- **Bilingual Interface (EN / HI):** Fully translated UI with Devanagari support for scheme details, eligibility criteria, and coverage.
- **Tickable Document & Eligibility Checklist:** Interactive modal guiding beneficiaries through required identity and income proofs (e.g., Aadhaar, Ration Card, income certificates).
- **Slate-Amber Theme:** Modern, accessible (WCAG AA `>=4.5:1` contrast) dark and light modes optimized for mobile and desktop screens.
- **Offline Resilience:** Embedded offline catalog fallback with verified emergency helplines (108, 102, 112, 14555, 104) and safe maps directions.
- **Robust AI Assistant:** Multi-provider LLM failover (`Groq` -> `Gemini` -> `OpenRouter`) providing grounded, bilingual natural-language health scheme and facility guidance.

---

## Architecture & Tech Stack
- **Frontend:** React 18, Vite, TypeScript (mobile-first layout, compact cards with title, 3 pills, and 1 CTA).
- **Backend & Database:** Cloudflare Workers (TypeScript) backed by Cloudflare D1 (SQLite) with strict transactional reliability.
- **Hosting & Static Assets:** Cloudflare Workers static asset binding with `run_worker_first = true` SPA fallback routing.

---

## Local Development
1. **Install Dependencies:**
   ```bash
   npm install
   ```
2. **Initialize Local Database & Seed Data:**
   ```bash
   npm run db:local
   ```
3. **Run Local API Development Server:**
   ```bash
   npm run dev:api
   ```
4. **Run Vite Frontend Dev Server:**
   ```bash
   npm run dev
   ```

---

## Quality Gate & Testing
Medize enforces a strict 8-step automated quality gate covering secret-leak scans, SQL validity, schema application, seed reproducibility, offline fallback verification, TypeScript typechecking, automated unit/integration tests, and production bundle builds:
```bash
./scripts/gate.sh
```

---

## Deployment
1. **Apply Remote D1 Schema & Seed:**
   ```bash
   npx wrangler d1 execute medize --remote --file db/schema.sql --yes
   npx wrangler d1 execute medize --remote --file db/seed.sql --yes
   ```
2. **Configure Provider Secrets:**
   ```bash
   wrangler secret put GROQ_API_KEY
   wrangler secret put GEMINI_API_KEY
   wrangler secret put OPENROUTER_API_KEY
   ```
3. **Deploy to Cloudflare Workers:**
   ```bash
   npm run build
   npx wrangler deploy
   ```
