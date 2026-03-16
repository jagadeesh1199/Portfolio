# Jagadeesh Harinarayanan — Portfolio

A modern, animated portfolio website built with Next.js, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Deployment**: Vercel

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

### 3. Build for production

```bash
npm run build
```

---

## Deploying to Vercel

### Option A — Vercel CLI (Recommended)

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts. Vercel will auto-detect Next.js and deploy.

### Option B — GitHub Integration

1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) → **New Project**.
3. Import your GitHub repo.
4. Vercel auto-detects Next.js — click **Deploy**.
5. Your site is live at `https://your-project.vercel.app`.

---

## Customization

All content lives in `app/data/portfolio.ts`. Edit that file to update:
- Stats counters
- Skills
- Work experience
- Projects
- Education

Styles and colors are defined via Tailwind config (`tailwind.config.ts`) and CSS variables in `app/globals.css`.

---

## Features

- ✅ Animated data-network hero canvas
- ✅ Scroll-triggered reveal animations (Framer Motion)
- ✅ Glassmorphism UI cards
- ✅ Animated stat counters
- ✅ Expandable experience timeline
- ✅ Interactive project cards with hover effects
- ✅ Fully responsive (mobile-first)
- ✅ Dark mode by default
- ✅ Smooth scroll navigation
