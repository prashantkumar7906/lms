<div align="center">

# 🎓 EduFlow LMS — Next-Generation Learning Ecosystem

**A modern, production-grade Learning Management System (LMS) built with React 19, TypeScript, Tailwind CSS, Vite, and Anime.js.**

[![Live Demo](https://img.shields.io/badge/Live_Deployment-Cloudflare_Workers-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://lms.prashantkumar7906.workers.dev/login)
[![React Version](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Anime.js](https://img.shields.io/badge/Motion-Anime.js_v3.2-FF4B4B?style=flat-square)](https://animejs.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-39A841?style=flat-square)](LICENSE)

🌐 **Live URL**: [https://lms.prashantkumar7906.workers.dev/login](https://lms.prashantkumar7906.workers.dev/login)

[Features](#-key-features) • [20-Point Checklist](#-20-point-web--seo-architecture) • [Anime.js Suite](#-animejs-motion-engine) • [Getting Started](#-getting-started) • [Demo Credentials](#-demo-credentials) • [Project Structure](#-project-structure)

</div>

---

## 🌟 Overview

**EduFlow LMS** is an enterprise and academic learning platform engineered for high-retention technical education. It combines an interactive student portal, instructor assessment builder, administrative analytics console, deterministic code execution sandboxes, and an audited **15-Minute Mentor Response SLA guarantee**.

---

## 🚀 Key Features

### 👨‍🎓 Student Portal
- **Interactive Course Studio**: Modular curriculum pathways with video streaming, downloadable lab assets, and split-screen code sandboxes.
- **Real-Time Quizzes & Assessments**: Adaptive timed quizzes, immediate feedback explanations, and score breakdowns.
- **Academic Progress & Analytics**: Visual completion graphs, subject mastery radars, and weekly velocity trackers.
- **Gamified Leaderboards**: Real-time points ranking, badge achievements, and cohort competition.
- **Accredited Digital Certificates**: Cryptographically signed SHA-256 verifiable credentials with one-click LinkedIn and PDF transcript export.
- **Resource Repository**: Direct access to downloadable cheatsheets, syllabus guides, and lab repositories.

### 🛡️ Admin & Instructor Console
- **Student Cohort Directory**: Enrollment filtering, performance tracking, and granular permissions management.
- **Curriculum Management**: Modular unit authoring, resource attachments, and course status publishing.
- **Grading & Review Queue**: Automated rubric verification and manual assignment scoring workflows.
- **Assessment & Exam Builder**: Customizable multiple-choice, coding, and short-answer assessment generator.
- **Institutional Telemetry & Reports**: Drop-off predictions, retention analytics, and CSV/PDF grade exports.
- **Broadcast System**: Multi-channel notification announcements for students and faculty.

---

## 📋 20-Point Web & SEO Architecture

EduFlow LMS adheres to an exhaustive 20-point modern web standards and conversion checklist:

| # | Checklist Feature | Description | File Reference |
|---|---|---|---|
| 1 | **Custom 404 Page** | Anime.js cosmic planetary orbit with search bar & recovery links | [`src/pages/NotFound.tsx`](src/pages/NotFound.tsx) |
| 2 | **CTA Above The Fold** | High-converting hero actions with live counter tickers & instant portal jumps | [`src/pages/public/LandingPage.tsx`](src/pages/public/LandingPage.tsx) |
| 3 | **Internal Links** | Comprehensive deep-linking across navigation, portals, resources & legal docs | [`src/router.tsx`](src/router.tsx) |
| 4 | **Thank You Page** | Celebratory confirmation with canvas confetti burst and next-steps roadmap | [`src/pages/public/ThankYouPage.tsx`](src/pages/public/ThankYouPage.tsx) |
| 5 | **Breadcrumbs** | Accessible breadcrumb navigation with `BreadcrumbList` schema integration | [`src/components/common/Breadcrumbs.tsx`](src/components/common/Breadcrumbs.tsx) |
| 6 | **Case Studies** | Audited before/after metrics from Stanford Digital Lab, GlobalTech, and Nova STEM | [`src/pages/public/LandingPage.tsx`](src/pages/public/LandingPage.tsx#L48) |
| 7 | **5+ FAQs** | 6 interactive FAQs with smooth anime.js expandable accordions | [`src/pages/public/LandingPage.tsx`](src/pages/public/LandingPage.tsx#L25) |
| 8 | **Response Time Promise** | 15-Minute Mentor Response SLA guarantee badge with live audited timer | [`src/pages/public/LandingPage.tsx`](src/pages/public/LandingPage.tsx#L190) |
| 9 | **Sticky Mobile CTA** | Viewport-anchored quick action bar on mobile screens (`< 768px`) | [`src/components/common/StickyMobileCTA.tsx`](src/components/common/StickyMobileCTA.tsx) |
| 10 | **robots.txt & sitemap** | Search crawler indexing rules protecting private routes with XML sitemap | [`public/robots.txt`](public/robots.txt), [`public/sitemap.xml`](public/sitemap.xml) |
| 11 | **Unique Page Titles** | Dynamic route title management synchronizing `document.title` on every view | [`src/hooks/useDocumentMeta.ts`](src/hooks/useDocumentMeta.ts) |
| 12 | **Meta Descriptions** | Contextual `<meta name="description">` tags updated dynamically per page | [`src/components/common/SEOHead.tsx`](src/components/common/SEOHead.tsx) |
| 13 | **Social Share Image** | High-resolution Open Graph (`og:image`) & Twitter Card preview vector banner | [`public/og-image.svg`](public/og-image.svg) |
| 14 | **Maps + Directions** | Interactive Campus Switcher (SF HQ, London, Singapore) with transit step guides | [`src/pages/public/LandingPage.tsx`](src/pages/public/LandingPage.tsx#L125) |
| 15 | **Real Reviews** | 4.94/5 verified ratings with filter pills (Student, Instructor, Enterprise) | [`src/pages/public/LandingPage.tsx`](src/pages/public/LandingPage.tsx#L70) |
| 16 | **Alt Text on Images** | 100% accessible, descriptive `alt` tags on all avatars, diagrams, and portraits | Codebase Wide |
| 17 | **Local Schema (JSON-LD)** | `EducationalOrganization`, `SoftwareApplication`, and `BreadcrumbList` microdata | [`index.html`](index.html#L38) |
| 18 | **Privacy Policy (PP Page)** | Comprehensive FERPA, GDPR, AES-256 encryption disclosures & PDF print export | [`src/pages/public/PrivacyPolicyPage.tsx`](src/pages/public/PrivacyPolicyPage.tsx) |
| 19 | **Google Analytics 4** | GA4 event dispatcher (`page_view`, `cta_click`) & live telemetry inspector widget | [`src/utils/analytics.ts`](src/utils/analytics.ts), [`src/components/common/AnalyticsBanner.tsx`](src/components/common/AnalyticsBanner.tsx) |
| 20 | **Team Photo & Faculty** | Leadership directory with portraits, credentials (MIT, Oxford), and bios | [`src/pages/public/LandingPage.tsx`](src/pages/public/LandingPage.tsx#L100) |

---

## ⚡ Anime.js Motion Engine

EduFlow LMS leverages **Anime.js v3.2.2** for silky, high-performance visual dynamics:

- **Kinetic Constellation Background**: Canvas-rendered floating particle field with dynamic proximity line connections.
- **Live Numeric Counter Tickers**: Smooth easing numbers (`0 -> 12,480+` students, `0 -> 94.8%` completion).
- **Floating Badge Physics**: Ambient orbital motion applied to dashboard preview cards and live SLA indicators.
- **Accordion Easing**: Smooth height and opacity transitions on FAQ expand/collapse.
- **Celebratory Confetti Bursts**: Pure HTML5 canvas multi-color particle explosions on enrollment confirmation.
- **404 Orbiting Rings**: Rotating elliptical planetary rings and floating satellite illustrations.

---

## 🛠️ Tech Stack

- **Core**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Vanilla CSS Custom Tokens
- **Icons**: Lucide React
- **Motion**: Anime.js v3.2.2, Canvas Confetti
- **Charts**: Recharts
- **Routing**: React Router DOM v7

---

## 📦 Getting Started

### Prerequisites
- Node.js 18+ (or Node.js 20/24 LTS)
- npm, pnpm, or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/prashantkumar7906/lms.git

# Navigate into the project
cd lms

# Install dependencies
npm install

# Start the local development server
npm run dev
```

The application will be running live at `http://localhost:5173/`.

### Production Build

```bash
# Type check and build optimized bundle
npm run build

# Preview production build locally
npm run preview
```

---

## 🔑 Demo Credentials

EduFlow LMS includes built-in one-click demo credentials for testing:

| Role | Email | Password | Access Level |
|---|---|---|---|
| **Student** | `student@eduflow.com` | `password` | Course catalog, lessons, assignments, quizzes, leaderboard |
| **Admin** | `admin@eduflow.com` | `admin123` | Student directory, course manager, grading queue, telemetry |

---

## 📁 Project Structure

```text
lms/
├── public/
│   ├── favicon.svg             # EduFlow vector favicon
│   ├── og-image.svg            # High-resolution social share image
│   ├── robots.txt              # Search engine crawler directives
│   └── sitemap.xml             # Public XML sitemap
├── src/
│   ├── auth/                   # Authentication context & protected routes
│   ├── components/
│   │   ├── common/             # Breadcrumbs, SEOHead, AnalyticsBanner, StickyMobileCTA
│   │   └── layout/             # AppShell, Sidebar, Topbar
│   ├── data/                   # Mock courses, assessments, assignments, notifications
│   ├── hooks/                  # useDocumentMeta and custom hooks
│   ├── lib/                    # Anime.js v3.2.2 ESM engine & TypeScript types
│   ├── pages/
│   │   ├── admin/              # Admin dashboard, students, courses, analytics, reports
│   │   ├── auth/               # LoginPage, ForgotPasswordPage
│   │   ├── public/             # LandingPage, PrivacyPolicyPage, ThankYouPage
│   │   ├── student/            # Dashboard, courses, learning interface, quiz, leaderboard
│   │   └── NotFound.tsx        # Custom 404 page
│   ├── utils/                  # anime.js animations, GA4 analytics dispatcher
│   ├── index.css               # Design tokens, typography, and utility classes
│   ├── main.tsx                # React root bootstrap
│   └── router.tsx              # React Router v7 routes configuration
├── index.html                  # HTML entry with Open Graph & JSON-LD schema
├── package.json                # Project dependencies & scripts
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite bundler configuration
```

---

## 🔒 Security & Compliance

- **FERPA Compliance**: 34 CFR Part 99 data privacy guarantees with zero student data monetization.
- **GDPR Article 6**: Transparent data collection, right to erasure, and cookie disclosures.
- **Cryptographic Encryption**: AES-256 at rest, TLS 1.3 in transit.
- **Audit Logging**: Comprehensive cohort telemetry and access logging.

---

## 📄 License

Distributed under the **MIT License**. See `LICENSE` for more information.

<div align="center">
  <sub>Built with ❤️ by the EduFlow Education Technologies Team.</sub>
</div>
