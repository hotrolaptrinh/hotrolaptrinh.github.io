import type { Product } from "../types";

export const TEST_SMOKE = "Đã smoke test thật";
export const TEST_UNTESTED = "Chưa kiểm thử runtime";
export const TEST_UNKNOWN = "Chưa ghi trạng thái kiểm thử";

type ProjectEntry = {
  slug: string;
  body?: string;
  data: {
    title: string;
    price?: number;
    sale?: number;
    category?: string;
    tags?: string[];
    thumbnail?: string;
    desc?: string;
    images?: string[];
    demo?: string;
    setup?: { title: string; description: string }[];
    changelog?: string[];
    require?: string[];
    testStatus?: string;
    imageNote?: string;
  };
};

export function toProduct(project: ProjectEntry): Product {
  const category =
    project.data.category === "web"
      ? "Website"
      : project.data.category === "app"
        ? "Mobile App"
        : project.data.category === "script"
          ? "AI/Data"
          : "Desktop";
  // Body markdown của các sản phẩm mới bắt đầu bằng "# <title>" trùng với H1
  // của trang chi tiết; bỏ dòng đó để mỗi trang chỉ còn một H1.
  const body = (project.body || "")
    .replace(/^\s*#\s+.*\r?\n/, "")
    .replace(/^#\s+/gm, "## ");
  return {
    id: project.slug,
    title: project.data.title,
    price: project.data.sale || project.data.price || 0,
    originalPrice: project.data.price || 0,
    description: body || "Mô tả đang cập nhật...",
    category,
    techStack: project.data.tags || [],
    image: project.data.thumbnail || "/img/noimage.webp",
    rating: 0,
    sales: 0,
    author: "Hỗ Trợ Lập Trình",
    desc: project.data.desc || "Mô tả đang cập nhật...",
    images: project.data.images || [],
    demo: project.data.demo || "",
    setup: project.data.setup || [],
    changelog: project.data.changelog || [],
    require: project.data.require || [],
    testStatus: project.data.testStatus || TEST_UNKNOWN,
    imageNote: project.data.imageNote || "",
  };
}

/** Ưu tiên hiển thị: đã smoke test, rồi bản có demo/ảnh thật, cuối cùng chưa kiểm thử. */
export function testRank(product: Product): number {
  if (product.testStatus?.startsWith('Đã smoke test') || product.testStatus?.startsWith('Đã chạy runtime')) return 0;
  if (product.testStatus === TEST_UNKNOWN) return 1;
  return 2;
}

export function sortByTrust(products: Product[]): Product[] {
  return [...products].sort(
    (a, b) => testRank(a) - testRank(b) || a.price - b.price || a.title.localeCompare(b.title, "vi"),
  );
}

export function productCounts(products: Product[]) {
  return {
    total: products.length,
    smoke: products.filter((p) => p.testStatus?.startsWith('Đã smoke test') || p.testStatus?.startsWith('Đã chạy runtime')).length,
    untested: products.filter((p) => p.testStatus?.includes('đang sửa') || p.testStatus?.includes('GUI cần test') || p.testStatus?.startsWith('Chưa kiểm thử')).length,
    unknown: products.filter((p) => p.testStatus === TEST_UNKNOWN).length,
    minPrice: Math.min(...products.map((p) => p.price).filter((p) => p > 0)),
  };
}

export function formatPrice(value: number): string {
  return `${value.toLocaleString("vi-VN")}đ`;
}

/** Bản rút gọn cho thẻ danh sách: bỏ mô tả dài/setup/changelog khỏi HTML trang list. */
export function slimProduct(product: Product): Product {
  return { ...product, description: "", setup: [], changelog: [], images: [] };
}
