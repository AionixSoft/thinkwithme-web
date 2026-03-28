# ThinkWithMe Web

Landing page, documentation, and subscription management for [ThinkWithMe](https://github.com/AionixSoft/ThinkWithMe) — an AI-powered voice assistant for Windows.

## Tech Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build |
| `npm run start` | Serve production build |
| `npm run lint` | Run ESLint |

## Deployment

Deployed to **Vercel** via GitHub Actions on push to `main`.

Required repo secrets:
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

## Project Structure

```
src/
  app/
    page.tsx            # Landing page
    layout.tsx          # Root layout + SEO meta
    sitemap.ts          # Auto-generated sitemap
    not-found.tsx       # Custom 404
    icon.svg            # Favicon
    opengraph-image.tsx # Auto-generated OG image
  components/
    nav.tsx             # Navigation bar
    hero.tsx            # Hero section
    features.tsx        # Feature grid
    pricing.tsx         # Pricing comparison
    changelog.tsx       # Release timeline
    tutorials.tsx       # Video tutorial cards
    footer.tsx          # Footer
```

## License

Proprietary. All rights reserved.
