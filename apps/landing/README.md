# Pyxis Landing Page (`@pyxis/landing`)

Landing page for Pyxis, the company behind [Tu Parrilla](https://tu-parrilla.cl).
Tu Parrilla goes first; Pyxis Labs (custom software for companies) is a short
section below it.

## Page structure

`app/page.tsx` composes, in order: `Header` → `Hero` (Tu Parrilla, with the link
to its site) → `Labs` (pitch, contact and `LabsCase`) → `Team` → `Footer`. All
copy, in Spanish and English, lives in `lib/i18n/dictionary.ts`. The page title
and description live in `app/layout.tsx`, `app/opengraph-image.tsx` and
`components/OrganizationJsonLd.tsx`: change them together with the hero.

## Local development

This app lives in the `monorepo-pyxis` workspace. Install once from the repo
root, then run it from the root or from this folder:

```bash
npm install                            # at the repo root
npm run dev -- --filter=@pyxis/landing # from the root, via turbo
# or, inside apps/landing:
npm run dev
```

Open http://localhost:3000.

## Tests

```bash
npm test     # inside apps/landing (or `npm test` at the root for every app)
npm run lint
```

## Deploying to Vercel

The Vercel project points at this folder:

1. **Settings → Build and Deployment → Root Directory**: `apps/landing`.
2. Framework Preset is auto-detected as **Next.js**; leave the build and
   install commands at their defaults (Vercel installs from the repo root
   because it detects the npm workspace).

The page is fully static (no environment variables, no API routes, no database) —
every call to action is a plain link, so there is nothing to configure beyond the root directory.

## Team photos and bios

Photos live in `public/team/` and are rendered with `next/image` in
`components/Team.tsx`. Clicking a name expands a card with the bio and
experience, which live in `lib/i18n/dictionary.ts` under `team.members[*]`.

## Space / constellation theme

Type: `Geist` (display and body), `Instrument Serif` italic for the one accented
phrase in each headline (`components/ui/Emphasis.tsx`) and `Geist Mono` for the
small labels. All three load through `next/font/google` in `app/layout.tsx`.

- `components/PyxisCompass.tsx` — the animated Pyxis mark: a brass dial with a
  settling north needle and the four stars of Pyxis (the constellation of the
  mariner's compass). Below 48px it thickens its strokes and drops the
  constellation lines; `app/icon.tsx` and `app/opengraph-image.tsx` carry static
  versions of the same mark.
- `components/PageBackdrop.tsx` — fixed layer behind the whole page: three
  drifting nebula clouds (CSS, `app/globals.css`) plus the starfield.
- `components/ParticleField.tsx` — DPR-aware starfield with depth: near stars are
  larger, brighter, drift faster and parallax against the scroll; rare shooting
  stars.
- `components/ui/SpotlightCard.tsx` — the glass panel used by the team
  card: hairline border, top light catch and a brass spotlight that
  follows the cursor.

## Contact

The hero links to Tu Parrilla (`PARRILLA_URL` in `components/Hero.tsx`). The
header's "Hablemos" and Labs' "Escríbenos" are real `mailto:` links whose plain
click opens `components/ContactDialog.tsx` (state in
`lib/contact/ContactContext.tsx`) with Vicente's Cal.com link (`SCHEDULE_URL` in
`components/ui/ScheduleButton.tsx`), the address with a Copy button and a Gmail
compose link, because `mailto:` alone does nothing on machines without a default
mail client.

## Labs content

`components/LabsCase.tsx` is the anonymised case note (B2B office-supplies
distributor). Its copy lives in `lib/i18n/dictionary.ts` under `labs.case`.

## Site plumbing

`app/not-found.tsx` (branded 404), `app/icon.svg` + `app/icon.tsx` (favicon),
`app/apple-icon.tsx` (home-screen icon), `app/robots.ts`, `app/sitemap.ts`
and `components/OrganizationJsonLd.tsx` (schema.org Organization). The
language choice persists in `localStorage` under `pyxis-lang`; the header
highlights the section on screen via `lib/useActiveSection.ts`.

All animations respect `prefers-reduced-motion`.
