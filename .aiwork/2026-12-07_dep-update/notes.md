# Dependency update 2026-W50

Preflight: no open `claude/deps-*` PR. #38 (W47) merged 2026-12-02, which ends the two skipped weeks (#39, #40).

Scan (`vp install` already up to date): 4 outdated, 3 in scope, 1 major, 1 out of scope.

Bumped: @nuxt/icon 2.6.4 → 2.6.5 (patch). It is the only Nuxt-group row behind latest, so the group still moves as one: nuxt 4.7.1, vue 3.5.47, vue-router 5.6.1 and vite-plus 1.9.0 are already at latest.

Deferred:

- vue-tsc 3.3.14 → 3.4.x: `@voidzero-dev/vite-plus-core@8.4.0` peers `vue-tsc: ~3.2.0 || ~3.3.0`, and the bump made `pnpm peers check` fail. Dropped, not worked around. It moves when a vite-plus release widens that peer.
- typescript 6.0.3 → 7.0.2 (major): 7.x ships the native compiler. Its `exports` give no `lib/tsc` and no classic JS API. vue-tsc resolves `typescript/lib/tsc`, and supports TS 7 only through aliasing `typescript` to `@typescript/typescript6` (vue-tsc 3.3.8 changelog; `packages/tsc/index.ts` `resolveTscPath`). typescript-eslint and nuxi typecheck depend on the same JS API. This needs its own migration run.

Reported, not touched: rolldown 1.3.4 → 1.4.0 (three-row exact-pin set; vite-plus 1.9.0, the latest, bundles rolldown 1.3.4).

DELETE-WHEN: `vite@*: "catalog:"` override ("Nuxt ships vite-plus compat") is not satisfied. @nuxt/vite-builder 4.7.1 (latest) still declares `vite: ^8.4.0` as a dependency.

Hoist skew: h3 1.15.11 / 2.0.8, tsconfig paths → 1.15.11 = hoisted root. ofetch 1.5.1 / 2.0.0-alpha.3 (the alpha via @nuxt/nitro-v3-server); root and `web/` both resolve 1.5.1. Upstream vite 7.3.2 is no longer in the tree; root `node_modules/vite` is vite-plus-core 8.4.0.

Pre-existing, unrelated to this run: unmet peer `@vitejs/devtools` (0.8.3 installed, `vite-plugin-vue-devtools@9.0.0-rc.4` wants ^0.7.6). pnpm reports "@nuxtjs/seo skills awaiting approval" (the package's `skills` field vs. `permissions` in pnpm-workspace.yaml).

Outcome: `vp run check:all` green.
