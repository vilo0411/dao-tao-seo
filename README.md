# Website Đào tạo SEO nội bộ

Khóa đào tạo SEO trực quan cho nhân sự mới — thay cho việc gửi file tài liệu rời rạc. Xây bằng [Astro](https://astro.build/), nội dung viết bằng Markdown/MDX.

## Chạy trên máy

```bash
npm install       # cài dependencies (chỉ cần lần đầu)
npm run dev       # chạy dev server → http://localhost:4321
```

Các lệnh khác:

```bash
npm run build     # build ra thư mục dist/ (static, sẵn sàng deploy)
npm run preview   # xem thử bản build
```

## Cấu trúc nội dung

- Mỗi module là **một file** trong [src/content/modules/](src/content/modules/) (`.mdx`).
- Thêm module mới: tạo file mới với phần frontmatter (`order`, `title`, `summary`, `pillar`, `level`, `icon`, `readingTime`, `source`) — sidebar, trang chủ và điều hướng prev/next **tự cập nhật** theo thứ tự `order`.
- Thành phần dùng trong nội dung: `<Callout type="note|example|warn|tip">`, `<Collapsible title="...">`, `<FunnelDiagram />`. Import ở đầu file (xem các module có sẵn làm mẫu).
- **Thành phần tương tác** (giúp trực quan hóa nội dung khó — xem Module 05 làm mẫu):
  - `<Quiz question="..." options={[{ text, correct?, explain? }]} />` — trắc nghiệm phản hồi tức thì, dùng được cho mọi module.
  - `<CrawlPipeline />` — đường ống Crawl → Index → Rank, bấm từng bước để xem chi tiết & lỗi thường gặp.
  - `<RobotsTester />` — gõ đường dẫn, kiểm tra bị chặn/được crawl theo robots.txt (nhận props `rules`, `samples` tùy biến).
  - `<CoreWebVitals />` — kéo thanh trượt LCP/INP/CLS để thấy ngưỡng Tốt/Cần cải thiện/Kém.
  - `<SerpPreview />` — gõ Title & Meta, xem ngay kết quả hiển thị trên Google + cảnh báo bị cắt (nhận props `url`, `title`, `description`).
  - `<FunnelCalculator />` — chỉnh Impressions/CTR/tỷ lệ chuyển đổi/AOV để thấy Clicks → Đơn → Doanh thu và khâu rò rỉ.
  - `<StepExplorer steps={[{ icon, title, sub, points: [{ label, text }] }]} />` — stepper chung, bấm mỗi bước để hiện chi tiết (dùng cho quy trình nhiều bước/giai đoạn).
  - `<AnchorTextMix />` — kéo tỷ trọng anchor text để thấy hồ sơ tự nhiên hay có nguy cơ Google Penalty.

- **Thành phần hỗ trợ người mới** (có ở mọi module):
  - `<Objectives>` (list markdown bên trong) — hộp "🎯 Sau module này bạn sẽ..." đặt đầu bài.
  - `<Callout type="note" title="Ý chính trong 30 giây">` — hộp TL;DR đầu các module Trung cấp/Nâng cao (03–07, 09).
  - `<Scenario title="...">` với `<Fragment slot="answer">` — bài tập tình huống + gợi ý giải thu gọn.
  - `<Term k="rd" />` hoặc `<Term def="..." full="...">chữ</Term>` — thuật ngữ có tooltip; từ điển dùng chung ở [src/glossary.ts](src/glossary.ts). Thêm thuật ngữ mới = thêm 1 dòng vào file đó.

  **Đã phủ tương tác toàn bộ 10 module** (mỗi module có Quiz):
  - 00 Quiz · 01 StepExplorer · 02 Quiz · 03 StepExplorer · 04 SerpPreview
  - 05 CrawlPipeline + RobotsTester + CoreWebVitals · 06 AnchorTextMix · 07 FunnelCalculator · 08 Quiz (chọn công cụ) · 09 Quiz
- Bảng thuật ngữ: [src/pages/thuat-ngu.astro](src/pages/thuat-ngu.astro).

> Lưu ý MDX: dùng `&lt;` khi cần dấu "nhỏ hơn" trong văn bản (VD `&lt; 2,5s`), vì `<` được hiểu là mở thẻ.

## Danh sách module

| # | Module | Nguồn |
| :- | :- | :- |
| 00 | Nhập môn SEO | Biên soạn mới |
| 01 | Quy trình SEO tổng thể | Tài liệu nội bộ |
| 02 | Nghiên cứu từ khóa | Tài liệu nội bộ |
| 03 | Nghiên cứu đối thủ cạnh tranh | Tài liệu nội bộ |
| 04 | Onpage & Content SEO | Biên soạn mới |
| 05 | Technical SEO cơ bản | Biên soạn mới |
| 06 | Backlink & Offpage | Biên soạn mới |
| 07 | Phân tích chỉ số SEO | Tài liệu nội bộ |
| 08 | Bộ công cụ SEO | Biên soạn mới |
| 09 | SEO cho AI Search (GEO) | Biên soạn mới |
| 10 | Thuật toán Google & Xử lý tụt hạng | Biên soạn mới |
| 11 | Lập kế hoạch & Báo cáo SEO | Biên soạn mới |
| 12 | Tối ưu nội dung cũ (Content Refresh) | Biên soạn mới |
| 13 | Thực hành tổng hợp — Case GiayViet.com | Biên soạn mới |

Tài liệu gốc được giữ nguyên trong thư mục [docs/](docs/) làm nguồn tham chiếu.

## Deploy lên Vercel

1. Đẩy thư mục này lên một repo GitHub.
2. Vào [vercel.com](https://vercel.com) → **New Project** → chọn repo.
3. Vercel tự nhận diện Astro — nhấn **Deploy**. Không cần cấu hình thêm.

Tính năng: sidebar module đánh số, thanh **tiến độ lưu trong trình duyệt** (localStorage), giao diện sáng/tối, section thu gọn, phễu SEO trực quan, responsive cho mobile.
