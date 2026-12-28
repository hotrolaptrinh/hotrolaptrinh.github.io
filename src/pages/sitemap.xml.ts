import { SITE_URL } from "../consts";
import { getPublishedProjects } from "../lib/catalog";
import { TECH_PAGES } from "../lib/techPages";

// Sitemap urlset trực tiếp để nộp Google Search Console, sinh từ cùng nguồn
// dữ liệu với trang thật: sản phẩm ẩn và trang chuyển hướng URL cũ không
// xuất hiện, /thong-ke/ là trang nội bộ noindex nên cũng không có mặt.
const STATIC_PATHS = [
  "/",
  "/bao-cao-do-an-cntt-gom-nhung-gi/",
  "/cau-hoi-phan-bien-do-an-cntt/",
  "/chon-de-tai-do-an-lap-trinh/",
  "/chuan-bi-bao-ve-do-an-lap-trinh/",
  "/code-do-an-theo-cong-nghe/",
  "/code-do-an/",
  "/cach-chay-source-code-do-an-winforms/",
  "/de-tai-do-an-cntt-de-lam/",
  "/dich-vu-sua-code/",
  "/dieu-khoan-su-dung/",
  "/do-an-cntt/",
  "/huong-dan-mua-source-code-do-an/",
  "/code-do-an-quan-ly-ban-hang/",
  "/code-do-an-quan-ly-thu-vien-truong-hoc/",
  "/code-do-an-quan-ly-phong-kham/",
  "/code-do-an-quan-ly-khach-san-dat-phong/",
  "/do-an-cntt-web-hay-desktop/",
  "/tuy-bien-code-do-an-khong-trung-de-tai/",
  "/products/",
];

function priorityOf(path: string): string {
  if (path === "/") return "1.0";
  if (path === "/products/" || path === "/dich-vu-sua-code/") return "0.9";
  if (path.startsWith("/products/")) return "0.85";
  return "0.8";
}

export async function GET() {
  const projects = await getPublishedProjects();
  const today = new Date().toISOString().slice(0, 10);
  const entries = [
    ...STATIC_PATHS.map((path) => ({ path, lastmod: today })),
    ...projects.map((project) => ({
      path: `/products/${project.slug}/`,
      lastmod: project.data.date ? new Date(project.data.date).toISOString().slice(0, 10) : today,
    })),
    ...TECH_PAGES.map((tech) => ({ path: `/source-code/${tech.slug}/`, lastmod: today })),
  ].sort((a, b) => a.path.localeCompare(b.path));
  const urls = entries
    .map(
      ({ path, lastmod }) =>
        `  <url><loc>${SITE_URL}${path}</loc><lastmod>${lastmod}</lastmod><changefreq>weekly</changefreq><priority>${priorityOf(path)}</priority></url>`,
    )
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
