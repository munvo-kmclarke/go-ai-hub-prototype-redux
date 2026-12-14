# Go AI Hub - Maintenance & Operations Guide

**Primary Maintainer**: Kevin Clarke (`kevin.clarke@munvo.ca`)  
**Organization**: Plus Company  
**Target Deployment**: Plus Company Google Cloud Platform (GCP) Workspace & GitHub Repository

---

## 1. Overview

This document outlines the operational lifecycle, code persistence strategy, and continuous integration/continuous deployment (CI/CD) workflows used to maintain, update, and scale the **Go AI Hub** application within Plus Company's GCP environment.

---

## 2. Git & GitHub Repository Integration

All code modifications made within the AI Studio development environment or locally by `kevin.clarke@munvo.ca` are version-controlled and synchronized with Plus Company's corporate GitHub repository.

### Branching Strategy
- **`main`**: Production branch. Every push or merge to `main` automatically triggers a zero-downtime production deployment to Plus Company's GCP Cloud Run service.
- **`staging`**: Pre-production testing branch mapped to the staging Cloud Run service instance.
- **Feature Branches (`feature/*` or `fix/*`)**: Created for new feature development, prompt updates, or bug fixes. Merged into `staging` for validation before production release.

### Connecting GitHub to Plus Company GCP
1. **GitHub Repository Webhook / Cloud Build Trigger**:
   - Google Cloud Build is connected directly to Plus Company's GitHub organization repository (`plus-company/go-ai-hub`).
   - A Cloud Build trigger is configured to listen for `PUSH` events on the `main` branch.
2. **`cloudbuild.yaml` Configuration**:
   ```yaml
   steps:
     # 1. Build Docker image
     - name: 'gcr.io/cloud-builders/docker'
       args: ['build', '-t', 'gcr.io/$PROJECT_ID/go-ai-hub:$COMMIT_SHA', '-t', 'gcr.io/$PROJECT_ID/go-ai-hub:latest', '.']
     
     # 2. Push image to Artifact Registry
     - name: 'gcr.io/cloud-builders/docker'
       args: ['push', 'gcr.io/$PROJECT_ID/go-ai-hub:$COMMIT_SHA']
     - name: 'gcr.io/cloud-builders/docker'
       args: ['push', 'gcr.io/$PROJECT_ID/go-ai-hub:latest']

     # 3. Deploy container to Cloud Run
     - name: 'gcr.io/google.com/cloudsdktool/cloud-sdk'
       args:
         - 'run'
         - 'deploy'
         - 'go-ai-hub-service'
         - '--image=gcr.io/$PROJECT_ID/go-ai-hub:$COMMIT_SHA'
         - '--region=europe-west2'
         - '--platform=managed'
   images:
     - 'gcr.io/$PROJECT_ID/go-ai-hub:$COMMIT_SHA'
     - 'gcr.io/$PROJECT_ID/go-ai-hub:latest'
   ```

---

## 3. Maintenance & Editing Workflow by Kevin Clarke

When Kevin Clarke (`kevin.clarke@munvo.ca`) implements updates (such as new learning tracks, prompt templates, UI enhancements, or backend API adjustments):

1. **Local or AI Studio Iteration**:
   - Make edits to React components, server routes (`server.ts`), or mock data.
   - Run local validation (`npm run build` and `npm run lint`) to ensure zero syntax or build regressions.
2. **Commit Changes**:
   ```bash
   git add .
   git commit -m "feat(hub): add new enterprise AI learning track and prompt templates"
   ```
3. **Push to GitHub**:
   ```bash
   git push origin main
   ```
4. **Automated Cloud Deployment**:
   - Google Cloud Build receives the webhook from GitHub.
   - The container is rebuilt with the new code changes.
   - Cloud Run performs a rolling update, routing incoming traffic seamlessly to the updated container with zero downtime.

---

## 4. Database Migrations & Schema Updates

When database models change (e.g., adding new columns for user bookmarks or AI tool metrics):
1. Update schema definitions in `src/db/schema.ts`.
2. Generate migration scripts via Drizzle Kit:
   ```bash
   npx drizzle-kit generate
   ```
3. Apply migrations to the Plus Company Cloud SQL PostgreSQL instance during deployment or via Cloud SQL Auth Proxy:
   ```bash
   npx drizzle-kit migrate
   ```

---

## 5. Secret & API Key Management

Sensitive keys (such as Google Gemini API keys and PostgreSQL database connection credentials) are managed strictly through **Google Cloud Secret Manager**:
- **Never commit secrets into GitHub**.
- To update the Gemini API key or database credentials:
  ```bash
  echo -n "NEW_API_KEY_VALUE" | gcloud secrets versions add gemini-api-key --data-file=-
  ```
- Cloud Run automatically fetches the latest secret version on service restart.

---

## 6. Monitoring, Troubleshooting, & Rollbacks

- **Cloud Logging**: Review real-time application logs in the Google Cloud Console under **Cloud Run > go-ai-hub-service > Logs**.
- **Error Tracking**: Integrated with Cloud Error Reporting for unhandled exceptions in the Express backend or React client.
- **Rollback Procedure**: If a deployment introduces issues, Kevin Clarke can instantly roll back to the previous stable revision via the Cloud Run console or CLI:
  ```bash
  gcloud run services update-traffic go-ai-hub-service \
    --to-revisions=go-ai-hub-service-00042-xyz=100 \
    --region=europe-west2
  ```
