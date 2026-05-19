# GigFlow Frontend — Smart Leads Dashboard

A production-grade React + TypeScript + TailwindCSS lead management dashboard with dark mode, role-based access, and a premium editorial UI.

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript (strict)
- **Styling**: TailwindCSS + custom design system
- **State**: Zustand (auth + theme)
- **Server State**: TanStack Query v5
- **Forms**: React Hook Form + Zod
- **Routing**: React Router v6
- **HTTP**: Axios (with auto token refresh interceptor)
- **Build**: Vite

## Features

- ✅ JWT auth with silent refresh (access + refresh tokens)
- ✅ Role-based UI (admin sees all leads, sales sees own)
- ✅ Debounced multi-filter search (status + source + text + sort)
- ✅ Backend-driven pagination (10/page)
- ✅ CSV export
- ✅ Dark mode (persisted to localStorage)
- ✅ Loading skeletons + empty states + error handling
- ✅ Fully responsive (mobile sidebar)
- ✅ Form validation (React Hook Form + Zod)

## Project Structure

```
src/
├── api/             # Axios instance + API modules (auth, leads)
├── components/
│   ├── auth/        # Auth-related components
│   ├── layout/      # DashboardLayout, Sidebar
│   ├── leads/       # LeadCard, LeadFormModal, DeleteModal, FiltersBar
│   └── ui/          # Pagination, EmptyState, shared UI
├── hooks/           # useLeads, useDebounce
├── pages/           # LoginPage, RegisterPage, DashboardPage, LeadsPage, LeadDetailPage
├── store/           # Zustand stores (auth, theme)
├── types/           # TypeScript interfaces
└── utils/           # cn(), formatters, status helpers
```

## Setup

```bash
# Install dependencies
npm install

# Copy env file
cp .env.example .env.local

# Dev server
npm run dev

# Production build
npm run build
```

## Environment Variables

| Variable        | Description                        |
|-----------------|------------------------------------|
| `VITE_API_URL`  | Backend API base URL (e.g. `https://gigflow-api.onrender.com/api`) |

## Design System

The UI is built on a custom editorial/luxury palette:

- **Ink** — neutral base (parchment to near-black)
- **Gold** — accent / CTA (warm amber)
- **Sage** — success / "New" state
- **Crimson** — danger / "Lost" state
- **Playfair Display** — headings (serif editorial)
- **DM Sans** — body text (clean geometric sans)
- **JetBrains Mono** — code / stats

## Docker

```bash
docker build -t gigflow-frontend .
docker run -p 80:80 gigflow-frontend
```

## Deployment (Render Static Site)

1. Create a **Static Site** on Render
2. Set **Build Command**: `npm install && npm run build`
3. Set **Publish Directory**: `dist`
4. Add environment variable: `VITE_API_URL=https://your-backend.onrender.com/api`
5. Add a rewrite rule: `/*` → `/index.html` (status 200) for SPA routing
