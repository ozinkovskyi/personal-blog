import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import rss from "@astrojs/rss";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://blog.example.com",
  integrations: [mdx(), sitemap(), tailwind()],
  markdown: {
    shikiConfig: { theme: "github-dark-dimmed" },
  },
  build: {
    inlineStylesheets: "auto",
  },
});
