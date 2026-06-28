# GT Enterprises — Distribution Web App (Frontend)

A modern, distribution-business web application frontend for **GT Enterprises**,
built with **React + Vite** and **Tailwind CSS**.

> **Scope:** This repository covers **Phases 1–5** only — the foundation,
> marketing site, authentication UI, dashboard shell, and account pages.
> The **Inventory, Purchase, Sales, Reports, and Analytics** modules are
> reserved for later phases and appear only as disabled "Soon" placeholders.

## Tech stack

- [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- [React Router](https://reactrouter.com/) for routing
- [lucide-react](https://lucide.dev/) for icons

## What's included (Phases 1–5)

| Phase | Area | Details |
| ----- | ---- | ------- |
| 1 | **Foundation** | Vite + React + Tailwind setup, design tokens (brand/ink/accent palettes, fonts, shadows, animations), routing, reusable UI kit |
| 2 | **Landing page** | Hero, stats bar, services, process steps, "why us"/about, testimonials, contact form, footer |
| 3 | **Authentication** | Login, Register (with password-strength meter), Forgot Password — styled, no backend |
| 4 | **Dashboard shell** | Collapsible sidebar, topbar with search + profile menu, responsive overview with stat cards, shipments table, hub performance |
| 5 | **Account pages** | Profile page and tabbed Settings (account, notifications, security, appearance, billing) |

> This is a **frontend + styling** build. Forms and auth are mocked — there is
> no backend, persistence, or real data.

## Routes

| Path | Page |
| ---- | ---- |
| `/` | Landing / marketing site |
| `/login` | Sign in |
| `/register` | Create account |
| `/forgot-password` | Password reset |
| `/app` | Dashboard overview |
| `/app/profile` | Profile |
| `/app/settings` | Settings |

## Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview the production build
npm run lint     # run ESLint
```

## Project structure

```
src/
  components/
    layout/      # PublicNavbar, Footer, Sidebar, Topbar, layouts
    ui/          # Button, Card, Input, Badge, Logo, StatCard, Toggle, ...
  data/          # mock data for the site & dashboard
  lib/           # small helpers (cn)
  pages/
    auth/        # Login, Register, ForgotPassword
    dashboard/   # Overview, Profile, Settings
    Landing.jsx
    NotFound.jsx
```
