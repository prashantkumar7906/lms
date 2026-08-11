# NEXORA LMS — Next-Generation Learning & Institutional Telemetry

> **A functional, enterprise-grade LMS product engineered for active mastery, cohort swiftness, and deep educational analytics.**
> **Growly × Agritech Telemetry × Modern SaaS**

---

## 🌟 Key Product Capabilities

### 1. Dual-Theme Design System 2.0
* **Dark Mode**: High-contrast `#050912` canvas, `#0B111C` card surfaces, and `#39A841` emerald accents.
* **Light Mode**: Deliberately designed `#F5F7F4` canvas, `#FFFFFF` crisp cards, and `#2F8F38` semantic green.
* **Persistent Global Switcher**: Seamless Sun/Moon toggle in topbar synced with `localStorage` and system preferences.
* **Adaptive Visualizations**: Recharts data series, grid lines, and tooltips automatically adapt styling to the selected theme.

### 2. Real Backend Architecture (Cloudflare Worker API)
* **Server-Side REST Endpoints**: Replacing client-only mock data with a dedicated API router (`worker/index.ts`).
* **Authentication & RBAC**: Session-based token verification and server-side role authorization (`STUDENT`, `ADMIN`, `FACULTY`, `SUPER_ADMIN`).
* **Storage Abstraction**: Cloudflare R2 object storage layer for student project submissions and course documents.

### 3. Normalized Relational Database (Cloudflare D1 / SQLite)
* 15 normalized tables with relational foreign keys, cascade rules, and query indexes:
  - `users`, `courses`, `course_enrollments`, `course_modules`, `lessons`
  - `lesson_progress` (powering real dynamic calculations)
  - `assignments`, `assignment_submissions`
  - `assessments`, `assessment_questions`, `assessment_options`, `assessment_attempts`
  - `notifications`, `audit_logs`, `resources`

### 4. Dynamic Progress & Swiftness Engine
* **Dynamic Progress Math**: Computes actual completion percentage (`completed lessons / total lessons * 100`), study hours, and learning streaks.
* **Swiftness Scoring**: Quiz attempts calculate real-time speed bonuses and assign performance badges (⚡ *Lightning*, 🚀 *Blazing*, ⏱️ *Fast*, 🎯 *Steady*).

---

## 🚀 Quickstart

### Running Locally
```bash
# 1. Install dependencies
npm install

# 2. Start local dev server (Runs both React frontend and Worker API)
npm run dev
```
Open [http://127.0.0.1:5173/](http://127.0.0.1:5173/) in your browser.

### 🔑 Demo Accounts (1-Click on Login Page)
* **Student**: `student@eduflow.com` / `password`
* **Admin**: `admin@eduflow.com` / `password`

---

## 📚 Technical Documentation Suite

* [ARCHITECTURE.md](file:///c:/projects/lms/ARCHITECTURE.md) — System architecture, client/server separation, and component structure.
* [DATABASE.md](file:///c:/projects/lms/DATABASE.md) — D1 relational schema, ER diagram, and table data dictionary.
* [API.md](file:///c:/projects/lms/API.md) — OpenAPI/REST endpoint contracts and JSON payload samples.
* [DEPLOYMENT.md](file:///c:/projects/lms/DEPLOYMENT.md) — Cloudflare Workers, D1 database provisioning, and production deployment guide.
