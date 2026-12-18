import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import { INDEXING } from "./src/consts.ts";

// site MUST match BUSINESS.url in src/consts.ts — drives canonical + sitemap.
// The sitemap is only generated once INDEXING.open is true (see consts.ts).
export default defineConfig({
  site: "https://mhpainting.co",
  // Every page URL ends in "/": matches the sitemap, Cloudflare's default
  // auto-trailing-slash serving, and the URLs Google has already indexed.
  trailingSlash: "always",
  integrations: INDEXING.open ? [sitemap()] : [],
});
