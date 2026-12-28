// @ts-check

import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: "https://hotrolaptrinh.github.io",
  base: "/",
  // URL cũ của bản site trước còn trong chỉ mục Google: chuyển tĩnh sang
  // trang tương đương hiện tại để giữ tín hiệu thay vì trả 404.
  redirects: {
    "/san-pham": "/products/",
    "/danh-muc": "/products/",
    "/ban-da-kiem-thu": "/products/",
    "/lien-he": "/",
    "/source-code": "/code-do-an-theo-cong-nghe/",
    "/dich-vu-sua-code-ai": "/dich-vu-sua-code/",
    "/huong-dan-mua-source-code": "/huong-dan-mua-source-code-do-an/",
    "/san-pham/w00009-quan-ly-bai-giu-xe-the-thang-python-sqlite":
      "/products/w003-quan-ly-bai-giu-xe-the-thang/",
    "/san-pham/w00001-quan-ly-dich-vu-sua-chua-dien-lanh-winforms":
      "/products/w022-quan-ly-dich-vu-sua-chua-dien-lanh/",
  },
  integrations: [
    mdx(),
    // Sitemap duy nhất là src/pages/sitemap.xml.ts (có lastmod, robots.txt
    // và Search Console cùng trỏ /sitemap.xml). Không dùng @astrojs/sitemap
    // nữa để tránh sinh thêm sitemap-index.xml/sitemap-0.xml trùng nội dung.
    react(),
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});
