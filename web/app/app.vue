<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <!-- Mounted here, above the layouts, so one instance covers them both.
       Client-only because its state lives in localStorage: a server-rendered
       bar would hydration-mismatch for everyone who already decided. -->
  <ClientOnly>
    <CookieConsentBar />
  </ClientOnly>
</template>

<script lang="ts" setup>
import { SITE_URL } from "#layers/base/shared/utils/site"

import CookieConsentBar from "./components/CookieConsentBar.vue"

// nuxt-og-image is off (nuxt.config) and it was what made og:image absolute.
// nuxt-seo-utils emits the static `public/og-image.png` relative, which
// crawlers reject, so set the absolute one here. Its dimensions too: since
// nuxt-seo-utils 9 an overridden og:image drops the ones it read from the file.
// No type, which a Course page would inherit for its own cover.
const ogImage = new URL("/og-image.png", SITE_URL).href

useSeoMeta({ ogImage, ogImageWidth: 512, ogImageHeight: 512 })
</script>
