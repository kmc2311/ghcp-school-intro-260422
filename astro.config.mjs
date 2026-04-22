import tailwind from "@astrojs/tailwind";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://kmc2311.github.io",
  base: "/ghcp-school-intro-260422",
  output: "static",
  integrations: [tailwind()],
});