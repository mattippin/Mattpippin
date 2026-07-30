# Mossbark Autonomous Commerce

Premium, mobile-first ecommerce storefront and AI operations prototype for **Mossbark** — “Better ingredients. Better products. Better lives for pets.”

## Tech stack

- Next.js App Router + TypeScript
- CSS design system with light/dark mode, accessible focus states, responsive layouts
- Static catalog/content data with SEO metadata, JSON-LD schema, sitemap, robots.txt
- Mock API-first autonomous agent endpoints for recommendations, event workflows, approval queues, and search

## Run locally

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000`.

## Production checks

```bash
npm run lint
npm run typecheck
npm run build
npm audit --audit-level=high
```

## Key routes

- `/` — luxury homepage
- `/shop` — advanced filters, smart search, wishlist, compare, recommendations
- `/product` — premium product detail page with subscription discount, reviews, vet notes, FAQ
- `/collections` and `/collections/[slug]`
- `/blog`, `/pet-health-library`
- `/ai-tools` — nutrition assistant, breed advisor, symptom triage disclaimer, and gift finder
- `/ai-command-center`, `/admin` — autonomous commerce operating system concept
- `/checkout`, `/account-dashboard`, `/order-tracking`, `/gift-cards`, `/rewards`, `/affiliate`, `/wholesale`, `/subscriptions`

See `docs/AUTONOMOUS_COMMERCE_OS.md` for the agent architecture, approval gates, integrations, and operating model.
