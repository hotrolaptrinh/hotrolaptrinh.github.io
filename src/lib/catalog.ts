import { getCollection } from "astro:content";
import { sortByTrust, toProduct } from "./products";
import type { Product } from "../types";

/**
 * Nguồn duy nhất lấy sản phẩm hiển thị công khai.
 * Mọi trang (trang chủ, danh sách, chi tiết, related, RSS) phải đi qua đây
 * để sản phẩm published: false không lộ ra bất kỳ đâu; trang chi tiết của
 * sản phẩm ẩn không được generate nên cũng không vào sitemap.
 */
export async function getPublishedProjects() {
  return getCollection("projects", ({ data }) => data.published === true);
}

export async function getPublishedProducts(): Promise<Product[]> {
  const projects = await getPublishedProjects();
  return sortByTrust(projects.map(toProduct));
}
