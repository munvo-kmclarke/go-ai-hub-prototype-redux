# Implementing "Go AI Hub" in Google Cloud Platform (GCP)

This document provides a production-grade, step-by-step architectural blueprint and implementation guide for transitioning the **Go AI Hub** prototype into a fully resilient, secure, enterprise-ready application hosted on Google Cloud Platform (GCP) with a robust database backend, server-side Gemini AI integration, and production authentication.

---

## 1. Executive Summary & Architecture Overview

The Go AI Hub is an enterprise AI training platform featuring:
- **Peer Wins & Use Case Wall**: Community-shared success stories with upvoting and validation.
- **AI Tools & Prompt Library**: Curated repository of AI tools, plugins, and battle-tested prompt templates.
- **Learning Tracks & Quizzes**: Structured interactive learning modules.
- **Ask AI 3-Tier Cascade Search**: Intelligent semantic search powered by Google Gemini API (`@google/genai`).
- **Site Administration & Content Gap Queue**: Admin dashboard for moderation and content gap tracking.

### High-Level Architecture Diagram
```
[ User Browser / PWA ]
       │
       ▼ (HTTPS / Custom Domain)
[ Cloud Load Balancer / Google Cloud CDN ]
       │
       ▼
[ Cloud Run Service (Express Server + React Static SPA + Gemini API Proxy) ]
   ├──► [ Google Cloud Secret Manager ] (API Keys, DB Credentials)
   ├──► [ Cloud SQL PostgreSQL / Firestore ] (Persistent Relational / Document Store)
   └──► [ Vertex AI / Gemini API ] (Server-side LLM Cascade Search & Summarization)
```

---

## 2. Technology Stack Options & Selection Rationale

At each tier of the GCP ecosystem, multiple solutions exist. Below is an evaluation of technology options and the recommended selection for Go AI Hub.

### Tier 1: Frontend & Static Asset Hosting
| Technology Option | Pros | Cons | Recommendation |
|-------------------|------|------|----------------|
| **Firebase Hosting** | Global CDN out-of-the-box, custom domains, instant deployments, excellent SPA routing. | Static only; requires a separate backend for SSR or API proxying. | **Alternative** (or paired with Cloud Run). |
| **Google App Engine (Standard/Flexible)** | Managed PaaS, automatic scaling. | Older runtime lifecycle, less flexible container control than Cloud Run. | **Not Recommended**. |
| **Google Cloud Run (Containerized SPA + Express)** | Unified container deployment (frontend + backend API in one service), pay-per-request scale-to-zero, easy TLS and IAM integration. | Cold starts (mitigated by min-instances). | **RECOMMENDED** (Simplifies architecture by serving React SPA and Express API from a single container). |

### Tier 2: Database Backend
| Technology Option | Pros | Cons | Recommendation |
|-------------------|------|------|----------------|
| **Cloud SQL (PostgreSQL)** | Fully managed relational DB, ACID compliance, powerful querying for tools, wins, learning tracks, and user metadata; robust ORM support (Drizzle/Prisma). | Requires manual connection pooling setup (e.g., Cloud SQL Auth Proxy). | **RECOMMENDED** (Best for relational consistency, upvotes, tags, categories, and admin audit logs). |
| **Cloud Firestore (NoSQL)** | Serverless document store, real-time sync listeners, effortless auto-scaling. | Complex querying across multiple nested filters (e.g., tags + search + category). | **Alternative** (Great if real-time peer comment feeds are prioritized). |
| **AlloyDB for PostgreSQL** | High-performance enterprise PostgreSQL compatible with massive analytical workloads. | Higher base cost. | **Overkill** unless user scale exceeds millions of concurrent enterprise users. |

### Tier 3: Authentication & Identity Management
| Technology Option | Pros | Cons | Recommendation |
|-------------------|------|------|----------------|
| **Firebase Authentication** | Drop-in SDK, supports Google Workspace SSO, email/password, SAML/OIDC enterprise federation, JWT session verification. | Billed under Firebase pricing tier. | **RECOMMENDED** (Fastest integration with React and robust enterprise SSO). |
| **Google Cloud Identity Platform (GCIP)** | Enterprise-grade identity provider built on Firebase Auth with advanced multi-tenancy. | More complex setup. | **Alternative** for large multi-tenant enterprise deployments. |
| **Identity-Aware Proxy (IAP)** | Protects Cloud Run directly with Google accounts without modifying app code. | Restricts access strictly to Google Workspace organization users (blocks external/guest users). | **Not Recommended** unless internal-only. |

### Tier 4: Secret Management & AI Integration
- **Google Cloud Secret Manager**: Securely store database connection strings, JWT secrets, and Gemini API keys. Injected into Cloud Run environment variables at runtime.
- **Vertex AI / Gemini API (`@google/genai`)**: Server-side integration for Ask AI search, content categorization, and automated prompt tagging.

---

## 3. Step-by-Step Implementation Guide

### Step 1: GCP Project Setup & Initial Configuration
1. **Create a GCP Project**:
   ```bash
   gcloud projects create go-ai-hub-prod --name="Go AI Hub Production"
   gcloud config set project go-ai-hub-prod
   ```
2. **Enable Required APIs**:
   ```bash
   gcloud services enable \
     run.googleapis.com \
     sqladmin.googleapis.com \
     secretmanager.googleapis.com \
     artifactregistry.googleapis.com \
     cloudbuild.googleapis.com \
     aiplatform.googleapis.com
   ```
3. **Set Up Billing**: Link a valid billing account to `go-ai-hub-prod` via the GCP Console.

---

### Step 2: Provisioning the Database (Cloud SQL PostgreSQL)
1. **Create Cloud SQL Instance**:
   ```bash
   gcloud sql instances create go-ai-db-instance \
     --database-version=POSTGRES_15 \
     --tier=db-f1-micro \
     --region=europe-west2 \
     --root-password="SECURE_ADMIN_PASSWORD"
   ```
2. **Create Database and App User**:
   ```bash
   gcloud sql databases create go_ai_hub --instance=go-ai-db-instance
   gcloud sql users create aihub_app \
     --instance=go-ai-db-instance \
     --password="SECURE_APP_PASSWORD"
   ```
3. **Define Database Schema (`src/db/schema.ts`) using Drizzle ORM**:
   ```typescript
   import { pgTable, text, timestamp, integer, uuid } from 'drizzle-orm/pg-core';

   export const users = pgTable('users', {
     id: uuid('id').primaryKey().defaultRandom(),
     email: text('email').notNull().unique(),
     name: text('name').notNull(),
     role: text('role').notNull().default('user'), // 'admin' | 'user'
     createdAt: timestamp('created_at').defaultNow().notNull(),
   });

   export const wins = pgTable('wins', {
     id: uuid('id').primaryKey().defaultRandom(),
     title: text('title').notNull(),
     description: text('description').notNull(),
     authorId: uuid('author_id').references(() => users.id).notNull(),
     category: text('category').notNull(),
     impactScore: integer('impact_score').default(0),
     upvotes: integer('upvotes').default(0),
     createdAt: timestamp('created_at').defaultNow().notNull(),
   });
   
   // Add tables for tools, news, learn tracks, gap queue accordingly...
   ```

---

### Step 3: Containerizing the Application (`Dockerfile`)
Create a production Dockerfile in the project root to build the React frontend and bundle it with the Express server (`server.ts`).

```dockerfile
# Build stage
FROM node:20-slim AS builder
WORKDIR /app
COPY package.json bun.lock* package-lock.json* ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:20-slim
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json* ./
RUN npm ci --only=production
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/server.ts ./server.ts
COPY --from=builder /app/tsconfig.json ./tsconfig.json

EXPOSE 3000
CMD ["npx", "tsx", "server.ts"]
```

---

### Step 4: Storing Secrets in Google Cloud Secret Manager
Store sensitive environment variables securely:
```bash
# Store Gemini API Key
echo -n "AIzaSyYourGeminiApiKeyHere" | gcloud secrets create gemini-api-key --data-file=-

# Store Database Connection URI
echo -n "postgres://aihub_app:SECURE_APP_PASSWORD@//cloudsql/go-ai-hub-prod:europe-west2:go-ai-db-instance/go_ai_hub" | gcloud secrets create database-url --data-file=-

# Grant Cloud Run service account access to secrets
PROJECT_NUMBER=$(gcloud projects describe go-ai-hub-prod --format='value(projectNumber)')
gcloud secrets add-iam-policy-binding gemini-api-key \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"

gcloud secrets add-iam-policy-binding database-url \
  --member="serviceAccount:${PROJECT_NUMBER}-compute@developer.gserviceaccount.com" \
  --role="roles/secretmanager.secretAccessor"
```

---

### Step 5: Building & Deploying to Google Cloud Run
1. **Submit Build via Cloud Build**:
   ```bash
   gcloud builds submit --tag gcr.io/go-ai-hub-prod/go-ai-hub:latest .
   ```
2. **Deploy to Cloud Run with Cloud SQL Connection & Secrets**:
   ```bash
   gcloud run deploy go-ai-hub-service \
     --image gcr.io/go-ai-hub-prod/go-ai-hub:latest \
     --platform managed \
     --region europe-west2 \
     --allow-unauthenticated \
     --add-cloudsql-instances=go-ai-hub-prod:europe-west2:go-ai-db-instance \
     --set-secrets="DATABASE_URL=database-url:latest,GEMINI_API_KEY=gemini-api-key:latest" \
     --port=3000 \
     --min-instances=1 \
     --max-instances=10
   ```

---

### Step 6: Configuring Custom Domain & SSL
1. Map your enterprise domain (e.g., `ai-hub.company.com`) to Cloud Run:
   ```bash
   gcloud beta run domain-mappings create \
     --service=go-ai-hub-service \
     --domain=ai-hub.company.com \
     --region=europe-west2
   ```
2. Configure the DNS CNAME record provided by GCP with your corporate DNS registrar (e.g., Cloudflare / Route53). Google automatically provisions and renews SSL certificates via Let's Encrypt / Google Managed SSL.

---

### Step 7: Monitoring, Logging, & Operations
- **Cloud Logging**: All Express server logs (`console.log` / structured JSON logs) are automatically captured in Google Cloud Logging.
- **Cloud Monitoring & Error Reporting**: Set up alerting policies in Cloud Monitoring for HTTP 5xx error rates or high latency.
- **Database Backups**: Enable automated daily backups and point-in-time recovery on the Cloud SQL PostgreSQL instance.

---

## 4. Cost Estimation & Scaling Considerations

- **Cloud Run**: Pay-per-use (approx. $0.0000240 per vCPU-second and $0.0000025 per GiB-second). Scales to zero when inactive. With `min-instances=1`, baseline cost is ~$5–$15/month for idle standby.
- **Cloud SQL (`db-f1-micro` or `db-g1-small`)**: ~$15–$50/month depending on storage allocation and HA options.
- **Vertex AI / Gemini API**: Billed per token (input/output tokens via standard Gemini Flash pricing).

---

## 5. Summary Checklist for Production Launch
1. [ ] Provision GCP Project & Enable APIs.
2. [ ] Deploy Cloud SQL PostgreSQL & run Drizzle migrations.
3. [ ] Configure Firebase Auth for corporate Google Workspace SSO.
4. [ ] Store secrets in Google Cloud Secret Manager.
5. [ ] Build Docker container and deploy to Cloud Run.
6. [ ] Map custom domain (`ai-hub.company.com`) with automated SSL.
7. [ ] Verify end-to-end Ask AI search, peer wins submissions, and admin moderation tools.
