# ROHIT.N — Portfolio

Personal portfolio of **Rohit N** — AI Engineer · Data Scientist · Data Engineer · Cloud & MLOps Practitioner.

**Live:** https://rohit-portfolio-rho-gules.vercel.app

## Tech stack

React 19 · TypeScript (strict) · Vite · Tailwind CSS v4 · Framer Motion · React Router · lucide-react

No backend and no API keys are required to build or run.

## Sections

About · Education · Skills · Leadership & Professional Experience · Projects (15 case studies with a flagship capstone) · Certifications · Achievements · Publications · Extracurricular · Contact

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build (outputs dist/)
npm run lint      # eslint
npm run preview   # preview the production build
```

## Project structure

```
src/
  components/   ui · layout · icons · sections (one per homepage section)
  pages/        HomePage · ProjectDetailPage · NotFoundPage
  data/         projects · experience · skills · credentials · content · capstone · site
  hooks/        reduced-motion · active-section · smooth-scroll · scroll-lock · …
  lib/          highlight · accents · utils
  services/     contact (delivery abstraction)
  styles/       global.css (Tailwind v4 theme + design system)
public/
  assets/       certificates · education · experience · leadership · projects · social · …
```

## Contact form delivery (optional)

The contact form runs in a safe placeholder mode by default. To enable real
delivery, copy `.env.example` to `.env` and configure one provider (Formspree
or EmailJS).

## Deployment

Deployed on [Vercel](https://vercel.com). `vercel.json` contains the SPA
rewrite configuration; deploy with `vercel --prod`.
