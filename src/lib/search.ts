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

/** Chuẩn hóa thành các từ rời, giữ dấu chấm/thăng trong tên công nghệ. */
function normalize(text: string): string {
  return fold(text)
    .replace(/[^a-z0-9+#.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokensOf(text: string): string[] {
  return normalize(text).split(" ").filter(Boolean);
}

function hasWord(field: string, token: string): boolean {
  return field.split(" ").some((word) => word === token);
}

function hasPhrase(field: string, phrase: string): boolean {
  return ` ${field} `.includes(` ${phrase} `);
}

function hasAllWords(field: string, tokens: string[]): boolean {
  return tokens.every((token) => hasWord(field, token));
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

interface SearchFields {
  code: string;
  /** Mã cũ 5 số (w00026) để khách gõ mã cũ vẫn tìm thấy mã mới W026. */
  legacyCode: string;
  title: string;
  tech: string;
  topic: string;
  topicItems: string[];
  body: string;
  all: string;
}

function searchFields(product: Product): SearchFields {
  const tech = normalize(
    product.techStack.map((t) => `${t} ${TECH_ALIASES[t] || ""}`).join(" "),
  );
  const title = normalize(product.title);
  const topicItems = [...product.keywords, ...product.features].map(normalize);
  const topic = topicItems.join(" ");
  const body = normalize(
    [
      product.desc,
      product.category,
      product.testStatus || "",
      ...product.documents.map((d) => `${d.label} ${d.format || ""}`),
    ].join(" "),
  );
  const code = normalize(product.code);
  const legacyCode = code.replace(/^([a-z])(\d{3})$/, "$100$2");
  return {
    code,
    legacyCode,
    title,
    tech,
    topic,
    topicItems,
    body,
    all: [code, legacyCode, title, tech, topic, body].join(" "),
  };
}

export function productHaystack(product: Product): string {
  return searchFields(product).all;
}

/**
 * Điểm liên quan của một sản phẩm với truy vấn.
 * Ưu tiên mã code và cụm từ nguyên văn trong tiêu đề/công nghệ/chủ đề;
 * truy vấn nhiều từ phải khớp đủ từ theo ranh giới từ, không khớp
 * chuỗi con rời rạc trong mô tả (ví dụ "san" trong "sản lượng").
 */
export function searchScore(product: Product, query: string): number {
  const phrase = normalize(query);
  const tokens = tokensOf(query);
  if (!tokens.length) return 1;

  const fields = searchFields(product);
  if (phrase === fields.code || phrase === fields.legacyCode) return 1000;
  if (tokens.length === 1 && fields.code.startsWith(tokens[0])) return 900;

  let score = 0;
  if (hasPhrase(fields.title, phrase)) score = Math.max(score, 600);
  if (hasPhrase(fields.tech, phrase)) score = Math.max(score, 560);
  if (hasPhrase(fields.topic, phrase)) score = Math.max(score, 440);
  if (hasPhrase(fields.body, phrase)) score = Math.max(score, 300);

  if (tokens.length > 1) {
    if (hasAllWords(fields.title, tokens)) score = Math.max(score, 500);
    if (hasAllWords(`${fields.title} ${fields.tech}`, tokens)) score = Math.max(score, 480);
    if (hasAllWords(fields.tech, tokens)) score = Math.max(score, 520);
    // Khớp đủ từ nhưng chỉ rải rác trong toàn bộ nội dung: chỉ nhận khi
    // không có tín hiệu chủ đề nào mạnh hơn, và vẫn phải đúng ranh giới từ.
    if (score === 0 && hasAllWords(fields.all, tokens)) score = 120;
    return score >= 300 ? score : 0;
  }

  const token = tokens[0];
  if (hasWord(fields.title, token)) score = Math.max(score, 500);
  if (hasWord(fields.tech, token)) score = Math.max(score, 520);
  if (hasWord(fields.topic, token)) score = Math.max(score, 360);
  if (hasWord(fields.body, token)) score = Math.max(score, 200);
  return score;
}

export function matchesQuery(product: Product, query: string): boolean {
  return searchScore(product, query) > 0;
}

/** Lọc và xếp hạng theo độ liên quan, giữ thứ tự gốc khi điểm bằng nhau. */
export function searchProducts(products: Product[], query: string): Product[] {
  if (!tokensOf(query).length) return products;
  return products
    .map((product, index) => ({ product, index, score: searchScore(product, query) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map(({ product }) => product);
}
