# Inforisen — Frontend Intern Task

Recreation of the Inforisen SMM-panel landing page from the provided Figma design, built to be pixel-accurate at 1920px and fully responsive down to 360px.

## Tech stack

- **Next.js 16** (App Router, static export-friendly, TypeScript)
- **Tailwind CSS v4** with design tokens from the Figma file (`#FF8A3D`, `#231F20`, `#8F542E`, `#F7F2F2`, `#D2D2D2`)
- **Motion** (Framer Motion) for scroll reveals, springs, parallax and interactive states
- Fonts self-hosted with Fontsource: Geist, Geist Mono, Inter, Poetsen One

## Features

- 20 sections matching the design: hero, stats counter, services, steps, payment methods, key features, story, advantages, who-can-benefit, affiliate, ratings, testimonials, countries, FAQ, blog, payment gateways and footer
- **Responsive** layouts for mobile, tablet, laptop and desktop (mobile menu, stacked timelines, swipeable feature slider)
- **Interactions**
  - Platform tabs in "SMM Panel Services" with an animated active pill and swapping illustration
  - Accessible accordions (FAQ and "Who can benefit") with `aria-expanded` / `aria-controls`
  - Auto-playing, draggable testimonial carousel with a clickable progress bar
  - Count-up statistics, 3D tilt cards, hover glows, magnetic-style button lifts
- **Animations**: staggered scroll reveals, hero entrance choreography, floating 3D icons, parallax backgrounds, twinkling stars, timeline draw-in, footer wordmark rise
- Respects `prefers-reduced-motion`
- All design assets exported from Figma and optimised to WebP (≈180 MB of source PNGs → ≈4 MB)

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Project structure

```
src/
  app/            layout, global styles and tokens, page composition
  components/     one component per section + shared pieces
                  (SectionHeading, Accordion, TiltCard, motion helpers)
public/img/       optimised assets exported from the Figma file
```

## Deploy

Push to GitHub and import the repository on [vercel.com/new](https://vercel.com/new). No environment variables are needed.
# inforisen-task
