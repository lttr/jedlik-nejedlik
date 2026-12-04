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

// nuxt-seo-utils emits `public/og-image.png` as a relative URL, which crawlers
// reject, and drops its dimensions once overridden. No type: a Course page
// would inherit it for its cover.
const ogImage = new URL("/og-image.png", SITE_URL).href

useSeoMeta({ ogImage, ogImageWidth: 512, ogImageHeight: 512 })
</script>
