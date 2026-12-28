import { CONTACT, SITE_URL } from "../consts";
import { documentLabel, formatPrice } from "./products";
import { TECH_PAGES } from "./techPages";
import type { Product } from "../types";

/** Làm sạch chú thích nội bộ khỏi dữ liệu sản phẩm trước khi đưa vào llms.txt. */
export function cleanText(value: string): string {
  return value
    .replace(/Ảnh chụp giao diện thật|Ảnh giao diện thật/g, "Ảnh giao diện")
    .replace(/Mã nguồn chạy thật/g, "Mã nguồn")
    .replace(/,?\s*(nền trắng chữ đen|sơ đồ trắng đen|trắng đen)/gi, "")
    .replace(/\s*kèm file chú thích( và alt)?/gi, "")
    .replace(/\s*và (TEST|REPORT)\.md/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;])/g, "$1")
    .trim();
}

function productLine(product: Product): string {
  const docs = documentLabel(product);
  return `- [${product.code} - ${cleanText(product.title)}](${SITE_URL}/products/${product.id}/): công nghệ ${product.techStack.join(", ")}, giá ${formatPrice(product.price)}, ${docs.toLowerCase()}, đã kiểm thử.`;
}

function header(products: Product[]): string[] {
  const prices = products.map((p) => p.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const techs = [...new Set(products.flatMap((p) => p.techStack))].join(", ");
  return [
    "# Hỗ Trợ Lập Trình",
    "",
    `> Hỗ Trợ Lập Trình (${SITE_URL}/) là trang bán source code đồ án trọn bộ cho sinh viên và người học lập trình tại Việt Nam, đồng thời cung cấp dịch vụ chẩn đoán, sửa lỗi và hoàn thiện dự án vibe code do AI viết. Hiện có ${products.length} source code đang mở bán, giá từ ${formatPrice(min)} đến ${formatPrice(max)}, công nghệ gồm ${techs}. Mỗi sản phẩm đã kiểm thử và kèm mã nguồn, cơ sở dữ liệu, dữ liệu mẫu, báo cáo Word, slide thuyết trình, sơ đồ thiết kế, ảnh giao diện và hướng dẫn cài đặt; số trang báo cáo, số slide và tài liệu cụ thể được ghi rõ ở từng trang sản phẩm.`,
    "",
    "## Mua source code đồ án",
    "",
    `- [Tất cả source code đang bán](${SITE_URL}/products/): danh sách ${products.length} sản phẩm, lọc theo đề tài, công nghệ, giá và tài liệu kèm theo.`,
    `- Cách mua: mở trang sản phẩm, xem ảnh giao diện, video giới thiệu và tài liệu bàn giao, rồi nhắn mã sản phẩm qua Zalo ${CONTACT.zaloDisplay} (${CONTACT.zaloUrl}) để xác nhận giá, gói bàn giao và yêu cầu môi trường trước khi thanh toán. Có hỗ trợ hướng dẫn cài đặt theo tài liệu kèm gói.`,
    `- [Hướng dẫn mua source code đồ án](${SITE_URL}/huong-dan-mua-source-code-do-an/): cách kiểm tra code, tài liệu bàn giao và yêu cầu môi trường trước khi mua.`,
    `- [Chọn đề tài đồ án lập trình](${SITE_URL}/chon-de-tai-do-an-lap-trinh/): cách chọn đề tài và công nghệ theo thời gian, máy tính và yêu cầu của trường.`,
    `- [Chuẩn bị bảo vệ đồ án lập trình](${SITE_URL}/chuan-bi-bao-ve-do-an-lap-trinh/): cách hiểu code, luyện demo và trả lời câu hỏi khi bảo vệ.`,
    "",
    "## Code đồ án và đồ án CNTT",
    "",
    `- [Code đồ án trọn bộ](${SITE_URL}/code-do-an/): tổng hợp code đồ án đang bán kèm báo cáo Word, slide, sơ đồ và hướng dẫn cài đặt, phân theo đề tài quản lý và công nghệ, kèm tiêu chí chọn code tránh trùng đề tài.`,
    `- [Đồ án CNTT](${SITE_URL}/do-an-cntt/): đồ án CNTT gồm những gì, cách chọn đề tài, cấu trúc báo cáo và chuẩn bị bảo vệ.`,
    `- [Đề tài đồ án CNTT dễ làm](${SITE_URL}/de-tai-do-an-cntt-de-lam/): gợi ý đề tài quản lý theo ngách vừa sức mà vẫn đủ chiều sâu.`,
    `- [Báo cáo đồ án CNTT gồm những gì](${SITE_URL}/bao-cao-do-an-cntt-gom-nhung-gi/): cấu trúc chương, sơ đồ cần có và cách viết khớp chương trình.`,
    `- [Câu hỏi phản biện đồ án CNTT](${SITE_URL}/cau-hoi-phan-bien-do-an-cntt/): câu hỏi thường gặp về đề tài, cơ sở dữ liệu, bảo mật, kiểm thử và cách trả lời.`,
    `- [Code đồ án theo công nghệ](${SITE_URL}/code-do-an-theo-cong-nghe/): so sánh PHP, Java, Python, ASP.NET và Node.js theo độ dễ cài đặt và môn học.`,
    `- [Code đồ án quản lý bán hàng](${SITE_URL}/code-do-an-quan-ly-ban-hang/): POS tại quầy và web thương mại điện tử, giỏ hàng, đơn hàng, tồn kho, mã giảm giá và báo cáo doanh thu.`,
    `- [Code đồ án quản lý thư viện trường học](${SITE_URL}/code-do-an-quan-ly-thu-vien-truong-hoc/): đầu sách, bản sao mã vạch, mượn trả, đặt trước, phí quá hạn và bạn đọc.`,
    `- [Code đồ án quản lý phòng khám](${SITE_URL}/code-do-an-quan-ly-phong-kham/): nha khoa, thú y, tiêm chủng, nhà thuốc GPP và phòng lab, lịch hẹn chống trùng và hồ sơ bệnh nhân.`,
    `- [Code đồ án quản lý khách sạn đặt phòng](${SITE_URL}/code-do-an-quan-ly-khach-san-dat-phong/): sơ đồ phòng, đặt phòng chống trùng lịch, hóa đơn và báo cáo công suất.`,
    `- [Đồ án CNTT web hay desktop](${SITE_URL}/do-an-cntt-web-hay-desktop/): so sánh web, desktop C# WinForms và mobile Flutter theo môn học và máy demo.`,
    `- [Tùy biến code đồ án không trùng đề tài](${SITE_URL}/tuy-bien-code-do-an-khong-trung-de-tai/): đổi tên đề tài, thay dữ liệu mẫu, thêm chức năng và viết lại báo cáo.`,
    "",
    "## Source code theo công nghệ",
    "",
    ...TECH_PAGES.filter((tech) =>
      products.some((p) => p.techStack.includes(tech.matchTech)),
    ).map(
      (tech) =>
        `- [Source code đồ án ${tech.label}](${SITE_URL}/source-code/${tech.slug}/): ${products.filter((p) => p.techStack.includes(tech.matchTech)).length} sản phẩm ${tech.label} đang bán kèm báo cáo Word và slide.`,
    ),
    "",
    "## Dịch vụ sửa code vibe code",
    "",
    `- [Sửa code vibe code](${SITE_URL}/dich-vu-sua-code/): chẩn đoán, gỡ lỗi và cứu dự án viết bằng AI như ChatGPT, Claude, Cursor, Lovable, v0, Bolt và Replit. Giá ưu đãi 5 khách đầu tiên: chẩn đoán 25.000đ (giá thường 99.000đ, được trừ vào phí sửa nếu làm tiếp), gỡ lỗi tập trung từ 75.000đ, cứu và hoàn thiện dự án từ 199.000đ; phần đã sửa được bảo hành 7 ngày trong phạm vi đã thỏa thuận. Báo giá cố định trước khi sửa.`,
    "",
    "## Liên hệ",
    "",
    `- Zalo: ${CONTACT.zaloDisplay} (${CONTACT.zaloUrl})`,
    `- Email: ${CONTACT.email}`,
    `- Messenger: ${CONTACT.messengerUrl}`,
    `- Telegram: ${CONTACT.telegramUrl}`,
    "",
  ];
}

export function buildLlms(products: Product[]): string {
  return [
    ...header(products),
    "## Danh sách source code đang bán",
    "",
    ...products.map(productLine),
    "",
    `## Dữ liệu chi tiết`,
    "",
    `- [llms-full.txt](${SITE_URL}/llms-full.txt): thông tin chi tiết từng sản phẩm gồm chức năng, tài liệu bàn giao, yêu cầu môi trường và câu hỏi thường gặp.`,
    "",
  ].join("\n");
}

export function buildLlmsFull(products: Product[]): string {
  const lines = [...header(products), "## Chi tiết từng sản phẩm", ""];
  for (const product of products) {
    lines.push(
      `### ${product.code} - ${cleanText(product.title)}`,
      "",
      `- Trang sản phẩm: ${SITE_URL}/products/${product.id}/`,
      `- Giá: ${formatPrice(product.price)}`,
      `- Công nghệ: ${product.techStack.join(", ")}`,
      `- Trạng thái: Đã kiểm thử`,
      `- Tóm tắt: ${cleanText(product.desc)}`,
    );
    if (product.features.length) {
      lines.push("- Chức năng chính:");
      for (const feature of product.features) lines.push(`  - ${cleanText(feature)}`);
    }
    if (product.documents.length) {
      lines.push("- Tài liệu bàn giao:");
      for (const doc of product.documents) {
        const meta = [
          doc.format ? cleanText(doc.format) : "",
          doc.pages ? `${doc.pages} trang` : "",
          doc.slides ? `${doc.slides} slide` : "",
          doc.diagrams ? `${doc.diagrams} sơ đồ` : "",
        ]
          .filter(Boolean)
          .join(", ");
        lines.push(
          `  - ${cleanText(doc.label)}${meta ? ` (${meta})` : ""}${doc.detail ? `: ${cleanText(doc.detail)}` : ""}`,
        );
      }
    }
    if (product.require.length) {
      lines.push(`- Yêu cầu môi trường: ${product.require.map(cleanText).join("; ")}`);
    }
    if (product.faq.length) {
      lines.push("- Câu hỏi thường gặp:");
      for (const item of product.faq) {
        lines.push(`  - Hỏi: ${cleanText(item.q)} Đáp: ${cleanText(item.a)}`);
      }
    }
    lines.push("");
  }
  return lines.join("\n");
}
