# Hỗ Trợ Lập Trình

Sàn mua bán source code đồ án và dịch vụ sửa dự án vibe code tại https://hotrolaptrinh.github.io/.

## Vận hành

- `src/content/projects/`: mỗi file Markdown là một sản phẩm. Chỉ sản phẩm có `published: true` mới hiển thị công khai.
- `src/lib/catalog.ts`: nguồn duy nhất lấy sản phẩm public cho trang chủ, danh sách, trang chi tiết, sản phẩm liên quan và RSS. Mọi trang phải đi qua đây, không gọi `getCollection("projects")` trực tiếp ở nơi khác.
- `src/components/Marketplace.tsx`: sàn code dùng chung cho trang chủ và `/products/` (tìm kiếm có dấu/không dấu, lọc danh mục/công nghệ/giá/kiểm thử/tài liệu, sắp xếp, đồng bộ URL query).
- `src/pages/dich-vu-sua-code/`: trang dịch vụ chẩn đoán, sửa lỗi, hoàn thiện và deploy dự án vibe code; là phần phụ sau sàn code.
- `src/consts.ts`: địa chỉ trang và thông tin liên hệ dùng chung.
- Push lên nhánh `main` sẽ kích hoạt GitHub Actions build và deploy GitHub Pages.
- Nếu bước deploy lỗi dù build thành công, ưu tiên push một commit mới để tạo workflow run mới. Tránh dùng “Re-run failed jobs” cho workflow này vì lần chạy lại có thể tạo artifact `github-pages` thứ hai trong cùng run, khiến `actions/deploy-pages` báo trùng artifact; sau deploy phải kiểm tra hash/kích thước file live, không chỉ nhìn trạng thái push.

## Quy tắc marketplace và chuẩn public sản phẩm

Trang chủ và `/products/` là sàn mua bán code: ô tìm kiếm lớn ngay đầu trang, gợi ý từ khóa/công nghệ, chip và bộ lọc, lưới sản phẩm ngay màn hình đầu. Không đưa hero marketing dài lên trước lưới code; dịch vụ sửa code nằm phía dưới.

Chỉ đặt `published: true` khi sản phẩm đạt đủ chuẩn:

1. Đã chạy kiểm thử thật qua đăng nhập và các luồng chính trên đúng môi trường ghi trong bài; `testStatus` ghi đúng kết quả, còn caveat thì ghi rõ hoặc giữ `published: false`.
2. Ảnh giao diện thật (không ảnh minh họa theo mẫu), đủ các màn hình chính, mỗi ảnh có `imageCaptions` mô tả màn hình; alt không dùng chữ chung chung như "Thumbnail".
3. Bài viết trả lời được: bài toán, chức năng (`features`), công nghệ/môi trường, cơ sở dữ liệu, giới hạn thật và phạm vi hỗ trợ. Không dùng câu mẫu lặp giữa các sản phẩm.
4. `documents` liệt kê đúng file bàn giao thật; báo cáo Word ghi `pages`, slide ghi `slides`, sơ đồ ghi `diagrams` bằng số thật khi tài liệu đã hoàn thiện. Chưa có Word/PPT thì không ghi, không hứa.
5. Giá, mã sản phẩm và công nghệ trên thẻ khớp trang chi tiết; không bịa lượt bán, đánh giá, khuyến mãi hay số lượng.
6. Sản phẩm mới khác sản phẩm gần đây về chủ đề, giao diện và công nghệ; tránh đăng nhiều bản gần giống nhau.
7. Không đưa mật khẩu, API key, token, dữ liệu cá nhân thật hoặc link tải riêng tư vào repo public.

Sản phẩm chưa đạt chuẩn để `published: false` (mặc định của schema): dữ liệu vẫn giữ trong repo nhưng không xuất hiện ở trang chủ, danh sách, tìm kiếm, sản phẩm liên quan, RSS, schema/OG và không được generate trang chi tiết nên cũng không vào sitemap. Hoàn thiện xong theo chuẩn trên mới mở lại từng sản phẩm hoặc từng đợt nhỏ.

Từ 18/12/2026 gian hàng thu hẹp theo chuẩn mới: chỉ W00003 public, 21 sản phẩm còn lại `published: false` chờ hoàn thiện ảnh thật, tài liệu Word/PPT/sơ đồ và kiểm thử lại trước khi mở dần.

## Nguyên tắc giao diện

- Giữ màu chủ đạo: indigo `#4f46e5` làm màu chính của sàn code, cyan chỉ cho dịch vụ sửa code, emerald chỉ cho trạng thái đã kiểm thử đạt.
- Thẻ sản phẩm gọn: ảnh thật, mã, tên, công nghệ, nhãn kiểm thử/tài liệu trung thực, giá hiện tại và nút xem chi tiết.
- Tìm kiếm khớp cả khi gõ không dấu theo tên, mã, công nghệ, chức năng và mô tả; bộ lọc đồng bộ lên URL query để chia sẻ link.
- Responsive, focus bàn phím rõ, không tràn ngang; kiểm tra desktop và mobile trước khi deploy.
- SEO/schema/OG/canonical/sitemap chỉ chứa dữ liệu sản phẩm public.

## Quy tắc nhận sửa code

1. Khách gửi repo hoặc zip đã bỏ secret, mô tả lỗi, cách tái hiện, kết quả mong muốn và thời hạn.
2. Chẩn đoán trước, chốt phạm vi, giá và thời gian dự kiến; chỉ sửa khi khách đồng ý.
3. Không yêu cầu khách gửi mật khẩu hoặc API key thật qua chat.
4. Bàn giao code kèm tóm tắt thay đổi, cách chạy/kiểm tra và phần còn lại nếu có.
5. Bảo hành 7 ngày cho lỗi thuộc phạm vi đã sửa, trừ khi báo giá ghi khác.
6. Ưu đãi mở dịch vụ: 5 khách đầu tiên xác nhận suất được giá chẩn đoán 49.000đ, gỡ lỗi tập trung từ 149.000đ, cứu dự án từ 399.000đ; đủ 5 suất thì cập nhật trang về giá thường 99.000đ, từ 199.000đ và từ 499.000đ.
7. Từ chối yêu cầu xâm nhập hệ thống của người khác, gian lận thi cử hoặc hành vi trái pháp luật.

## Lệnh phát triển

```sh
npm install
npm run dev
npm run build
npm run preview
```
