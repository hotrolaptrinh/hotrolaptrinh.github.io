---
title: "Source code quản lý phòng lab xét nghiệm mẫu Python SQLite kèm báo cáo Word"
date: 2026-12-19
category: "web"
price: 69000
sale: 0
thumbnail: "/img/w00018-v2/02-workflow-mau.webp"
images:
  - "/img/w00018-v2/02-workflow-mau.webp"
  - "/img/w00018-v2/03-bang-ket-qua.webp"
  - "/img/w00018-v2/04-tiep-nhan-mau.webp"
  - "/img/w00018-v2/05-chi-tiet-mau.webp"
  - "/img/w00018-v2/06-danh-muc-xet-nghiem.webp"
  - "/img/w00018-v2/07-kiem-soat-chat-luong.webp"
  - "/img/w00018-v2/08-thong-ke.webp"
  - "/img/w00018-v2/01-dang-nhap.webp"
imageCaptions:
  - "Bảng workflow mẫu theo trạng thái"
  - "Bảng kết quả xét nghiệm gần nhất"
  - "Tiếp nhận mẫu và chọn chỉ định"
  - "Chi tiết mẫu và kết quả"
  - "Danh mục xét nghiệm"
  - "Kiểm soát chất lượng QC"
  - "Thống kê doanh thu chỉ định và QC"
  - "Màn hình đăng nhập phòng lab xét nghiệm"
gallery:
  - src: "/img/w00018-v2/02-workflow-mau.webp"
    caption: "Bảng workflow mẫu theo trạng thái"
    group: "ui"
    label: "Workflow mẫu"
  - src: "/img/w00018-v2/03-bang-ket-qua.webp"
    caption: "Bảng kết quả xét nghiệm gần nhất"
    group: "ui"
    label: "Bảng kết quả"
  - src: "/img/w00018-v2/04-tiep-nhan-mau.webp"
    caption: "Tiếp nhận mẫu và chọn chỉ định"
    group: "ui"
    label: "Tiếp nhận mẫu"
  - src: "/img/w00018-v2/05-chi-tiet-mau.webp"
    caption: "Chi tiết mẫu và kết quả"
    group: "ui"
    label: "Chi tiết mẫu"
  - src: "/img/w00018-v2/06-danh-muc-xet-nghiem.webp"
    caption: "Danh mục xét nghiệm"
    group: "ui"
    label: "Danh mục xét nghiệm"
  - src: "/img/w00018-v2/07-kiem-soat-chat-luong.webp"
    caption: "Kiểm soát chất lượng QC"
    group: "ui"
    label: "Kiểm soát QC"
  - src: "/img/w00018-v2/08-thong-ke.webp"
    caption: "Thống kê doanh thu chỉ định và QC"
    group: "ui"
    label: "Thống kê"
  - src: "/img/w00018-v2/01-dang-nhap.webp"
    caption: "Màn hình đăng nhập phòng lab xét nghiệm"
    group: "ui"
    label: "Đăng nhập"
  - src: "/img/w00018-v2/preview-word-p1.webp"
    caption: "Ảnh xem trước báo cáo Word 19 trang: trang bìa"
    group: "word"
    label: "Bìa báo cáo"
  - src: "/img/w00018-v2/preview-word-p2.webp"
    caption: "Ảnh xem trước báo cáo Word 19 trang: mục lục và mở đầu"
    group: "word"
    label: "Mục lục báo cáo"
  - src: "/img/w00018-v2/preview-slide-p1.webp"
    caption: "Ảnh xem trước slide thuyết trình 14 trang: slide bìa"
    group: "slide"
    label: "Slide bìa"
  - src: "/img/w00018-v2/preview-slide-p3.webp"
    caption: "Ảnh xem trước slide thuyết trình 14 trang: chức năng chính"
    group: "slide"
    label: "Slide chức năng"
  - src: "/img/w00018-v2/preview-slide-p7.webp"
    caption: "Ảnh xem trước slide thuyết trình 14 trang: thiết kế cơ sở dữ liệu"
    group: "slide"
    label: "Slide cơ sở dữ liệu"
  - src: "/img/w00018-v2/preview-so-do-use-case.webp"
    caption: "Sơ đồ Use Case nền trắng chữ đen trong gói bàn giao"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w00018-v2/preview-so-do-erd.webp"
    caption: "Sơ đồ ERD 5 bảng: users, test_catalog, samples, sample_tests, qc_records"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ["python", "sqlite"]
published: true
desc: "Source code đồ án quản lý phòng lab xét nghiệm mẫu Python SQLite: workflow mẫu 6 trạng thái, tiếp nhận chỉ định, nhập kết quả cờ cao thấp, kiểm soát chất lượng QC, kèm báo cáo Word 19 trang, slide 14 trang, 6 sơ đồ trắng đen và 8 ảnh thật."
imageNote: "Ảnh chụp giao diện thật, dữ liệu demo hư cấu"
testStatus: "Đã chạy smoke test thật đạt ngày 19/12/2026"
keywords: ["phòng lab", "xét nghiệm mẫu", "workflow mẫu", "kiểm soát chất lượng QC", "kết quả xét nghiệm", "đồ án Python", "SQLite", "báo cáo Word", "ERD", "Use Case"]
features:
  - "Bảng workflow mẫu chia cột theo 6 trạng thái từ tiếp nhận đến trả kết quả"
  - "Tiếp nhận mẫu, nhập mã vạch tay và chọn nhiều chỉ định xét nghiệm"
  - "Nhập kết quả, tự đánh dấu cao, thấp hoặc bình thường theo khoảng tham chiếu"
  - "Kiểm soát chất lượng QC tự tính độ lệch và kết luận đạt hoặc không đạt"
  - "Chặn chuyển sang QC khi còn kết quả chưa nhập, chuyển trạng thái đúng quy trình"
  - "Danh mục xét nghiệm, thống kê doanh thu chỉ định và QC, phân quyền 3 vai trò"
documents:
  - label: "Mã nguồn chạy thật"
    format: "Source code trong gói zip"
    detail: "Đã chạy smoke test thật đạt ngày 19/12/2026"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    pages: 19
    diagrams: 6
    detail: "Bìa, mục lục, phân tích thiết kế, cơ sở dữ liệu, giao diện có ảnh chú thích, kiểm thử, kết luận và phụ lục demo. Nền trắng chữ đen."
  - label: "Slide thuyết trình"
    format: "PowerPoint (.pptx)"
    slides: 14
    detail: "Dùng ảnh giao diện thật và sơ đồ trắng đen của chương trình."
  - label: "Bộ sơ đồ thiết kế"
    format: "PNG và Mermaid"
    diagrams: 6
    detail: "Use Case, ERD, hai sơ đồ Activity, kiến trúc hệ thống và Sequence, nền trắng chữ đen."
  - label: "Ảnh giao diện thật"
    format: "PNG"
    detail: "8 ảnh chụp từ chương trình đang chạy kèm file chú thích."
  - label: "Cơ sở dữ liệu và dữ liệu mẫu"
    format: "database/schema.sql và database/seed.sql"
    detail: "5 bảng: users, test_catalog, samples, sample_tests, qc_records, dữ liệu demo hư cấu."
  - label: "Hướng dẫn cài đặt và kiểm thử"
    format: "README.md và TEST.md"
    detail: "Tài khoản demo theo vai trò, lệnh chạy, kết quả và giới hạn kiểm thử thật."
faq:
  - q: "Có nối máy xét nghiệm hay máy quét mã vạch thật không?"
    a: "Chưa. Mã vạch nhập tay và kết quả nhập trên giao diện; chương trình tập trung vào workflow mẫu, kết quả và QC cho đồ án."
  - q: "Báo cáo và slide có khớp code không?"
    a: "Có. Báo cáo Word 19 trang và slide 14 trang nền trắng chữ đen dùng đúng chức năng, 5 bảng dữ liệu, 8 ảnh giao diện thật và 6 sơ đồ của chương trình."
  - q: "Tài khoản demo là gì?"
    a: "admin, ktv và bacsi cùng mật khẩu demo123 theo vai trò quản trị, kỹ thuật viên và bác sĩ. Đây là tài khoản hư cấu; triển khai thật phải đổi mật khẩu."
  - q: "Đã kiểm thử những gì?"
    a: "Smoke test chạy thật ngày 19/12/2026 đạt: 13 mẫu phủ 6 trạng thái, doanh thu chỉ định 1.525.000đ, QC 3 bản ghi có 1 không đạt, chuyển trạng thái và chặn QC khi thiếu kết quả đều đúng."
setup:
  - title: "Cài Python 3.10 trở lên"
    description: "Không cần cài thư viện ngoài hay máy chủ cơ sở dữ liệu; SQLite đi kèm Python."
  - title: "Chạy chương trình"
    description: "Chạy python3 app.py rồi mở http://127.0.0.1:8761; cơ sở dữ liệu mẫu tự tạo ở lần chạy đầu."
  - title: "Đăng nhập demo"
    description: "Dùng admin / demo123, ktv / demo123 hoặc bacsi / demo123 tùy vai trò muốn demo."
changelog: ["v1.1: giao diện biểu tượng SVG không emoji, chụp 8 ảnh thật, sinh lại báo cáo Word, slide và 6 sơ đồ nền trắng chữ đen, kiểm thử lại ngày 19/12/2026"]
require: ["Python 3.10 trở lên", "SQLite đi kèm Python", "Trình duyệt web hiện đại"]
---

# Source code quản lý phòng lab xét nghiệm mẫu Python SQLite kèm báo cáo Word

Phòng lab nhỏ cần theo dõi mẫu đang ở khâu nào, chỉ định nào chưa có kết quả và đợt kiểm soát chất lượng có đạt hay không. Phần mềm này quản lý 13 mẫu mẫu phủ đủ 6 trạng thái workflow, tiếp nhận mẫu với nhiều chỉ định, nhập kết quả có cờ cao thấp theo khoảng tham chiếu, QC tự tính độ lệch và thống kê doanh thu. Chương trình viết bằng Python 3 thư viện chuẩn và SQLite, không cần cài thư viện ngoài, dữ liệu mẫu hoàn toàn hư cấu.

## Chức năng chính

- Bảng workflow mẫu chia cột theo 6 trạng thái từ tiếp nhận đến trả kết quả
- Tiếp nhận mẫu, nhập mã vạch tay và chọn nhiều chỉ định xét nghiệm
- Nhập kết quả, tự đánh dấu cao, thấp hoặc bình thường theo khoảng tham chiếu
- Kiểm soát chất lượng QC tự tính độ lệch và kết luận đạt hoặc không đạt
- Chặn chuyển sang QC khi còn kết quả chưa nhập, chuyển trạng thái đúng quy trình
- Danh mục xét nghiệm, thống kê doanh thu chỉ định và QC, phân quyền 3 vai trò

## Công nghệ và yêu cầu môi trường

- Python 3.10 trở lên, chỉ dùng thư viện chuẩn; đã kiểm thử trên Python 3.12
- SQLite đi kèm Python; lần chạy đầu tự tạo lab.db từ database/schema.sql và seed.sql
- Giao diện HTML, CSS, JavaScript; biểu tượng SVG, không emoji
- Lệnh chạy: python3 app.py, sau đó mở http://127.0.0.1:8761
- Tài khoản demo hư cấu: admin / demo123 (quản trị), ktv / demo123 (kỹ thuật viên), bacsi / demo123 (chỉ xem và trả kết quả)

## Cơ sở dữ liệu

Thiết kế dữ liệu gồm 5 bảng:

| Bảng | Nội dung |
|---|---|
| users | Tài khoản quản trị, kỹ thuật viên, bác sĩ |
| test_catalog | Danh mục xét nghiệm và khoảng tham chiếu |
| samples | Mẫu xét nghiệm và trạng thái workflow |
| sample_tests | Chỉ định của mẫu và kết quả |
| qc_records | Bản ghi kiểm soát chất lượng QC |

## Sơ đồ thiết kế trong gói

Gói bàn giao có 6 sơ đồ PNG nền trắng chữ đen kèm nguồn Mermaid: Use Case, ERD, hai sơ đồ Activity, kiến trúc hệ thống và Sequence. Hai sơ đồ quan trọng nhất xem trước dưới đây; bốn sơ đồ còn lại nằm trong gói và trong báo cáo Word.

![Sơ đồ Use Case Source code quản lý phòng lab xét nghiệm mẫu Python SQLite kèm báo cáo Word](/img/w00018-v2/preview-so-do-use-case.webp)

![Sơ đồ ERD 5 bảng users, test_catalog, samples, sample_tests, qc_records](/img/w00018-v2/preview-so-do-erd.webp)

## Bạn nhận được gì

Gói zip khoảng 2,9 MB gồm:

- Mã nguồn đầy đủ chạy ngay theo hướng dẫn trong README.md.
- **Báo cáo Word .docx 19 trang** nền trắng chữ đen: bìa, mục lục, phân tích thiết kế, cơ sở dữ liệu, giao diện có ảnh chú thích, kiểm thử, kết luận và phụ lục demo.
- **Slide thuyết trình .pptx 14 slide** nền trắng chữ đen dùng ảnh và sơ đồ thật.
- **6 sơ đồ PNG kèm nguồn Mermaid:** Use Case, ERD, Activity luồng chính, Activity quản lý dữ liệu, kiến trúc và Sequence.
- **8 ảnh giao diện thật** kèm file chú thích, chụp từ chương trình đang chạy với dữ liệu demo hư cấu.
- `database/schema.sql` và `database/seed.sql`, README.md, REPORT.md, TEST.md và file bàn giao.

Chưa có video demo và demo trực tiếp để tự bấm thử cho mã này; trang này có 8 ảnh chụp giao diện thật, xem trước báo cáo Word, slide và sơ đồ để bạn đánh giá trước khi mua.

## Giới hạn thật của bản demo

- Dữ liệu mẫu hoàn toàn hư cấu, không dùng cho bệnh nhân thật; chưa có bảo mật y tế, chữ ký số và lưu trữ hồ sơ theo quy định.
- Mã vạch nhập tay, chưa nối máy quét và máy phân tích xét nghiệm.
- Chưa kiểm thử tải lớn và triển khai nhiều chi nhánh.

## Kiểm thử

Smoke test tests/smoke_test.py được chạy lại thật ngày 19/12/2026 và đạt: đăng nhập quản trị, workflow hiển thị 13 mẫu phủ đủ 6 trạng thái, doanh thu chỉ định 1.525.000đ, QC tổng 3 bản ghi và 1 không đạt. Luồng chuyển trạng thái mẫu và chặn chuyển QC khi còn kết quả chưa nhập cũng đã thao tác thật, kèm 8 ảnh giao diện trên trang này.

## Hỗ trợ và bàn giao

- Bàn giao file zip chứa toàn bộ mã nguồn, tài liệu Word, slide, sơ đồ, ảnh và dữ liệu mẫu như danh sách trên.
- Hỗ trợ hướng dẫn cài đặt và chạy theo README, giải đáp cách đổi dữ liệu mẫu và thông tin trên bìa báo cáo.
- Nếu chương trình lỗi khác mô tả trong điều kiện môi trường đã ghi, hỗ trợ kiểm tra và sửa trong phạm vi chức năng đã mô tả.
- Nhắn mã **W00018** qua kênh liên hệ trên trang để xác nhận môi trường máy, môn học, cách thanh toán và bàn giao trước khi chuyển tiền.
