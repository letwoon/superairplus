# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

- `pnpm dev`: dev server at http://localhost:3000
- `pnpm build && pnpm start`: production build and serve
- There is no lint or test setup. `pnpm exec tsc --noEmit` type-checks; `pnpm build` is the main correctness check.

Use pnpm (`pnpm-lock.yaml`), not npm or yarn.

## Stack

Next.js 16 (App Router), React 19, TypeScript 7, Tailwind CSS v4. Per AGENTS.md, read `node_modules/next/dist/docs/` before using Next.js APIs, because they may differ from what you expect.

## Architecture

This is a single-page marketing site for an air-conditioning contractor in Johor, Malaysia.

- `lib/company.ts` holds business data: contact details, phone/map links, `whatsappHref(message)`, `services` (id + image), `brands`, `projects`.
- `lib/i18n.ts` holds all page copy in two languages: English (`en`, the default) and Simplified Chinese (`zh`). `zh` is typed as `Dictionary`, so a missing translation is a type error. Change copy here, not in JSX, and update both languages.
- Routing: everything is under `app/[lang]` (`en`, `zh`; `dynamicParams = false`). `proxy.ts` rewrites `/` to `/en` so English has no URL prefix, and redirects `/en` to `/`. Chinese is at `/zh`.
- `app/[lang]/page.tsx` is the whole page as one server component: sticky single-row header (with an EN/中文 language switch link), hero (text + framed photo on desktop, photo background on mobile) with wave divider, highlight cards, services, brands, projects, a dark footer that doubles as the contact section, and a mobile-only floating WhatsApp button. Anchor targets: `#services`, `#brands`, `#projects`, `#contact`. The shared class strings `wrap` (container) and `pill` (rounded button) are defined at the top of the file.
- `app/motion.tsx` is the only client component. It wraps `motion/react` in `Reveal`, `RevealList`/`RevealItem` and `HeroText`/`HeroLine`/`HeroImage` so `page.tsx` can stay a server component. `MotionProvider` in the layout sets `reducedMotion="user"`. Add new animations there, not in `page.tsx`.
- `app/[lang]/layout.tsx` is the root layout. It sets `<html lang>` and per-language metadata, and loads self-hosted fonts through `@fontsource` (Inter for body, Montserrat for display) and sets the metadata.
- `app/globals.css` uses Tailwind v4 CSS-first config. There is no `tailwind.config.js`; theme tokens live in `@theme` (`brand` red, `brand-dark`, `blush` light tint, `gold`, `ink`, `mist`, `font-display`). Use these tokens instead of raw hex values.
- Images live in `public/`. Brand logos are at `public/brands/<file>.png`, keyed by `brands[].file`. Photos are in `public/photos/`. All images go through `next/image` with `fill` and explicit `sizes`.
- Path alias: `@/*` points to the repo root.

## Open content issues (from README)

- Company name conflict: SSM registration says "Engineering Sdn Bhd", but the logo says "Trading".
- The "20+ years" claim and permission to name each project or show brand logos still need client confirmation.
- Some photos are low resolution and should be replaced with the originals.
