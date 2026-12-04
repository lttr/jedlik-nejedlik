export default defineNuxtConfig({
  components: false,

  routeRules: {
    // Identity pages must never be indexed: `robots: false` sets noindex and
    // drops the route from the sitemap.
    "/muj-ucet": { robots: false },
    "/obnova-hesla": { robots: false },
    "/overeni-emailu": { robots: false },
    "/prihlaseni": { robots: false },
    "/registrace": { robots: false },
  },
})
