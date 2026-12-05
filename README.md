# Mohammad Waleed Ahmad — Cyber-Noir Developer Portfolio

A custom-engineered personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **SCSS / CSS Modules** (zero Tailwind CSS), **GSAP** (`ScrollTrigger`, `SplitText`, `@gsap/react`), **Motion for React**, **Three.js / React Three Fiber + GLSL shaders**, and **Lenis** smooth scrolling.

## Installation & Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Verification & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

## Asset Replacement Guide

All personal portraits are centralized in `public/images/profile/` and referenced from `src/data/profile.ts`:

- `public/images/profile/hero-portrait-cutout.png` — Transparent-background cutout portrait used in the Hero section
- `public/images/profile/about-portrait.jpg` — Editorial portrait used in the About section
- `public/images/profile/formal-portrait.jpg` — Secondary formal portrait used in the Experience & Education timeline section

To replace any photograph, overwrite the image file in `public/images/profile/` or update the paths and natural `width`/`height` dimensions in `src/data/profile.ts`.

## Content & Placeholder Customization

All profile copy, project case studies, tech stack categories, and timeline entries live in `src/data/`:

- `src/data/profile.ts` — Identity, links, headline, bio, UAF metadata
- `src/data/projects.ts` — Project case studies (`UG-1 Form Management System`, `AI-Career-Coach`, `PIAIC Web & TypeScript Foundations`)
- `src/data/technologies.ts` — Categorized tech stack
- `src/data/expertise.ts` — Core specialization panels
- `src/data/engineering.ts` — Engineering approach workflow nodes
- `src/data/experience.ts` — Education & Experience timeline (update degree title/dates and LinkedIn work history here)
