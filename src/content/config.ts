import { defineCollection, z } from 'astro:content';

const modules = defineCollection({
  type: 'content',
  schema: z.object({
    // Số thứ tự module, ví dụ "00", "01" ... dùng để sắp xếp và hiển thị
    order: z.string(),
    // Tiêu đề đầy đủ của module
    title: z.string(),
    // Mô tả ngắn hiển thị ở sidebar / thẻ trang chủ
    summary: z.string(),
    // Trụ cột liên quan (dùng cho nhãn màu): "Nền tảng" | "Content" | "Technical" | "Backlink" | "Đo lường"
    pillar: z.enum(['Nền tảng', 'Content', 'Technical', 'Backlink', 'Đo lường']),
    // Cấp độ: "Cơ bản" | "Trung cấp" | "Nâng cao"
    level: z.enum(['Cơ bản', 'Trung cấp', 'Nâng cao']),
    // Emoji icon hiển thị cạnh tên module
    icon: z.string(),
    // Thời lượng đọc ước tính (phút)
    readingTime: z.number().optional(),
    // Nguồn: tài liệu nội bộ hay biên soạn mới
    source: z.enum(['Tài liệu nội bộ', 'Biên soạn mới']),
  }),
});

export const collections = { modules };
