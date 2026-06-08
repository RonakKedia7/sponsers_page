# Sponsor Dashboard

A hackathon sponsor dashboard built with Next.js. Track secured funding, search sponsors by name, and filter by tier.

## Live Demo

Visit the live application at [https://sponsers-page.vercel.app](https://sponsers-page.vercel.app)

## Tech Stack

| Tool | Version |
|------|---------|
| Next.js | 16.2.7 |
| React | 19.2.4 |
| TypeScript | 5.x |
| Tailwind CSS | 4.x |
| GSAP | 3.15 |

## Features

| Feature | Description |
|---------|-------------|
| Budget tracker | Shows total funds for currently visible sponsors |
| Name search | Case-insensitive filter as you type |
| Tier filter | All, Platinum, Gold, Silver |
| Combined filters | Search and tier filters work together |
| Loading state | Skeleton cards while data loads |
| Empty states | Messages when no matches or no tier results |
| Responsive layout | Usable on mobile and desktop |
| GSAP animations | Smooth entrance animations for sponsor cards |

## Getting Started

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies |
| `npm run dev` | Start dev server at http://localhost:3000 |
| `npm run build` | Production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint |

## Project Structure

| Path | Purpose |
|------|---------|
| `app/page.tsx` | Main page layout |
| `app/layout.tsx` | Root layout and fonts |
| `app/globals.css` | Global styles and Tailwind config import |
| `tailwind.config.ts` | Color palette and theme tokens |
| `data/sponsors.json` | Source sponsor data |
| `public/sponsors.json` | Served copy for client fetch |
| `types/sponsor.ts` | TypeScript types |
| `lib/format.ts` | INR currency formatting |
| `components/Header.tsx` | Page header |
| `components/StatCard.tsx` | Budget tracker card |
| `components/FilterBar.tsx` | Search input and tier buttons |
| `components/SponsorGrid.tsx` | Card grid, skeletons, empty states |
| `components/SponsorCard.tsx` | Individual sponsor card |
| `components/SponsorDashboard.tsx` | State, filtering, data loading |

## Sponsor Data

Each entry in `data/sponsors.json` follows this shape:

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique identifier |
| `name` | string | Sponsor name |
| `industry` | string | Business category |
| `tier` | string | `platinum`, `gold`, `silver`, or `in-kind` |
| `amount` | number | Funding amount in INR |

## Tier Filters

| Button | Shows |
|--------|-------|
| All | Every sponsor |
| Platinum | Platinum tier only |
| Gold | Gold tier only |
| Silver | Silver tier only |

In-kind sponsors appear only when All is selected.

## Theming

Colors and typography are defined in `tailwind.config.ts`. Update tokens there to change the look across the app. Components use utility classes such as `bg-surface`, `text-accent`, and `border-border` rather than hard-coded values.
