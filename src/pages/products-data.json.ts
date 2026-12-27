import { getPublishedProducts } from "../lib/catalog";
import { slimProduct } from "../lib/products";

// Toàn bộ danh mục rút gọn cho lọc/tìm kiếm phía trình duyệt.
// Tách khỏi HTML trang chủ/danh sách để hai trang nhẹ; liên kết SEO tới
// từng sản phẩm vẫn nằm trong ItemList và bảng so sánh ở /products/.
export async function GET() {
  const products = await getPublishedProducts();
  return new Response(JSON.stringify(products.map(slimProduct)), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}
