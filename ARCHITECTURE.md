# GLAMGO — Architecture

## Build plan (each step ships working code; nothing here is skipped)

1. **Foundation** ✅ this step — scaffold, design tokens, fonts, types, Firebase
   client, i18n (EN/HE + RTL), toast system, auth context, base UI primitives.
2. Authentication — splash, login, register, forgot password, Google, phone UI.
3. Landing page (logged-out marketing site) — hero, benefits, how it works,
   testimonials, stats, become-a-provider, FAQ, footer.
4. Home + Search — hero search, categories, nearby professional cards, filters,
   sort, instant search.
5. Professional profile — gallery, about, certificates, services, reviews,
   booking entry point.
6. Booking flow — service → date/time → address → notes/promo → mock payment →
   confirmation → live status tracker.
7. Customer dashboard — bookings, favorites, wallet, coupons, notifications,
   payment methods, profile/settings.
8. Provider dashboard — availability, today/upcoming bookings, accept/reject,
   calendar, revenue, customer history, profile/gallery/hours/services mgmt.
9. Provider application (public onboarding) flow.
10. Admin panel — analytics, users, providers, bookings, revenue, categories,
    reviews, coupons, settings, approve/reject/suspend actions.
11. Realtime wiring — Firestore listeners connecting customer ⇄ provider ⇄
    admin live states; in-app notification center.
12. Polish pass — SEO metadata per route, accessibility audit, mobile bottom
    nav / desktop sticky nav, performance pass, Vercel deploy checklist.

## Folder map

```
src/
  app/
    page.tsx                      Root splash → routes into (main) or (auth)
    (auth)/                       Customer auth: /login /register /forgot-password
    (main)/                       Customer app shell (sticky nav / bottom nav)
      home/                       /home
      search/                     /search
      professional/[id]/          /professional/:id
      booking/[id]/               /booking/:id  (service being booked)
      checkout/                   /checkout
      dashboard/                  /dashboard/* (bookings, favorites, wallet, ...)
    provider/
      (auth)/                     /provider/login, /provider/apply
      dashboard/                  /provider/dashboard/*
    admin/
      (auth)/                     /admin/login
      dashboard/                  /admin/dashboard/*
  components/
    ui/                           Design-system primitives (Button, Card, Badge, ...)
    layout/                       Navbar, BottomNav, Sidebar, Footer
    home/ search/ professional/ booking/ dashboard/ provider/ admin/ auth/ shared/
  context/                        LocaleContext, AuthContext, ToastContext, ...
  lib/                            firebase.ts, utils.ts, constants.ts, dictionary.ts
  hooks/                          Custom hooks (useBookings, useProviders, ...)
  data/                           Realistic demo/seed data used until Firestore is populated
  types/                          Shared TypeScript domain types
```

## Design tokens (Luxury Black & Gold)

Defined once in `src/app/globals.css` under `@theme inline`, consumed as CSS
variables (`var(--color-gold)`, etc.) so every component — Tailwind class or
inline style — reads from the same source of truth.

| Token | Hex |
|---|---|
| Background | `#0B0B0F` |
| Card | `#15161C` |
| Secondary | `#1D1E26` |
| Gold | `#D4AF37` |
| Gold Light | `#F5E7B2` |
| White | `#F8F8F8` |
| Gray | `#A1A1AA` |
| Green (success) | `#3ECF8E` |
| Red (danger) | `#EF5B5B` |

Fonts: **Fraunces** (display, used sparingly for headlines/wordmark) +
**Manrope** (UI/body), loaded via `next/font/google` in `src/app/fonts.ts`.

## i18n / RTL

`LocaleContext` stores the active locale (`en` | `he`) in `localStorage`,
flips `<html dir>` between `ltr`/`rtl`, and exposes `t(key)` reading from
`src/lib/dictionary.ts`. Every new string added in later steps goes into that
dictionary under both `en` and `he`.

## Firebase

`src/lib/firebase.ts` initializes Auth, Firestore, and Storage from
`NEXT_PUBLIC_FIREBASE_*` env vars (see `.env.local.example`). Until you supply
real credentials, `isFirebaseConfigured` is `false` and auth/write actions
throw a clear error instead of crashing — the UI itself renders fully with
demo data from `src/data/`.

## Getting started

```bash
npm install
cp .env.local.example .env.local   # then fill in your Firebase project keys
npm run dev
```
