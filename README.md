# Medize (Swasthya Setu) 2.0

> Decentralized, offline-first Indian healthcare directory, scheme finder, and district facility navigator.

🌐 **Live Production Deployment:** [https://medize.leggeth069.workers.dev](https://medize.leggeth069.workers.dev)

---

## ✨ Key Features & Modern UI/UX
- **Modern Landing Page & Hero:** Engaging above-the-fold hero featuring live stats/status pills, quick-action cards, and a `<5s` State + Facility/Scheme 1-tap picker.
- **Interactive Popups & Modals:** 
  - Interactive Document & Eligibility Checklist modal with live progress tracking.
  - Interactive AI Assistant drawer with quick-prompt chips and offline-grounded fallback.
  - Emergency helpline quick-access modal with verified direct calling links.
- **Interactive Polish:** Smooth hover/focus transitions, live filter counts, copy/share feedback toasts, English/Hindi (EN/HI) bilingual toggle, and Slate-Amber Dark/Light mode (`>=4.5:1` WCAG AA contrast).
- **Cloudflare Workers & D1 Integration:** Edge-native backend powered by Cloudflare Workers and SQLite D1 database with robust offline fallback catalogues.

---

## 🛠️ Setup & Development

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Run local Wrangler D1 development
npm run dev:api
```

## 🧪 Quality Gates & Testing

```bash
# Run full 8-stage gate (secret scan, D1 SQL validity, TypeScript check, unit tests, Vite build)
npm run gate
```

## 🚀 Deployment

```bash
# Deploy to Cloudflare Workers
npx wrangler deploy
```

---
*Built with React, Vite, TypeScript, Tailwind CSS, and Cloudflare Workers.*
