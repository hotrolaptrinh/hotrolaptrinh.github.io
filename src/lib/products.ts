import type { GalleryItem, Product, ProductDocument, ProductVideo } from "../types";

export const TEST_SMOKE = "Đã kiểm thử";
export const TEST_UNTESTED = "Chưa kiểm thử runtime";
export const TEST_UNKNOWN = "Chưa ghi trạng thái kiểm thử";

type ProjectEntry = {
  slug: string;
  body?: string;
  data: {
    title: string;
    date?: Date;
    price?: number;
    sale?: number;
    category?: string;
    tags?: string[];
    thumbnail?: string;
    desc?: string;
    images?: string[];
    imageCaptions?: string[];
    gallery?: GalleryItem[];
    demo?: string;
    video?: ProductVideo;
    setup?: { title: string; description: string }[];
    changelog?: string[];
    require?: string[];
    testStatus?: string;
    imageNote?: string;
    features?: string[];
    keywords?: string[];
    documents?: ProductDocument[];
    faq?: { q: string; a: string }[];
  };
};

/** Nhãn công nghệ hiển thị cho khách; tags trong frontmatter giữ dạng slug. */
const TECH_LABELS: Record<string, string> = {
  python: "Python",
  sqlite: "SQLite",
  php: "PHP",
  mysql: "MySQL",
  laravel: "Laravel",
  nodejs: "Node.js",
  nextjs: "Next.js",
  java: "Java",
  "spring-boot": "Spring Boot",
  csharp: "C#",
  aspnet: "ASP.NET",
  winforms: "WinForms",
  javascript: "JavaScript",
  typescript: "TypeScript",
  react: "React",
  html: "HTML",
  css: "CSS",
  sqlserver: "SQL Server",
  "sql-server": "SQL Server",
};

export function techLabel(tag: string): string {
  return TECH_LABELS[tag.toLowerCase()] || tag;
}

/**
 * Mã sản phẩm hiển thị theo hệ mã chốt 22/12/2026: 1 chữ cái loại
 * (W web, D desktop, M mobile, F free, G game, A AI, T template)
 * + đúng 3 chữ số, ví dụ W002, W026, W033.
 * Slug/URL dùng mã mới dạng w026-... theo chốt 23/12/2026; link cũ
 * dạng 5 số không còn được giữ. Tên file sản phẩm dùng W033-...
 */
export function displayCode(raw: string): string {
  const match = raw.trim().toUpperCase().match(/^([A-Z])0*(\d+)$/);
  if (!match) return raw.trim().toUpperCase();
  return `${match[1]}${match[2].padStart(3, "0")}`;
}

export function toProduct(project: ProjectEntry): Product {
  const category =
    project.data.category === "web"
      ? "Website"
      : project.data.category === "app"
        ? "Mobile App"
        : project.data.category === "script"
          ? "AI/Data"
          : "Desktop";
  // Body markdown bắt đầu bằng "# <title>" trùng H1 trang chi tiết; bỏ dòng
  // đó và hạ các heading còn lại để mỗi trang chỉ còn một H1.
  const body = (project.body || "")
    .replace(/^\s*#\s+.*\r?\n/, "")
    .replace(/^#\s+/gm, "## ");
  return {
    id: project.slug,
    code: displayCode(project.slug.split("-")[0]),
    title: project.data.title,
    price: project.data.sale || project.data.price || 0,
    originalPrice: project.data.price || 0,
    description: body || "Mô tả đang cập nhật...",
    category,
    techStack: (project.data.tags || []).map(techLabel),
    image: project.data.thumbnail || "/img/noimage.webp",
    desc: project.data.desc || "Mô tả đang cập nhật...",
    images: project.data.images || [],
    imageCaptions: project.data.imageCaptions || [],
    gallery: project.data.gallery?.length
      ? project.data.gallery
      : (project.data.images || []).map((src, i) => ({
          src,
          caption: project.data.imageCaptions?.[i] || project.data.title,
          group: "ui" as const,
        })),
    demo: project.data.demo || "",
    video: project.data.video,
    setup: project.data.setup || [],
    changelog: project.data.changelog || [],
    require: project.data.require || [],
    testStatus: project.data.testStatus || TEST_UNKNOWN,
    imageNote: project.data.imageNote || "",
    features: project.data.features || [],
    keywords: project.data.keywords || [],
    documents: project.data.documents || [],
    faq: project.data.faq || [],
    date: project.data.date ? new Date(project.data.date).toISOString() : "",
  };
}

/** Ưu tiên hiển thị: đã kiểm thử trước, chưa ghi trạng thái, cuối cùng chưa kiểm thử. */
export function testRank(product: Product): number {
  if (
    product.testStatus === "Đã kiểm thử"
  )
    return 0;
  if (product.testStatus === TEST_UNKNOWN) return 1;
  return 2;
}

export function sortByTrust(products: Product[]): Product[] {
  return [...products].sort(
    (a, b) => testRank(a) - testRank(b) || a.price - b.price || a.title.localeCompare(b.title, "vi"),
  );
}

export function formatPrice(value: number): string {
  return `${value.toLocaleString("vi-VN")}đ`;
}

/**
 * Nhãn tài liệu ngắn cho thẻ sản phẩm, suy từ documents thật trong gói.
 * Không có documents thì nói rõ chưa liệt kê, không hứa Word/PPT.
 */
export function documentLabel(product: Product): string {
  const docs = product.documents;
  if (!docs.length) return "Tài liệu: xác nhận trước khi mua";
  const parts: string[] = [];
  const word = docs.find((d) => d.pages || /word|docx|báo cáo/i.test(`${d.label} ${d.format || ""}`));
  const slides = docs.find((d) => d.slides || /slide|pptx|powerpoint/i.test(`${d.label} ${d.format || ""}`));
  if (word) parts.push(word.pages ? `Báo cáo Word ${word.pages} trang` : "Có báo cáo Word");
  if (slides) parts.push(slides.slides ? `Slide ${slides.slides} trang` : "Có slide thuyết trình");
  if (parts.length) return parts.join(" · ");
  if (docs.some((d) => /hướng dẫn|readme|cài đặt/i.test(d.label))) return "Kèm hướng dẫn cài đặt";
  return `Kèm ${docs.length} mục tài liệu`;
}

/** Bản rút gọn cho thẻ danh sách: bỏ mô tả dài/setup/changelog/faq khỏi HTML list. */
export function slimProduct(product: Product): Product {
  return {
    ...product,
    description: "",
    desc: product.desc.length > 180 ? `${product.desc.slice(0, 177).trimEnd()}…` : product.desc,
    setup: [],
    changelog: [],
    faq: [],
    images: [],
    imageCaptions: product.imageCaptions.slice(0, 1),
    gallery: [],
    features: product.features.slice(0, 3),
    keywords: [],
    require: [],
    demo: "",
    date: product.date.slice(0, 10),
    documents: product.documents.map((d) => ({ label: d.label, format: d.format, pages: d.pages, slides: d.slides, diagrams: d.diagrams })),
    video: product.video ? { ...product.video, src: "", poster: "", caption: "" } : undefined,
  };
}
