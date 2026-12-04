import nuxtEslintConfig from "./.nuxt/eslint.config.mjs"
import customConfig from "@lttr/nuxt-config-eslint"
import baselineJs from "eslint-plugin-baseline-js"
import esX from "eslint-plugin-es-x"
import css from "@eslint/css"
import oxlint from "eslint-plugin-oxlint"
import { mergeProcessors } from "eslint-merge-processors"
import processorVueBlocks from "eslint-processor-vue-blocks"

// CSS baseline config (reused for standalone and Vue style blocks)
const cssRules = {
  "css/use-baseline": ["error", { available: "widely" }],
}

export default [
  // Global ignores - exclude standalone CSS from JS/Vue rules
  { ignores: ["**/*.css"] },

  // CSS baseline - standalone files
  {
    name: "css-baseline",
    files: ["**/*.css"],
    plugins: { css },
    language: "css/css",
    rules: cssRules,
  },

  // CSS baseline - Vue SFC <style> blocks (virtual files)
  {
    name: "vue-css-baseline",
    files: ["**/*.vue/*.css"],
    plugins: { css },
    language: "css/css",
    rules: cssRules,
  },

  // Nuxt + custom configs for JS/Vue
  // eslint-disable-next-line baseline-js/use-baseline -- config file runs in Node
  ...(await nuxtEslintConfig(
    customConfig,

    // JS baseline - register plugins
    { plugins: { "baseline-js": baselineJs, "es-x": esX } },
    // Baseline rule for all JS/TS/Vue
    {
      files: ["**/*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,vue}"],
      rules: {
        "baseline-js/use-baseline": ["error", { available: "widely" }],
        // Explicitly ban Iterator helpers (ES2025, not widely available)
        "es-x/no-iterator-prototype-map": "error",
        "es-x/no-iterator-prototype-filter": "error",
        "es-x/no-iterator-prototype-flatmap": "error",
        "es-x/no-iterator-prototype-foreach": "error",
        "es-x/no-iterator-prototype-reduce": "error",
        "es-x/no-iterator-prototype-take": "error",
        "es-x/no-iterator-prototype-drop": "error",
        "es-x/no-iterator-prototype-toarray": "error",
      },
    },

    {
      files: ["**/*.vue"],
      processor: mergeProcessors([
        "vue/.vue",
        processorVueBlocks({
          styles: true,
          script: false,
          template: false,
        }),
      ]),
    },
  )),

  // Last, so it turns off every rule oxlint already enforces.
  // eslint-disable-next-line baseline-js/use-baseline -- config file runs in Node
  ...(await oxlint.buildFromConfigFile("../vite.config.ts")),
]
