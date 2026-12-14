# Dependency update 2026-W51

Preflight: no open dependency PR. #39 and #40 are only run-note PRs for the skipped weeks W48 and W49. W50 (c5fcccf) is on master.

Scan: 13 outdated, 9 in scope, 1 major, 4 out of scope. vite-plus 1.10.0 is out.

Bumped, the whole Nuxt group plus the three-row toolchain set:

- vite-plus 1.9.0 → 1.10.0, `vite` catalog alias core 8.4.0 → 8.4.2000, rolldown 1.3.4 → 1.4.0 (`vp toolchain`: vite 8.4.2, rolldown 1.4.0, vitest 5.1.2 unchanged). `vp migrate` found nothing to change. The workspace comment's version numbers are updated to match.
- vue-router 5.6.1 → 5.7.1, @nuxtjs/seo 6.1.0 → 6.2.0. nuxt 4.7.1, vue 3.5.47 and the @nuxt/* modules were already at latest.
- vue-tsc 3.3.14 → 3.4.1, which core 8.4.2000 unblocks: its peer is now `^3.2.0`, so last week's deferral no longer applies.
- @types/node 26.6.11 → 26.6.12, eslint 10.16.0 → 10.17.0, eslint-plugin-oxlint 1.96.0 → 1.97.0 (matches oxlint 1.97.0 in vite-plus 1.10), fallow 3.53.0 → 3.57.0.

Code change (commit 2): the newer oxlint in vite-plus 1.10 reports Nuxt's long-deprecated `createError({ statusCode, statusMessage })`. `throwPageError` now passes `status`/`statusText`; Nuxt 4.7.1's runtime maps both ways.

Deferred:

- @sentry/nuxt 11.23.0 → 11.27.0: 11.24 deprecates `sourcemaps.disable`, and oxlint fails the gate on our `disable: true`. The replacement (`upload: false, injectDebugIds: false`) is not equivalent: the module then registers sentry-vite-plugin and sentry-rollup-plugin on every build and tries to create a release. That showed up in a local build. Dropped (1 drop); the maintainer has to decide what the build should do.
- typescript 6.0.3 → 7.0.2 (major): same reason as W50. vue-tsc, typescript-eslint and nuxi typecheck need the classic JS API. It needs its own migration run.

Reported, not touched: rolldown 1.5.0 (pin follows vite-plus, which bundles 1.4.0), pnpm 12.29.0 (`packageManager`).

DELETE-WHEN: `vite@*: "catalog:"` override ("Nuxt ships vite-plus compat") is not satisfied: @nuxt/vite-builder 4.7.1 is still latest and still declares `vite: ^8.4.0`.

Hoist skew: h3 1.15.11 / 2.1.1, tsconfig paths → 1.15.11 = hoisted root. ofetch 1.5.1 / 2.0.0-alpha.3; root and `web/` both resolve 1.5.1. Root `node_modules/vite` is vite-plus-core 8.4.2000, and no upstream vite 7 is in the lockfile.

New: rolldown 1.3.4 stays installed next to 1.4.0. `@nuxt/nitro-v3-server@4.7.1` has a hard `rolldown: ~1.3.4` dependency, so our nuxt's nitro-v3-server resolves 1.3.4, while nuxt, @nuxt/kit and @nuxt/vite-builder resolve 1.4.0. It was invisible while the pin was 1.3.4. `vp run build` succeeds. This is the same shape the routine warns about. It needs an ISSUE comment if it ever bites, and goes away when Nuxt widens that range.

Pre-existing, unrelated: unmet peer `@vitejs/devtools` (0.8.3 vs `vite-plugin-vue-devtools@9.0.0-rc.4` wanting ^0.7.6). eslint@9.39.5 (deprecated) via `@lttr/nuxt-config-eslint`. "@nuxtjs/seo skills awaiting approval".

Outcome: `vp run check:all` green, `vp run build` succeeds locally.
