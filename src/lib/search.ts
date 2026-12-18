import type { Product } from "../types";

/** Bỏ dấu tiếng Việt để tìm "bai giu xe" khớp "bãi giữ xe" và ngược lại. */
export function fold(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase();
}

/** Bí danh công nghệ khách hay gõ khác nhãn hiển thị. */
const TECH_ALIASES: Record<string, string> = {
  "C#": "csharp c sharp",
  "ASP.NET": "aspnet asp net",
  "Node.js": "nodejs node js",
  "Spring Boot": "springboot spring",
  SQLite: "sql lite",
  MySQL: "sql",
};

export function productHaystack(product: Product): string {
  const tech = product.techStack
    .map((t) => `${t} ${TECH_ALIASES[t] || ""}`)
    .join(" ");
  return fold(
    [
      product.code,
      product.title,
      product.desc,
      product.category,
      tech,
      product.testStatus || "",
      ...product.features,
      ...product.keywords,
      ...product.documents.map((d) => `${d.label} ${d.format || ""}`),
    ].join(" "),
  );
}

/** Mọi từ trong truy vấn đều phải xuất hiện (không phân biệt dấu). */
export function matchesQuery(product: Product, query: string): boolean {
  const tokens = fold(query).split(/\s+/).filter(Boolean);
  if (!tokens.length) return true;
  const haystack = productHaystack(product);
  return tokens.every((token) => haystack.includes(token));
}
