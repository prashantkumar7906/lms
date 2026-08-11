# NEXORA LMS — System Architecture & Engineering Specifications

## 1. System Overview

**NEXORA** is a next-generation enterprise Learning Management System engineered for active mastery, cohort swiftness, and deep educational analytics (**Growly × Agritech Telemetry × Modern SaaS**).

```text
┌─────────────────────────────────────────────────────────────┐
│                    React Client (Vite + TS)                 │
│  - Design System 2.0 (Dual-Theme: Dark & Light Mode)        │
│  - Centralized API Client (src/api/client.ts)               │
│  - AuthContext (JWT/Session State Rehydration)              │
│  - ThemeContext (Persistent LocalStorage + OS Sync)         │
└──────────────────────────────┬──────────────────────────────┘
                               │ HTTPS REST API
                               ▼
┌─────────────────────────────────────────────────────────────┐
│               Cloudflare Worker Backend API                 │
│  - worker/index.ts (CORS, Router, Error Normalizer)         │
│  - worker/middleware/auth.ts (Session Token Decoder)        │
│  - worker/middleware/role.ts (Server-side RBAC Guard)       │
│  - worker/services/progressEngine.ts (Dynamic Calculations) │
│  - worker/services/storage.ts (R2 Object Storage Proxy)     │
└──────────────┬───────────────────────────────┬──────────────┘
               │                               │
               ▼                               ▼
┌──────────────────────────────┐ ┌────────────────────────────┐
│   Cloudflare D1 (SQLite)     │ │   Cloudflare R2 Storage    │
│  - 15 Normalized Tables      │ │  - Submissions & Artifacts │
│  - Relational Foreign Keys   │ │  - Course PDFs & Videos    │
│  - Index Optimization        │ └────────────────────────────┘
└──────────────────────────────┘
```

---

## 2. Directory Structure

```text
├── src/                              # Frontend React 19 Application
│   ├── api/                          # Centralized API client & domain modules
│   │   ├── client.ts                 # Base HTTP client with error handler & token injection
│   │   ├── auth.ts                   # Login, logout, me endpoints
│   │   ├── courses.ts                # Course catalog & syllabus endpoints
│   │   ├── progress.ts               # Dynamic student progress endpoints
│   │   ├── assignments.ts            # Assignments & grading queue endpoints
│   │   ├── assessments.ts            # Quiz runner & leaderboard endpoints
│   │   ├── students.ts               # Admin student directory endpoints
│   │   ├── analytics.ts              # Admin telemetry endpoints
│   │   └── notifications.ts          # Notifications endpoints
│   │
│   ├── components/                   # Reusable components
│   │   ├── common/                   # SEOHead, Breadcrumbs, AnalyticsBanner
│   │   └── layout/                   # AppShell, Sidebar, Topbar
│   │
│   ├── config/
│   │   └── branding.ts               # Central product identity config ("NEXORA")
│   │
│   ├── context/
│   │   └── ThemeContext.tsx          # Global Dark/Light mode theme provider
│   │
│   ├── theme/
│   │   └── tokens.ts                 # Dual-theme color constants & Recharts adapters
│   │
│   ├── index.css                     # Semantic CSS variables & utility classes
│   └── router.tsx                    # Role-based route definitions
│
├── worker/                           # Cloudflare Worker Backend
│   ├── index.ts                      # Main entry point & request dispatcher
│   ├── middleware/                   # Auth & RBAC guards
│   ├── routes/                       # Domain route handlers
│   ├── services/                     # Progress calculation engine & R2 storage abstraction
│   ├── db/
│   │   ├── schema.sql                # 15 normalized tables
│   │   └── seed.sql                  # Realistic seed dataset
│   └── types/
│       └── api.ts                    # Shared domain models & contracts
│
├── ARCHITECTURE.md                   # Architecture specifications
├── DATABASE.md                       # Database schema & ER diagrams
├── API.md                            # Complete OpenAPI/REST API documentation
└── DEPLOYMENT.md                     # Cloudflare Worker & D1 deployment instructions
```

---

## 3. Core Architectural Principles

1. **Strict Client/Server Separation**:
   - The frontend never manipulates the database directly.
   - Every read and write flows through `worker/` endpoints with server-side authentication and role-based authorization.
2. **Dynamic Telemetry & Calculation Engine**:
   - Progress is computed dynamically (`completed lessons / total lessons * 100`) rather than using static constants.
   - Speed bonus points are calculated based on attempt timestamps and answer accuracy.
3. **Dual-Theme Design System 2.0**:
   - Dark Mode (`#050912` canvas, `#0B111C` surface, `#39A841` green accent).
   - Light Mode (`#F5F7F4` canvas, `#FFFFFF` surface, `#2F8F38` green accent, `#DDE3DD` borders).
   - Theme toggle in Topbar persists to `localStorage` and reacts to system preferences.
4. **Cloudflare Edge Deployment**:
   - Deploys as a lightweight Cloudflare Worker with low-latency D1 SQL storage and R2 object storage abstraction.
