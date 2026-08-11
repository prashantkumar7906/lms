# NEXORA LMS — Cloudflare Deployment Guide

## 1. Prerequisites

* **Node.js**: v20+ / v22+ LTS
* **Cloudflare Account**: With access to Workers, D1 SQL Databases, and R2 Object Storage.
* **Wrangler CLI**: `npm install -g wrangler` or `npx wrangler`

---

## 2. Cloudflare D1 Database Provisioning

### Step 1: Create D1 Database
```bash
npx wrangler d1 create nexora-lms-db
```
Take note of the `database_name` and `database_id` output.

### Step 2: Configure `wrangler.toml`
Create/update `wrangler.toml` in your project root:
```toml
name = "nexora-lms"
main = "worker/index.ts"
compatibility_date = "2026-08-01"

[site]
bucket = "./dist"

[[d1_databases]]
binding = "DB"
database_name = "nexora-lms-db"
database_id = "<YOUR_DATABASE_ID>"

[[r2_buckets]]
binding = "STORAGE"
bucket_name = "nexora-lms-storage"
```

### Step 3: Run Migrations & Seed Data
```bash
# Execute schema migration
npx wrangler d1 execute nexora-lms-db --file=./worker/db/schema.sql

# Execute seed data
npx wrangler d1 execute nexora-lms-db --file=./worker/db/seed.sql
```

---

## 3. Local Development

Running the application locally executes the Vite frontend and the Worker backend seamlessly in one unified process:

```bash
# Install dependencies
npm install

# Start local dev server (Frontend + Worker API)
npm run dev
```

Local access: [http://127.0.0.1:5173/](http://127.0.0.1:5173/)

---

## 4. Production Build & Deployment

```bash
# 1. Compile TypeScript & Vite production bundle
npm run build

# 2. Deploy to Cloudflare Workers & Pages
npx wrangler deploy
```

Once deployed, your application is globally distributed across Cloudflare's edge network.
