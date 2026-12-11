// @ts-check
import { defineConfig, fontProviders } from "astro/config";
import icon from "astro-icon";
import cloudflareAdapter from "@astrojs/cloudflare";

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
    site: "https://me.zhc.es/",
    trailingSlash: "ignore",
    compressHTML: true,
    integrations: [icon()],
    outDir: "./dist",
    fonts: [
        {
            provider: fontProviders.fontsource(),
            name: "Inter Tight",
            cssVariable: "--font-inter",
        },
    ],
    vite: {
        optimizeDeps: {
            include: ["astro/assets/services/noop", "astro/logger/json"],
        },

        plugins: [tailwindcss()],
    },
    redirects: {
        "/projects/": "/#projects",
        "/designs/": "/#designs",
    },
    adapter: cloudflareAdapter({
        prerenderEnvironment: "node",
        imageService: "passthrough",
    }),
});
