# AGENTS.md

## Project Overview

This is a portfolio site project. We take exported Webflow ZIP files (HTML/CSS/JS) and convert them to Next.js pages served via Vercel. The goal is fast delivery, not architectural perfection.

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Deployment**: Vercel (SSG/static)
- **Source**: Webflow code export (HTML + CSS + JS)
- **Fonts**: Loaded via `next/font/google`
- **Styling**: Webflow's original CSS preserved + Tailwind for new components

## Conversion Workflow

When I provide a Webflow export:

1. **Extract ZIP** into the project
2. **Import CSS** files in `layout.tsx` (normalize → webflow → project)
3. **Parse HTML** with cheerio, render with html-react-parser or convert to JSX
4. **Replace** `<img>` → `next/image`, `<a>` → `next/link`
5. **Load** webflow.js via `next/script strategy="lazyOnload"`
6. **Clean** Webflow tracking attributes and badge
7. **Deploy** to Vercel

## File Structure

```
app/
├── layout.tsx          # Root layout with CSS imports
├── page.tsx            # Landing page (portfolio grid)
├── fonts.ts            # Font configuration
├── projects/
│   └── [slug]/
│       └── page.tsx    # Individual converted Webflow page
├── components/         # Shared components
styles/
├── normalize.css       # From Webflow export
├── webflow.css         # Purged Webflow base styles
└── *.webflow.css       # Project-specific Webflow styles
public/
├── images/             # Optimized WebP images from Webflow export
└── js/
    └── webflow.js      # Webflow runtime (loaded lazy)
```

## Build & Deploy

```bash
npm run build           # Static build
npx vercel              # Deploy
```

## Common Issues

- **`window is not defined`**: Wrap Webflow JS init in `useEffect` or check `typeof window`
- **Images 404 on Vercel**: Add domains to `next.config.js` `remotePatterns`
- **CSS not applying**: Check import order in layout.tsx
- **Webflow interactions broken**: Re-init with `window.Webflow.ready()` in useEffect
