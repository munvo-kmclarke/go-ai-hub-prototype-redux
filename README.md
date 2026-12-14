# Go AI Hub - Practical AI Training & Enablement Platform

## 1. What is the Go AI Hub?
The **Go AI Hub** is a centralized enterprise AI training, prompt engineering library, peer use-case sharing platform, and interactive enablement hub designed for Plus Company. It empowers teams to discover vetted AI tools, learn practical prompt techniques, share peer success stories ("Wins"), practice with hands-on exercises, and leverage an intelligent **Ask AI 3-Tier Cascade Search** powered by Google Gemini.

### Core Features
- **Ask AI 3-Tier Cascade Search**: Instant semantic search across tools, prompts, training guides, and peer wins with AI summarization.
- **Peer Wins Wall ("Wins")**: Showcase real-world AI success stories, impact metrics, and upvoting.
- **Tools & Plugins Directory**: Vetted enterprise AI tools categorized by function, pricing, and compliance status.
- **Learn Section**: Structured training tracks, interactive tutorials, and quizzes.
- **Try This Prompt Library**: Battle-tested prompt templates with copy-to-clipboard and variable customization.
- **What's New & Changelog**: Real-time product updates, release announcements, and feature drops.
- **Content Gap Queue**: Community-driven requests for missing AI tools or training topics.
- **Site Administration & User Activity**: Comprehensive admin moderation dashboards and activity tracking.

---

## 2. How the Go AI Hub Should Be Used
- **For Everyday Employees / Team Members**:
  - Use **Ask AI Search** in the navbar or home hero to query any AI question or find prompt templates instantly.
  - Browse **Wins** to see how colleagues are saving time and driving business value with AI.
  - Access **Tools** to check approved corporate AI tools and browser extensions.
  - Complete **Learn** tracks and quizzes to level up prompt engineering skills.
- **For AI Champions & Hub Contributors**:
  - Submit new success stories via **Submit Win**.
  - Request missing tools or training through **Content Gap**.
- **For Hub Administrators (`kevin.clarke@munvo.ca` & Team)**:
  - Moderate submissions and manage the **Gap Queue**.
  - Monitor platform engagement via **User Activity** and **Site Administration**.

---

## 3. Page-by-Page Breakdown & Directory Structure
Every page of the Go AI Hub is built as a modular React view located in `src/views/` and supported by components in `src/components/`.

### 1. Home View (`src/views/HomeView.tsx`)
- **Purpose**: Landing dashboard greeting users with the primary AI search hero, featured wins, quick tool highlights, and recent updates.
- **How to Edit**: Modify hero banners, layout sections, or call-to-action cards in `HomeView.tsx` or its child components (`HeroSection.tsx`, `ThisWeekSection.tsx`, `CallToActionBanner.tsx`).

### 2. Peer Wins View (`src/views/WinsView.tsx`)
- **Purpose**: Community showcase of real-world AI wins with category filters, upvoting, impact scores, and modal detail views (`WinDetailModal.tsx`).
- **How to Edit**: Adjust win cards, sorting logic, or submission forms in `WinsView.tsx` and `SubmitWinModal.tsx`. Data source can be updated in `src/data/mockData.ts` or connected to the backend API (`server.ts`).

### 3. Tools & Plugins View (`src/views/ToolsView.tsx`)
- **Purpose**: Directory of corporate-approved AI tools and plugins with filtering by category, pricing, and tags.
- **How to Edit**: Update tool categories, grid layout, or add new tools via `ToolsView.tsx` and `AddToolOrPluginModal.tsx`.

### 4. Learn View (`src/views/LearnView.tsx`)
- **Purpose**: Structured learning paths, tutorials, and interactive quizzes for mastering AI tools and prompt crafting.
- **How to Edit**: Edit curriculum modules, lesson content, and quiz questions in `LearnView.tsx` and `LearnSection.tsx`.

### 5. Try This Prompt Library View (`src/views/TryThisView.tsx`)
- **Purpose**: Library of ready-to-use prompt templates with copy functionality and parameter customization.
- **How to Edit**: Add new prompt templates or adjust prompt variables in `TryThisView.tsx` and `TryThisSection.tsx`.

### 6. What's New View (`src/views/WhatsNewView.tsx`)
- **Purpose**: Announcements feed highlighting new features, AI news items, and platform updates.
- **How to Edit**: Modify news cards or add new announcement modals in `WhatsNewView.tsx` and `AddNewsItemModal.tsx`.

### 7. Content Gap Queue View (`src/views/GapQueueView.tsx`)
- **Purpose**: Tracks user-submitted requests for tools, prompts, or training topics that need to be added to the hub.
- **How to Edit**: Manage voting logic, status badges, or submission dialogs in `GapQueueView.tsx` and `ContentGapModal.tsx`.

### 8. User Activity View (`src/views/UserActivityView.tsx`)
- **Purpose**: Analytics and activity feed tracking user engagement, popular tools, and active learners.
- **How to Edit**: Customize metrics widgets and activity logs in `UserActivityView.tsx`.

### 9. Site Administration View (`src/views/SiteAdministrationView.tsx`)
- **Purpose**: Admin control panel for managing users, moderating pending wins/gaps, and configuring hub settings.
- **How to Edit**: Adjust admin permissions, tabs, and moderation actions in `SiteAdministrationView.tsx`.

### 10. Changelog View (`src/views/ChangeLogView.tsx`)
- **Purpose**: Chronological log of platform version releases, bug fixes, and feature updates.
- **How to Edit**: Update version history entries directly in `ChangeLogView.tsx`.

---

## 4. How to Edit and Customize the Application

### Modifying Mock Data & State
- **Mock Data**: Initial catalog items, tools, wins, and news are stored in `src/data/mockData.ts`.
- **State Management**: Application state, user session, bookmarks, and search are managed via React Context in `src/context/AppContext.tsx`.

### Styling & UI
- **Tailwind CSS v4**: All styling utilizes Tailwind utility classes imported via `@import "tailwindcss";` in `src/index.css`. No inline styles or separate CSS files are needed.

### Adding New Views / Pages
1. Create a new view component in `src/views/NewPageView.tsx`.
2. Register the view in `src/types/index.ts` and `src/context/AppContext.tsx` route switching.
3. Add navigation links in `src/components/Navbar.tsx` and `src/components/Footer.tsx`.

---

## 5. Root Documentation & Implementation Guides

The root directory contains two comprehensive companion markdown documents detailing production rollout and operations:

1. **`IMPLEMENT-GO-AI-HUB-WITHIN-GCP.md`**:
   - Step-by-step enterprise deployment blueprint on **Google Cloud Platform (GCP)**.
   - Covers Cloud Run containerization, Cloud SQL PostgreSQL setup with Drizzle ORM, Google Cloud Secret Manager for API keys, custom domain SSL mapping, and architecture diagrams.

2. **`GO-AI-HUB-MAINTENANCE.md`**:
   - Operational lifecycle and maintenance guide managed by **Kevin Clarke (`kevin.clarke@munvo.ca`)**.
   - Details GitHub CI/CD workflows, automatic Cloud Run deployments on push to `main`, database migration procedures, secret rotation, and instant rollback strategies.

---
*Maintained by Kevin Clarke (`kevin.clarke@munvo.ca`) | Plus Company*
