# Notes

## Items 1 + 2 (2026-12-04)

`@nuxtjs/seo` 5.3.16 → 6.1.0 (robots 7.1, sitemap 9.3, og-image 7.3, schema.org
7.1, seo-utils 9.1, site-config 5.1, link-checker 6.0). `aiReady: false`,
`skewProtection: false`; `/llms.txt` stays 404.

Before/after on a production build (`seo-diff/`, `snap.sh`):

- robots.txt, sitemap `<loc>` list and `X-Robots-Tag` headers identical;
  `robots: false` pages still noindex and out of the sitemap. Sitemap lost its
  XSL stylesheet line (cosmetic).
- seo-utils 9 drops the file-derived og:image dimensions once app.vue
  overrides og:image, so app.vue now sets 512×512 itself. `og:image:type`
  is gone; it was wrong on Course pages anyway (inherited `image/png`).
- schema.org 7: Course page WebPage description is now the Course's; the
  Organization node is page-scoped; WebSite lost `publisher` there.
- Robots 7 types the `robots` route rule in nuxt.config files (a numeric value
  fails typecheck), so the two `/// <reference>` lines are gone.

Twitter: `twitterImage` and the Course page's `twitterCard` removed (X falls
back to og:image; seo-utils emits `twitter:card` itself). The one dev warning
left is seo-utils' own `twitter:card`, kept on purpose: it has no OG
equivalent, and without it X may show the small card. To drop it anyway:
`seo: { automaticTwitterTags: false }` (key unverified).

`pnpm` lists `@nuxtjs/seo` "skills" awaiting approval; not approved.

## Icon serverBundle patch: dropped (2026-12-04)

Nitro bundling is ~30 s of an ~8 min deploy (`2126e1d`: image export 205 s,
step #33 94 s, build 67 s, node_modules copy 52 s, install 50 s). Icons are
the wrong place to optimise; the image export is where deploy time goes.
