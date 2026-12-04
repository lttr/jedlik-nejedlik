import { SITE_NAME, SITE_URL } from "./layers/base/shared/utils/site.ts"
import { IGNORED_HOSTNAMES } from "./shared/utils/ignored-hostnames.ts"

// @nuxt/image provider config is build-time. Runtime URL flows separately into
// runtimeConfig.public.directusUrl via NUXT_PUBLIC_DIRECTUS_URL env override.
const DIRECTUS_URL = process.env.NUXT_PUBLIC_DIRECTUS_URL ?? ""

const isProduction = process.env.NODE_ENV === "production"

// Public in every page's source by design and identical across environments,
// so they are hardcoded rather than read from the environment.
const META_PIXEL_ID = "3144448269086284"
const CLARITY_ID = "yhsa8yprqa"

// No `trigger` on purpose: without one, Nuxt Scripts only carries the id into
// the runtime config instead of loading the script on app start. The load gate
// is the consent trigger in each script's client plugin.
//
// `bundle` and `proxy` are off so each vendor is reached from the visitor's
// browser, not self-hosted or relayed through our server — that is what keeps
// "no request before consent" a claim about the browser. Clarity's bundling is
// broken anyway: the build-time fetch returns an empty body.
const scriptsConfig = isProduction
  ? {
      scripts: {
        registry: {
          metaPixel: { id: META_PIXEL_ID, scriptOptions: { bundle: false, proxy: false } },
          clarity: { id: CLARITY_ID, scriptOptions: { bundle: false, proxy: false } },
        },
      },
    }
  : {}

const plausibleModules = isProduction ? ["@nuxtjs/plausible"] : []
const plausibleConfig = isProduction
  ? {
      plausible: {
        ignoredHostnames: IGNORED_HOSTNAMES,
        apiHost: "https://plausible.lttr.cz",
      },
    }
  : {}

export default defineNuxtConfig({
  modules: [
    "@lttr/nuxt-config-postcss",
    "@lttr/nuxt-validated-runtime-config",
    "@nuxt/eslint",
    "@nuxt/fonts",
    "@nuxt/icon",
    "@nuxt/image",
    "@nuxt/scripts",
    ...plausibleModules,
    "@nuxtjs/seo",
    "nuxt-svgo",
    "@dxup/nuxt",
    "@sentry/nuxt/module",
  ],

  // Our own components, composables and utils are imported explicitly, so
  // the source shows where each one comes from. Vue, Nuxt and module-provided
  // APIs stay auto-imported. `components` is normalized per layer, so every
  // layer config repeats `components: false`.
  components: false,

  imports: {
    scan: false,
  },

  devtools: {
    enabled: true,
  },

  css: ["@lttr/puleo", "~/assets/css/main.css", "~/assets/css/landing.css"],

  site: {
    url: SITE_URL,
    name: SITE_NAME,
    description: "Výživa a výchova v propojení",
    defaultLocale: "cs",
  },

  runtimeConfig: {
    // Which payment gateway the shop talks to, and the credentials for it.
    // Placeholders only: the values come from NUXT_GOPAY_* in the
    // environment and are validated at boot (server/runtime-config.schema.ts).
    gopay: {
      env: "",
      goid: "",
      clientId: "",
      clientSecret: "",
    },
    shop: {
      // The Shop Service Account's static Directus token (ADR 0006), from
      // NUXT_SHOP_DIRECTUS_TOKEN. Private: it grants the payment flow's
      // writes, so it must never reach the browser.
      directusToken: "",
    },
    public: {
      coursesPublic: false,
      directusUrl: "",
    },
  },

  // The Live Course thank-you page is reached only through SimpleShop's
  // post-payment redirect. `robots: false` is the one switch that both renders
  // the `noindex` meta tag and keeps the URL out of `sitemap.xml` and
  // `robots.txt`'s allow list; the page's own `useRobotsRule` would do neither.
  routeRules: {
    "/dekujeme-za-objednavku-kurzu": { robots: false },
    "/webinar-generace-alfa": { redirect: { to: "/pro-rodice", statusCode: 301 } },
    "/webinar-deti-pitny-rezim": { redirect: { to: "/pro-rodice", statusCode: 301 } },
  },

  sourcemap: {
    client: "hidden",
  },

  future: {
    compatibilityVersion: 5,
  },

  experimental: {
    componentIslands: true,
    // `$fetch`/`useFetch` are typed from the server routes, and a path or
    // method no route answers is a type error. Both come with
    // compatibilityVersion 5; set here so the intent is on record.
    routeTypedFetch: true,
    staticRoutes: true,
    strictRouteTypes: true,
    typedPages: true,
    typescriptPlugin: true,
    viewTransition: true,
  },

  compatibilityDate: "2026-11-19",

  nitro: {
    // The server runs on the pinned Node, so nothing needs downleveling.
    esbuild: { options: { target: "esnext" } },
  },

  vite: {
    optimizeDeps: {
      include: ["@directus/sdk", "zod"],
    },
  },

  // @nuxtjs/seo 6 installs it by default; nothing here wants /llms.txt or
  // Markdown page variants.
  aiReady: false,

  eslint: {
    config: {
      nuxt: {
        sortConfigKeys: true,
      },
    },
  },

  fonts: {
    families: [
      {
        name: "Poppins",
        weights: ["400", "600", "700"],
      },
    ],
    // Extend @nuxt/fonts metric fallbacks to `font-family: var(...)` (Puleo uses them) to cut font-swap CLS.
    processCSSVariables: true,
  },

  image: {
    domains: [DIRECTUS_URL],
    provider: "directus",
    directus: {
      baseURL: `${DIRECTUS_URL}/assets`,
    },
  },

  lttrConfigPostcss: {
    // Since we're in a monorepo, we need to use the relative path
    filesWithGlobals: ["../node_modules/@lttr/puleo/output/media.css"],
  },

  ogImage: {
    // Nothing calls `defineOgImage`; the og:image tag comes from the static
    // `public/og-image.png` via nuxt-seo-utils (absolutised in app.vue).
    enabled: false,
  },

  ...plausibleConfig,

  ...scriptsConfig,

  sentry: {
    org: "lukas-trumm",
    project: "jedlik-nejedlik",
    // No source-map upload or telemetry: both shell out to sentry.io and add
    // ~17s to every build.
    sourcemaps: { disable: true },
    telemetry: false,
  },

  // Also on by default since @nuxtjs/seo 6; it would poll from every tab.
  skewProtection: false,

  svgo: {
    autoImportPath: "./assets/svgs/",
    // Don't wrap svg files inside module provided icon component
    defaultImport: "component",
  },
})
