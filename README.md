# Marwadi Samaj — Matrimony Web App (Angular + Node)

A full-featured matrimony/matchmaking web application built exclusively for the **Marwadi Samaj** community — Angular 17 frontend, Node/Express backend, real accounts, gotra-aware matching, and blood group profiles.

This is the frontend. The backend API lives in `../server` — see the repo root [`DEPLOYMENT.md`](../DEPLOYMENT.md) for how the two fit together and how to deploy both (including on GoDaddy).

## Features

- **Home page** — hero search, featured profiles, how-it-works, success stories.
- **Registration** — 5-step guided wizard (basic info, community & gotra, education & career, about you, account) that creates a unique login for every user, restricted to Marwadi Samaj communities (Hindu/Jain castes: Maheshwari, Agarwal, Khandelwal, Oswal, Porwal, Rajput, and more).
- **Gotra-aware matching** — every profile records its gotra; matches automatically exclude same-gotra profiles by default (configurable per user), and viewing a same-gotra profile shows a tradition-aware warning banner.
- **Blood group** — recorded on every profile and filterable in search.
- **Login** — email/password authentication (JWT-backed), with a "Use Demo Account" shortcut.
- **Search & Filters** — filter by gender, age, height, marital status, community/caste, gotra, blood group, mother tongue, location, education, employment, income, diet, and photo availability, with sorting and pagination.
- **Profile detail** — photo gallery, tabbed details (about, family, education & career, partner preference), send interest, shortlist, and messaging.
- **Dashboard** — profile completion tracker, stats (received/sent interests, shortlist, matches), and recommended matches.
- **Edit profile** — full editable form (personal, family, education & career, photos, partner preference) with real photo upload.
- **Matches / Interests / Shortlist** — dedicated pages to manage the matchmaking pipeline (accept/decline/withdraw interests, toggle shortlist).

## Tech

- Angular 17 (standalone components, lazy-loaded routes, signals for auth state)
- Reactive Forms with multi-step validation
- Real Node/Express backend (`../server`) with JWT auth, a JSON-file database, and photo uploads — see `../server/README.md`
- Plain SCSS design system (no UI framework) for a fully custom, interactive UI

## Getting Started

Run the backend first (in a separate terminal):

```bash
cd ../server
npm install
npm start        # http://localhost:4000
```

Then the frontend, which proxies `/api` and `/uploads` to the backend automatically (see `proxy.conf.json`):

```bash
npm install
npm start        # ng serve, then open http://localhost:4200
npm run build     # production build — the backend serves this directly, see ../DEPLOYMENT.md
```

Every seeded demo account uses the password `Demo@123`. On the login page, click **"Use Demo Account"** to auto-fill a valid seeded login.

## Notes

Registering a new account/profile through the UI creates a real account on the backend (password hashed with bcrypt, session via JWT). All data — accounts, profiles, interests, shortlists, messages, uploaded photos — is persisted server-side in `../server/data/db.json` and `../server/uploads/`, not in the browser.
