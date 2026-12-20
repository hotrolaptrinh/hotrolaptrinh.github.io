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
      "/products/w00003-quan-ly-bai-giu-xe-the-thang/",
    "/san-pham/w00001-quan-ly-dich-vu-sua-chua-dien-lanh-winforms":
      "/products/w00022-quan-ly-dich-vu-sua-chua-dien-lanh/",
  },
  integrations: [
    mdx(),
    sitemap({
      // Trang chuyển hướng URL cũ và trang thống kê nội bộ không vào sitemap.
      filter: (page) =>
        !/\/(san-pham|danh-muc|ban-da-kiem-thu|lien-he|dich-vu-sua-code-ai|huong-dan-mua-source-code|thong-ke)(\/|$)/.test(
          new URL(page).pathname,
        ) && new URL(page).pathname !== "/source-code/",
      serialize(item) {
        const url = new URL(item.url).pathname;
        // Không ghi lastmod: ngày sửa thật của từng trang không suy ra được
        // từ lần build, ghi giống nhau mọi URL chỉ làm Google bỏ qua tín hiệu.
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
