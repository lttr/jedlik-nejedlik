# Stack upgrade follow-ups

The 2026-12-04 stack upgrade (pnpm 12, Vite+ 1.9, Nuxt 4.7, TS 6, devtools 4,
VueUse explicit imports, ESLint behind oxlint) is on master. What it left open,
in order:

## 1. `@nuxtjs/seo` 5.3.16 → 6

A wide major: robots 7, sitemap 9, og-image 7, schema.org 7, seo-utils 9,
site-config 5, link-checker 6. v6 also turns on AI Ready and Skew Protection by
default; turn both off unless there is a reason to want them.
Release notes: https://nuxtseo.com/docs/nuxt-seo/releases/v6

- Verify by diffing `robots.txt`, `sitemap.xml` and the head tags of a few
  pages (`/`, `/kurzy/<slug>`, `/dekujeme-za-objednavku-kurzu`, which has
  `robots: false`) on a production build, before and after.
- `web/layers/auth/nuxt.config.ts` and `web/layers/shop/nuxt.config.ts` carry a
  `/// <reference>` to `.nuxt/types/nuxt-robots-nitro.d.ts` with an oxlint
  disable. Check whether robots 7 types the `robots` route rule for
  nuxt.config files, so both can go.

## 2. unhead `twitter:*` deprecation warnings (same session as 1)

Dev console warns that `twitter:*` meta is deprecated. Set in
`web/app/app.vue` (`twitterImage`) and `web/layers/shop/app/pages/kurzy/[slug].vue`
(`twitterCard: "summary_large_image"`, `twitterImage`). Dropping `twitterCard`
may shrink link previews on X; decide with that in mind.

## 3. Native runtime-config validation (own task)

Replace `@lttr/nuxt-validated-runtime-config` with Nuxt 4.7's Standard Schema
values in `runtimeConfig`. Read `.aiwork/2026-11-12_native-runtime-config-schema/notes.md`
first: on 2026-11-12 native validation did not cover refinements, transforms
or cross-field rules. Check whether the 4.7 release changed that before
building anything; if not, this stays a no and the decision goes into that
notes file. Schema now lives in
`web/server/runtime-config.schema.ts`; the GoPay rule spans fields, so it
needs one schema for the whole `gopay` object. Boot-test: missing credentials,
`mock` in production, valid sandbox.

## 4. Test layout (later, own task)

One Nuxt component test and one e2e smoke on a production build: `/`,
`/kurzy`, `/prihlaseni`, `/api/courses`, `/api/health` → 200, a routeRules
redirect → 301, an unknown page → 404.

## Open question for Lukas

An uncommitted edit nobody claimed appeared in `web/nuxt.config.ts` during the
upgrade and then vanished: `icon.serverBundle: { externalizeIconsJson: true }`.
The diff is `icon-serverbundle.patch` in this folder. Apply it or drop it?
