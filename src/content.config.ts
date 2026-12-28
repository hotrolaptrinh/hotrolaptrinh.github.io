import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  schema: z.object({
    title: z.string(),
    date: z.date(),
    category: z.enum(["web", "app", "script", "khac"]).optional(),
    price: z.number().optional(),
    sale: z.number().optional(),
    thumbnail: z.string().optional(),
    // Chỉ sản phẩm đạt chuẩn (kiểm thử thật, ảnh giao diện thật, tài liệu
    // đầy đủ) mới đặt published: true. Mặc định false để sản phẩm mới
    // không tự lộ ra trang chủ, danh sách, RSS hay sitemap khi chưa duyệt.
    published: z.boolean().default(false),
    tags: z.array(z.string()).optional(),
    desc: z.string().optional(),
    images: z.array(z.string()).optional(),
    // Chú thích từng ảnh, cùng thứ tự với images; dùng làm alt và caption.
    imageCaptions: z.array(z.string()).optional(),
    // Gallery xem truoc theo nhom: giao dien that, bao cao, slide, so do.
    gallery: z.array(z.object({
      src: z.string(),
      caption: z.string(),
      group: z.enum(["ui", "word", "slide", "diagram", "photo"]),
      label: z.string().optional(),
    })).optional(),
    demo: z.string().optional(),
    video: z.object({
      src: z.string(),
      poster: z.string(),
      duration: z.string(),
      durationSeconds: z.number(),
      caption: z.string(),
      captions: z.string().optional(),
    }).optional(),
    setup: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ).optional(),
    changelog: z.array(z.string()).optional(),
    require: z.array(z.string()).optional(),
    testStatus: z.string().optional(),
    imageNote: z.string().optional(),
    // Chức năng chính theo nghiệp vụ; dùng cho tìm kiếm và trang chi tiết.
    features: z.array(z.string()).optional(),
    // Từ khóa khách hay tìm (có dấu hoặc không dấu đều được).
    keywords: z.array(z.string()).optional(),
    // Danh sách bàn giao thật. Chỉ ghi file đã có trong gói; số trang,
    // số slide, số sơ đồ điền số thật khi tài liệu hoàn thiện.
    documents: z.array(
      z.object({
        label: z.string(),
        format: z.string().optional(),
        detail: z.string().optional(),
        pages: z.number().optional(),
        slides: z.number().optional(),
        diagrams: z.number().optional(),
      })
    ).optional(),
    faq: z.array(
      z.object({
        q: z.string(),
        a: z.string(),
      })
    ).optional(),
  })
});

export const collections = { projects };
