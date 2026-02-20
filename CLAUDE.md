# Portfolio Project Rules

## Tech Stack
- Next.js 15 (App Router) + TypeScript
- Tailwind CSS v4 — use CSS-first config with `@theme` in globals.css, NOT tailwind.config.ts
- Framer Motion for animations
- @formspree/react for contact form
- react-calendly for booking widget

## Coding Conventions
- Never hardcode content strings in components — all text lives in `src/data/content.ts`
- All data structures must have TypeScript interfaces in `src/types/index.ts`
- Use `"use client"` directive only on components that need interactivity (animations, forms, state)
- Load Calendly with `next/dynamic` + `ssr: false` to avoid hydration issues
- Wrap sections in `FadeIn` component for scroll-triggered animations
- Respect `prefers-reduced-motion` in all animations

## Design System
- Stripe-inspired aesthetic
- Colors: #635BFF (indigo), #0A2540 (navy), #00D4AA (teal CTA), #FF6B35 (orange accent), #F6F9FC (light bg), #425466 (muted text)
- Typography: Inter via next/font/google
- Animations: fade-up/slide-in on scroll, stat counters, card hover lifts with glow

## File Organization
- `src/components/ui/` — reusable primitives (Button, Badge, Card, etc.)
- `src/components/layout/` — Navbar, Footer
- `src/components/sections/` — page sections (Hero, About, Portfolio, etc.)
- `src/components/animations/` — animation wrappers (FadeIn, GradientBackground)
- `src/data/` — content data
- `src/types/` — TypeScript interfaces
