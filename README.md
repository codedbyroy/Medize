# Medize 2.0 · Swasthya Setu

Medize helps people find public health schemes and facilities in India, prepare their documents and keep track of personal care. The interface is available in English and Hindi. The [public deployment](https://medize.leggeth069.workers.dev) provides the previously released app.

## Routes

- `/` introduces the catalogue, health workspace, assistant and emergency links.
- `/catalogue` offers filters, scheme and facility details, interactive checklists and bilingual catalogue guidance. Existing root links with catalogue filters still open the finder.
- `/workspace` offers a sample workspace with fictional measurements, medication records, appointment records and a journal. Sample edits last for the current page visit.
- `/workspace/private` is the sign-in entry for a configured private workspace.
- `/health-guide` provides source-linked symptom information and helps prepare notes for a conversation with a clinician. It does not assess symptoms or urgency.

The frontend is React, TypeScript and Vite. Route components load on demand. A Cloudflare Worker serves static assets and the API, with D1 for the public catalogue and authenticated records. Private reports use authenticated D1 storage with a 512 KB file limit and a 20-report cap per account. PDFs are downloaded as attachments; authenticated previews are available for JPEG and PNG. The catalogue can fall back to a generated local bundle. Theme, language and public checklist ticks use browser preferences. Workspace records and helper conversations are never written to browser storage.

## Local development

```sh
npm ci
MEDIZE_D1_STATE=.wrangler/state npm run db:local
npx wrangler d1 migrations apply medize --local
npm run build
npm run dev:api
```

In another terminal, run `npm run dev` and open the Vite URL. For the bundle preview, run `npm run preview`. Local routes work without AI or identity credentials. Use the in-memory workspace to demonstrate record entry without real health data.

Run `./scripts/gate.sh` for SQL and seed validation, Wrangler's local D1 integration, source and secret checks, both TypeScript projects, automated tests and the production build. The workspace tests use signed synthetic Access identities and a real test SQLite database. They check owner isolation, write origins and rejection of invalid credentials.

## Cloudflare setup

1. Use the existing D1 bindings and static assets configuration in `wrangler.toml`. Review or back up the destination D1 database before applying a migration. For a new database, apply `db/schema.sql` and `db/seed.sql`. Apply the additive private-workspace and report migrations with `npx wrangler d1 migrations apply medize --remote`.
2. For private access, use a Cloudflare Access application with an identity provider and explicit allow policies. Protect both `/workspace/private` and `/api/workspace/*` under the **same** application and audience. Configure `ACCESS_TEAM_URL` as the team's `https://….cloudflareaccess.com` origin and `ACCESS_AUDIENCE` as its application audience, as shown in `.env.example`. The Worker checks the assertion signature, issuer, audience, expiry and subject before authorizing any data request. There is no app-managed password or registration database. [Cloudflare JWT validation](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/)
3. Optionally configure `GROQ_API_KEY`, `GEMINI_API_KEY` and `OPENROUTER_API_KEY` through Worker secrets. The helper uses catalogue answers unless the browser user explicitly selects third-party processing. Direct API clients can set `allowExternal: false` to prevent any model call. The helper is for public scheme and facility information.
4. Build with `npm run build`. Validate security policy, sign-in, sign-out, private data isolation and cache behavior on an approved staging deployment. After approval, use `npx wrangler deploy` with the intended account and environment.

For a public pilot, configure the optional Worker rate-limit bindings `ASSIST_LIMIT` and `WORKSPACE_LIMIT` with account-unique namespace IDs, or apply equivalent perimeter limits. If supplied, the Worker returns HTTP 429 when the binding denies a request. The checked-in deployment config leaves account-specific bindings unset. [Cloudflare rate limits](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/)

The workspace records medications and appointments entered by the user and can export a calendar reminder with a generic title. The installable public app can reuse its public shell and assets after an online visit. The service worker bypasses all API and private workspace requests. Providers confirm bookings and prescriptions separately. Before using real health data, verify retention and backup deletion behavior, production Access policy and rate limits, operational logging, incident response, and the applicable privacy requirements. Avoid entering real patient data in environments used for development or demonstrations.

## District health facility directory

Open `/facilities` or choose **Browse health facilities by district** in the scheme catalogue. The directory loads a state snapshot on demand and lets users filter by district, facility type and name. Its rows are separate from scheme empanelment records. District names reflect the source period except for documented name aliases and additions.

Sources:

- [MoHFW's NIN facility directory](https://data.gov.in/catalog/hospital-directory-national-health-portal), using the [2025 Parquet snapshot](https://github.com/ramSeraph/indian_facilities/releases/download/health/Datagov_NIN_Health_Facilties_2025.parquet). The snapshot lacks an operator field and can contain outdated classifications or boundaries.
- [Kerala's eHealth live-institution list](https://dashboard.ehealth.kerala.gov.in/index.php/Init), retrieved 2026-12-11. This covers facilities enrolled in eHealth. It does not establish ownership for all enrolled facilities.
- [NIC HealthGIS extract](https://github.com/yashveeeeeeer/india-geodata/releases/download/healthcare%2Ffacilities/INDIA_HEALTH_FACILITIES_NIC.geojson) for Andaman and Nicobar Islands and Lakshadweep. The underlying snapshot date is unspecified.
- [Vijayanagara's district hospital and health-centre list](https://vijayanagara.nic.in/en/public-utility-category/hospitals/) and individual Ladakh government sources. Ladakh district assignments follow the [2026 reorganisation](https://ladakh.gov.in/l-g-vinai-kumar-saxena-formally-inaugurates-five-new-districts-in-ladakh/).

The snapshots are published as public static files under `public/district-facilities/`. To refresh them, download the sources and run `python scripts/import_district_facilities.py source.parquet kerala.html nic.geojson --kerala-retrieved YYYY-MM-DD` with DuckDB installed in a Python environment. Review changed counts and district assignments before shipping. Downloaded-input hashes are recorded in the generated index. The files include published facility names and location labels, with no individual phone numbers, emails, live hours, or inferred scheme, operator or emergency-service claims.
