import { getPublishedProducts } from "../lib/catalog";
import { buildLlms } from "../lib/llms";

// llms.txt tự sinh từ danh sách sản phẩm đang mở bán để luôn khớp giá,
// đề tài và công nghệ trên trang; sản phẩm ẩn không xuất hiện.
export async function GET() {
  const products = await getPublishedProducts();
  return new Response(buildLlms(products), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
