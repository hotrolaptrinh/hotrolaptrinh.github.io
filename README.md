# Hỗ Trợ Lập Trình

Trang bán source code và nhận sửa dự án vibe code tại https://hotrolaptrinh.github.io/.

## Vận hành

- `src/content/projects/`: mỗi file Markdown là một sản phẩm đang bán.
- `src/pages/dich-vu-sua-code/`: trang dịch vụ chẩn đoán, sửa lỗi, hoàn thiện và deploy dự án vibe code.
- `src/consts.ts`: địa chỉ trang và thông tin liên hệ dùng chung.
- Push lên nhánh `main` sẽ kích hoạt GitHub Actions build và deploy GitHub Pages.
- Nếu bước deploy lỗi dù build thành công, ưu tiên push một commit mới để tạo workflow run mới. Tránh dùng “Re-run failed jobs” cho workflow này vì lần chạy lại có thể tạo artifact `github-pages` thứ hai trong cùng run, khiến `actions/deploy-pages` báo trùng artifact; sau deploy phải kiểm tra hash/kích thước file live, không chỉ nhìn trạng thái push.

## Nguyên tắc giao diện

- Ưu tiên ảnh giao diện thật hoặc ảnh mô phỏng được ghi nhãn rõ; không dùng ảnh trang trí thay cho bằng chứng sản phẩm.
- Trạng thái kiểm thử, giá và caveat phải nhìn thấy trước khi khách liên hệ mua.
- Giữ màu chủ đạo cũ của trang: indigo `#4f46e5` làm màu chính, cyan làm điểm nhấn cho dịch vụ sửa code, emerald chỉ dùng cho trạng thái đã kiểm thử; kiểm tra desktop và mobile trước khi deploy.

## Quy tắc đăng sản phẩm

1. Chỉ đăng sản phẩm đã chạy thật qua đăng nhập và các luồng chính, hoặc ghi rõ phần chưa kiểm thử.
2. Ảnh phải là ảnh thật của sản phẩm; không dùng ảnh mockup mà không ghi chú.
3. Ghi rõ giá, công nghệ, yêu cầu môi trường, tài liệu đi kèm và phạm vi hỗ trợ.
4. Không bịa lượt mua, đánh giá, khuyến mãi, số lượng kho hoặc cam kết 24/7.
5. Không đưa mật khẩu, API key, token, dữ liệu cá nhân thật hoặc link tải riêng tư vào repo public.
6. Sản phẩm mới cần khác sản phẩm gần đây về chủ đề, giao diện và công nghệ; tránh đăng nhiều bản gần giống nhau.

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
