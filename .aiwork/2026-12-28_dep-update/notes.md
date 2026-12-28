# Dependency update 2026-W53

Stopped at preflight: dependency PR #43 (`deps: safe batch 2026-W51`, branch
`claude/pensive-tesla-d78opc`) is still open. Per the routine, an open deps PR
is not rebased, superseded or closed, so nothing was bumped. This is the second
skipped run in a row because of #43 (W52 is PR #45).

The scan did run, read-only, against `master` (17 in scope, 4 report-only).
Release notes were not read. Newer than what #43 carries:

- Majors: @directus/sdk 28.0.0, fallow 4.0.1, @lttr/nuxt-config-eslint 0.5.0
  (0.x), typescript 7.1.2 (#43 defers 7.x)
- Toolchain set: vite-plus 1.12.0 (#43 has 1.10.0)
- Others: vue 3.5.48, vue-router 5.7.7, vue-tsc 3.4.5, @nuxtjs/seo 6.2.1,
  @nuxt/scripts 1.4.1, @nuxt/devtools 4.4.0, eslint-plugin-oxlint 1.99.0,
  @dxup/nuxt 0.5.13, eslint-plugin-baseline-js 0.7.8, @iconify-json/uil 1.2.4
- @sentry/nuxt 11.29.0: #43 dropped this bump and asks for a decision on
  `sourcemaps.disable`

Outcome: nothing changed. The next run proceeds once #43 is merged or closed.
