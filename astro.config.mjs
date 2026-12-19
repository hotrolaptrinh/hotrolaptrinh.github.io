// @ts-check

import mdx from '@astrojs/mdx';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://hotrolaptrinh.github.io",
  base: "/",
  integrations: [
    mdx(),
    sitemap({
      serialize(item) {
        const url = new URL(item.url).pathname;
        item.lastmod = new Date().toISOString(); // tự động theo lần build/deploy gần nhất
        item.priority =
          url === "/"
            ? 1.0
            : url === "/products/" || url === "/dich-vu-sua-code/"
              ? 0.9
              : url.startsWith("/products/")
                ? 0.85
                : 0.8;
        item.changefreq = ChangeFreqEnum.WEEKLY;
        return item;
      },
    }),
    react(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
