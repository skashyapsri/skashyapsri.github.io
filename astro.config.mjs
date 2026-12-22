import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://skashyapsri.github.io",
  integrations: [react(), sitemap({ filter: (page) => !page.endsWith("/resume/") })],
});
