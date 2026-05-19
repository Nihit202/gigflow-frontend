# GigFlow Frontend — Smart Leads Dashboard

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.0-646CFF?style=flat-square&logo=vite&logoColor=white)

A production-grade lead management dashboard SPA. Built with React, TypeScript, TailwindCSS and a custom editorial design system.

---

## Live Demo

> 🚀 **Live App:** `https://gigflow-dashboard.onrender.com`
>
> **Test Credentials:**
> | Role | Email | Password |
> |---|---|---|
> | 👑 Admin | admin@gigflow.dev | Admin@1234 |
> | 💼 Sales | priya@gigflow.dev | Sales@1234 |

---

## Features

- 🔐 **JWT Authentication** — login, register, silent token refresh
- 🌙 **Dark Mode** — persisted to localStorage, toggleable
- 👥 **Role-Based UI** — Admin sees all leads; Sales sees own leads only
- 📋 **Lead Management** — create, view, edit, delete leads
- 🔍 **Advanced Filtering** — filter by status + source + text search simultaneously
- ⌨️ **Debounced Search** — 350ms debounce for performance
- 📄 **Pagination** — backend-driven, 10 records per page
- 📥 **CSV Export** — one-click download
- 📊 **Dashboard Stats** — pipeline overview with source breakdown
- 💀 **Loading Skeletons** — shimmer placeholders while fetching
- 📭 **Empty States** — friendly UI when no data
- 📱 **Fully Responsive** — mobile sidebar, adapts to all screen sizes

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Language | TypeScript 5.3 (strict) |
| Styling | TailwindCSS 3.4 + custom design tokens |
| Build Tool | Vite 5 |
| Server State | TanStack Query v5 |
| Client State | Zustand 4 (persisted) |
| Forms | React Hook Form + Zod |
| HTTP Client | Axios (with interceptor for token refresh) |
| Routing | React Router v6 |
| Notifications | React Hot Toast |
| Icons | Lucide React |

---

## Project Structure

```
gigflow-frontend/
├── src/
│   ├── api/
│   │   ├── axios.ts          # Axios instance + refresh token interceptor
│   │   ├── auth.ts           # Auth API calls
│   │   └── leads.ts          # Leads API calls + CSV export
│   ├── components/
│   │   ├── layout/
│   │   │   └── DashboardLayout.tsx   # Sidebar + mobile nav
│   │   ├── leads/
│   │   │   ├── LeadCard.tsx          # Lead card with actions
│   │   │   ├── LeadFormModal.tsx     # Create/edit modal
│   │   │   ├── DeleteConfirmModal.tsx
│   │   │   └── LeadFiltersBar.tsx    # Filter + search bar
│   │   └── ui/
│   │       ├── Pagination.tsx
│   │       └── EmptyState.tsx
│   ├── hooks/
│   │   ├── useLeads.ts        # TanStack Query hooks for all lead operations
│   │   └── useDebounce.ts     # Debounce hook (350ms)
│   ├── pages/
│   │   ├── LoginPage.tsx
│   │   ├── RegisterPage.tsx
│   │   ├── DashboardPage.tsx  # Stats overview
│   │   ├── LeadsPage.tsx      # Main leads list with filters
│   │   └── LeadDetailPage.tsx # Single lead view
│   ├── store/
│   │   ├── authStore.ts       # Zustand auth store (persisted)
│   │   └── themeStore.ts      # Zustand dark mode store (persisted)
│   ├── types/
│   │   └── index.ts           # All TypeScript interfaces
│   └── utils/
│       └── index.ts           # cn(), formatters, status helpers
├── .env.example
├── Dockerfile
├── nginx.conf
├── package.json
├── tailwind.config.cjs
├── tsconfig.json
└── vite.config.ts
```

---

## Setup Instructions

### Prerequisites

- Node.js v18+
- npm v9+
- Backend API running (see [gigflow-backend](https://github.com/Nihit202/gigflow-backend))

### 1. Clone the repository

```bash
git clone https://github.com/Nihit202/gigflow-frontend.git
cd gigflow-frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env.local
```

Open `.env.local`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start development server

```bash
npm run dev
```

App runs at `http://localhost:3000`

> Make sure the backend is running at `http://localhost:5000` first.

### 5. Build for production

```bash
npm run build
```

Output goes to `dist/` folder.

---

## Design System

The UI uses a custom editorial/luxury design language:

| Token | Usage |
|---|---|
| **Ink** | Neutral base — parchment `#f7f6f3` to near-black `#1e1b16` |
| **Gold** | Accent / CTA — warm amber `#d9941a` |
| **Sage** | Success / New status — muted green |
| **Crimson** | Danger / Lost status — deep red |
| **Playfair Display** | Headings — editorial serif |
| **DM Sans** | Body text — clean geometric sans |
| **JetBrains Mono** | Stats and code |

---

## Docker

```bash
docker build -t gigflow-frontend .
docker run -p 80:80 gigflow-frontend
```

---

## Deployment

Deployed as a Static Site on [Render](https://render.com).

**Steps:**
1. Push this repo to GitHub
2. New → Static Site → connect repo
3. Build Command: `npm install && npm run build`
4. Publish Directory: `dist`
5. Add env var: `VITE_API_URL=https://your-backend.onrender.com/api`
6. Add Redirect/Rewrite rule: `/*` → `/index.html` (status 200)

---

## Backend Repository

👉 [gigflow-backend](https://github.com/Nihit202/gigflow-backend)

---

## Author

**Nihit Varshney**  
nihitvarshneyofficial@gmail.com
