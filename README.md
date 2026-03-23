## 📘 README for `sabertests` (Saber Web Client)

### 🔥 Project Overview

`sabertests` is a Vue 3 + Tauri client app for managing medical client reports, samples, and admin workflows.  
It supports:

- authentication + 2FA (OTP)
- multi-role flows: admin, agent, client
- client/examination/report creation and review
- interactive charts and dashboards (Chart.js)
- localization (i18n) with Arabic + English
- offline persistence via Vuex persisted state

---

## 🚀 Tech Stack

- Vue 3
- Vuex + vuex-persistedstate
- Vue Router
- Vuetify-style components (custom UI)
- axios for REST API calls
- apexcharts for charts
- Tauri for desktop app packaging
- i18n via `vue-i18n`

---

## 📁 Key Folder Structure

- src
  - `views/*` (pages for login, home, reports, admin workflows)
  - `components/*` (charts, modals, sidebar, tables)
  - `services/AuthService.js`
  - `store/index.js`
  - `router/index.js`
  - `i18n.js`

- src-tauri
  - Tauri desktop configuration and Rust entrypoint

---

## ⚙️ Setup & Run

1. Install dependencies:
   - `npm install`

2. Run development server frontend:
   - `npm run serve`

3. Build for production:
   - `npm run build`

4. Run Tauri:
   - `npm run tauri`  
   - (Tauri must be installed and configured, plus Rust toolchain with required targets)

---

## 🧩 Available NPM Scripts

- `npm run serve` — Vue dev server
- `npm run build` — Vue production build
- `npm run lint` — ESLint check
- `npm run i18n:report` — i18n string report
- `npm run tauri` — run desktop package flow

---

## 🗂️ Internationalization

- Source locale files: en.json, ar.json
- i18n loader configured via i18n.js
- UI is language switchable via app state

---

## 🛡️ Auth flow

- `LoginOTPView.vue` for OTP authentication
- `AuthService.js`: login/logout/token operations
- role-based routes in `router/index.js`

---

## 🧪 Notes for Contributors

- Follow ESLint rules in package.json config.
- Keep components modular and small.
- Use existing chart and modal components as template patterns.

---

## ✅ Quick Customization

- Add a new view:
  - `src/views/<area>/<NewView>.vue`
  - update router in index.js
  - add state/actions in index.js as needed

- Add route guards:
  - by role in `router/index.js` `beforeEach` hook

---

## 💡 Possible Improvements

- add unit tests (`jest`/`vitest`)
- add e2e tests (`cypress`)
- add offline sync through Tauri filesystem
- extend RBAC and audit logs in admin


---

## 🛠️ Contact & support

- Project path: saber_web_client
- Use standard Vue + Tauri debugging (`DevTools`, `cargo tauri dev`) for desktop runtime issues.