// @ts-check
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, fontProviders } from "astro/config"
import emoji from "remark-emoji"

// https://astro.build/config
export default defineConfig({
  site: "https://kukjinjang.com",
  integrations: [
    react(),
    sitemap(), // https://docs.astro.build/en/guides/integrations-guide/sitemap/
  ],
  markdown: {
    remarkPlugins: [
      [emoji, { accessible: true }], // https://github.com/rhysd/remark-emoji
    ],
  },
  fonts: [
    {
      provider: fontProviders.npm({ remote: false }),
      name: "Inter Variable",
      cssVariable: "--font-inter",
      styles: ["normal"],
      fallbacks: ["sans-serif"],
      options: {
        package: "@fontsource-variable/inter",
      },
    },
    {
      provider: fontProviders.npm({ remote: false }),
      name: "Roboto Variable",
      cssVariable: "--font-roboto",
      styles: ["normal", "italic"],
      fallbacks: ["sans-serif"],
      options: {
        package: "@fontsource-variable/roboto",
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
})
