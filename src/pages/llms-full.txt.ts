import { getPublishedProducts } from "../lib/catalog";
import { buildLlmsFull } from "../lib/llms";

// Bản chi tiết của llms.txt: chức năng, tài liệu bàn giao, yêu cầu môi
// trường và FAQ của từng sản phẩm đang mở bán.
export async function GET() {
  const products = await getPublishedProducts();
  return new Response(buildLlmsFull(products), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
