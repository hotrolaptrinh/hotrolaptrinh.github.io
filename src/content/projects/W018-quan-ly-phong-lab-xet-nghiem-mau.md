---
title: "Source code quản lý phòng lab xét nghiệm mẫu Python SQLite, workflow 6 trạng thái, kết quả và kiểm soát QC"
date: 2026-12-26
category: "web"
price: 69000
sale: 0
video:
  src: "/video/w018-demo.mp4"
  poster: "/video/W018-poster.webp"
  duration: "6:33"
  durationSeconds: 393
  caption: "Video giới thiệu: đăng nhập ba vai trò, bảng workflow sáu trạng thái, tiếp nhận mẫu mã vạch, nhập kết quả, chặn chuyển kiểm soát chất lượng khi chưa đủ kết quả, ghi QC, thống kê và bác sĩ trả kết quả."
thumbnail: "/img/w018-v4/02-workflow-mau.webp"
images:
  - "/img/w018-v4/02-workflow-mau.webp"
  - "/img/w018-v4/03-bang-ket-qua.webp"
  - "/img/w018-v4/04-tiep-nhan-mau.webp"
  - "/img/w018-v4/05-chi-tiet-mau.webp"
  - "/img/w018-v4/06-danh-muc-xet-nghiem.webp"
  - "/img/w018-v4/07-kiem-soat-chat-luong.webp"
  - "/img/w018-v4/08-thong-ke.webp"
  - "/img/w018-v4/01-dang-nhap.webp"
imageCaptions:
  - "Bảng workflow mẫu sáu trạng thái, 18 mẫu phân bố đủ sáu cột"
  - "Bảng kết quả xét nghiệm gần nhất có phân trang"
  - "Tiếp nhận mẫu, gán mã vạch và chọn nhiều chỉ định"
  - "Chi tiết mẫu, nhập kết quả và chuyển trạng thái workflow"
  - "Danh mục xét nghiệm kèm khoảng tham chiếu"
  - "Kiểm soát chất lượng QC tự tính độ lệch"
  - "Thống kê mẫu, doanh thu chỉ định và QC"
  - "Màn hình đăng nhập chia đôi ảnh phòng chờ cơ sở y tế"
gallery:
  - src: "/img/w018-v4/02-workflow-mau.webp"
    caption: "Bảng workflow mẫu sáu trạng thái, 18 mẫu phân bố đủ sáu cột"
    group: "ui"
    label: "Workflow mẫu"
  - src: "/img/w018-v4/04-tiep-nhan-mau.webp"
    caption: "Tiếp nhận mẫu, gán mã vạch và chọn nhiều chỉ định"
    group: "ui"
    label: "Tiếp nhận mẫu"
  - src: "/img/w018-v4/05-chi-tiet-mau.webp"
    caption: "Chi tiết mẫu, nhập kết quả và chuyển trạng thái workflow"
    group: "ui"
    label: "Chi tiết mẫu"
  - src: "/img/w018-v4/07-kiem-soat-chat-luong.webp"
    caption: "Kiểm soát chất lượng QC tự tính độ lệch, lệch quá 10% tự kết luận không đạt"
    group: "ui"
    label: "Kiểm soát QC"
  - src: "/img/w018-v4/08-thong-ke.webp"
    caption: "Thống kê mẫu, doanh thu chỉ định và QC"
    group: "ui"
    label: "Thống kê"
  - src: "/img/w018-v4/01-dang-nhap.webp"
    caption: "Màn hình đăng nhập chia đôi ảnh phòng chờ cơ sở y tế"
    group: "ui"
    label: "Đăng nhập"
  - src: "/img/w018-v4/preview-word.webp"
    caption: "Ảnh xem trước báo cáo Word 22 trang: trang nội dung"
    group: "word"
    label: "Nội dung báo cáo"
  - src: "/img/w018-v4/preview-word-2.webp"
    caption: "Ảnh xem trước báo cáo Word 22 trang: trang nội dung tiếp theo"
    group: "word"
    label: "Nội dung báo cáo"
  - src: "/img/w018-v4/preview-slide-1.webp"
    caption: "Ảnh xem trước slide thuyết trình 14 trang: slide bìa"
    group: "slide"
    label: "Slide bìa"
  - src: "/img/w018-v4/preview-slide-7.webp"
    caption: "Ảnh xem trước slide thuyết trình 14 trang: chức năng chính"
    group: "slide"
    label: "Slide chức năng"
  - src: "/img/w018-v4/preview-so-do-erd.webp"
    caption: "Sơ đồ ERD 5 bảng users, test_catalog, samples, sample_tests, qc_records"
    group: "diagram"
    label: "Sơ đồ ERD"
  - src: "/img/w018-v4/preview-so-do-use-case.webp"
    caption: "Sơ đồ Use Case quản trị viên, kỹ thuật viên và bác sĩ"
    group: "diagram"
    label: "Sơ đồ Use Case"
tags: ["python"]
published: true
desc: "Source code đồ án quản lý phòng lab xét nghiệm mẫu Python SQLite: workflow mẫu 6 trạng thái, tiếp nhận mã vạch, nhập kết quả tự đánh dấu cao thấp, kiểm soát chất lượng QC, phân quyền ba vai trò, kèm báo cáo Word 22 trang, slide 14 trang, 10 sơ đồ và video thuyết minh."
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["quản lý phòng lab", "xét nghiệm mẫu", "workflow xét nghiệm", "kiểm soát chất lượng QC", "Python SQLite", "đồ án Python"]
features:
  - "Bảng workflow sáu cột: đã tiếp nhận, đang xét nghiệm, chờ kiểm soát chất lượng, đã duyệt, đã trả kết quả, từ chối mẫu"
  - "Tiếp nhận mẫu mã vạch duy nhất, chọn nhiều chỉ định, kiểm tra dữ liệu hai lớp"
  - "Nhập kết quả tự đánh dấu Cao, Thấp, Bình thường theo khoảng tham chiếu"
  - "Chặn chuyển sang kiểm soát chất lượng khi còn kết quả chưa nhập, chặn chuyển trạng thái ngoài workflow"
  - "Kiểm soát chất lượng QC tự tính độ lệch phần trăm, lệch quá 10% tự kết luận không đạt"
  - "Đăng nhập phân quyền quản trị viên, kỹ thuật viên và bác sĩ, chặn ở phía máy chủ"
documents:
  - label: "Mã nguồn"
    format: "Source code trong gói zip"
    detail: "Đã kiểm chứng"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    pages: 22
    diagrams: 10
    detail: "Mục lục, danh mục hình và bảng, phân tích thiết kế, cơ sở dữ liệu 5 bảng, giao diện, kiểm chứng, kết luận và tài liệu tham khảo."
  - label: "Slide thuyết trình"
    format: "PowerPoint (.pptx)"
    slides: 14
    detail: "Dùng ảnh giao diện thật và sơ đồ của chương trình."
  - label: "Bộ sơ đồ thiết kế"
    format: "PNG, SVG và Mermaid"
    diagrams: 10
    detail: "Ngữ cảnh, kiến trúc, triển khai, Use Case, hai Activity, State, Sequence, Class và ERD 5 bảng."
  - label: "Ảnh giao diện"
    format: "PNG"
    detail: "10 ảnh giao diện thật gồm bản điện thoại."
  - label: "Cơ sở dữ liệu và dữ liệu mẫu"
    format: "database/schema.sql và database/seed.sql"
    detail: "5 bảng SQLite: users, test_catalog, samples, sample_tests, qc_records, 3 khóa ngoại."
  - label: "Hướng dẫn cài đặt"
    format: "README.md"
    detail: "Tài khoản mẫu theo vai trò và lệnh chạy."
  - label: "Video giới thiệu thao tác"
    format: "MP4 1600x900, 6:33"
    detail: "Đăng nhập, workflow, tiếp nhận mẫu, nhập kết quả, QC, thống kê và bác sĩ trả kết quả. File video nằm trong gói bàn giao kèm phụ đề rời và kịch bản thuyết minh."
faq:
  - q: "Chương trình có cần cài máy chủ cơ sở dữ liệu không?"
    a: "Không. SQLite tạo tự động lần chạy đầu từ schema và dữ liệu vận hành ban đầu kèm gói, chạy một lệnh python3 app.py."
  - q: "Bác sĩ có sửa được kết quả xét nghiệm không?"
    a: "Không. Bác sĩ chỉ xem mẫu, kết quả và chuyển mẫu đã duyệt sang trả kết quả; nhập kết quả và ghi QC thuộc kỹ thuật viên, hệ thống chặn ở phía máy chủ."
  - q: "Mẫu chưa đủ kết quả có chuyển sang duyệt được không?"
    a: "Không. Hệ thống chặn chuyển sang chờ kiểm soát chất lượng khi còn chỉ định chưa nhập kết quả và báo rõ số xét nghiệm còn thiếu."
  - q: "Có nối máy phân tích xét nghiệm hay máy quét mã vạch thật không?"
    a: "Chưa. Mã vạch nhập tay và kết quả nhập trên giao diện; chương trình tập trung vào workflow mẫu, kết quả và QC."
  - q: "Đã kiểm chứng chưa?"
    a: "Đã kiểm chứng."
setup:
  - title: "Cài Python 3.10 trở lên"
    description: "Chỉ dùng thư viện chuẩn, không cần cài thêm thư viện hay máy chủ cơ sở dữ liệu."
  - title: "Chạy chương trình"
    description: "Giải nén gói, mở terminal tại thư mục mã nguồn, chạy python3 app.py rồi mở http://127.0.0.1:8761."
  - title: "Đăng nhập bằng tài khoản mẫu"
    description: "Đăng nhập bằng tài khoản theo vai trò trong hướng dẫn cài đặt kèm gói."
changelog: ["v1.2: Word 22 trang, slide 14 trang, 10 sơ đồ đúng schema và mã nguồn, video thuyết minh tiếng Việt 6:33 kèm phụ đề riêng, ảnh bìa không giá", "v1.1: cập nhật giao diện, ảnh giao diện, báo cáo Word, slide và sơ đồ", "v1.0: bản đầu quản lý phòng lab xét nghiệm mẫu"]
require: ["Python 3.10 trở lên", "SQLite đi kèm Python", "Trình duyệt web hiện đại"]
---

# Source code quản lý phòng lab xét nghiệm mẫu Python SQLite, workflow 6 trạng thái, kết quả và kiểm soát QC

Phần mềm quản lý phòng lab xét nghiệm mẫu viết bằng Python 3 thư viện chuẩn và SQLite, giao diện tiếng Việt nền trắng xanh y tế: tiếp nhận mẫu theo mã vạch, bảng workflow sáu trạng thái, nhập kết quả tự đánh dấu cao thấp theo khoảng tham chiếu, kiểm soát chất lượng QC tự tính độ lệch, duyệt và trả kết quả theo phân quyền ba vai trò.

## Chức năng chính

- Đăng nhập phân quyền quản trị viên, kỹ thuật viên và bác sĩ, chặn ở phía máy chủ kể cả khi gửi yêu cầu trực tiếp.
- Bảng workflow sáu cột: đã tiếp nhận, đang xét nghiệm, chờ kiểm soát chất lượng, đã duyệt, đã trả kết quả, từ chối mẫu.
- Tìm mẫu theo tên bệnh nhân, mã vạch, bác sĩ chỉ định; lọc theo trạng thái; bảng kết quả gần nhất phân trang.
- Tiếp nhận mẫu mã vạch duy nhất, chọn nhiều chỉ định, kiểm tra dữ liệu hai lớp.
- Nhập kết quả tự đánh dấu Cao, Thấp, Bình thường, Chưa có so với khoảng tham chiếu.
- Chặn chuyển sang kiểm soát chất lượng khi còn kết quả chưa nhập; chặn chuyển trạng thái ngoài sơ đồ workflow.
- Kiểm soát chất lượng QC tự tính độ lệch phần trăm, lệch quá 10% tự kết luận không đạt.
- Danh mục xét nghiệm, thống kê mẫu, doanh thu chỉ định và QC; API JSON cho tích hợp.

## Công nghệ và yêu cầu môi trường

- Python 3.10 trở lên, thư viện chuẩn, trình duyệt web bất kỳ.
- Cơ sở dữ liệu SQLite tạo tự động, không cần máy chủ cơ sở dữ liệu riêng.
- Máy phân tích xét nghiệm, máy quét mã vạch và máy in tem chưa nối thật; mã vạch nhập tay.

## Cơ sở dữ liệu

Thiết kế dữ liệu gồm 5 bảng: users, test_catalog, samples, sample_tests, qc_records, với 3 khóa ngoại.

![Sơ đồ ERD 5 bảng dữ liệu phòng lab xét nghiệm mẫu](/img/w018-v4/preview-so-do-erd.webp)

## Bạn nhận được gì

- Mã nguồn đầy đủ chạy ngay theo hướng dẫn trong README.md.
- **Báo cáo Word .docx 22 trang**: mục lục, danh mục hình và bảng, phân tích thiết kế, cơ sở dữ liệu 5 bảng, giao diện, kiểm chứng, kết luận và tài liệu tham khảo.
- **Slide thuyết trình .pptx 14 slide** dùng ảnh giao diện thật và sơ đồ.
- **10 sơ đồ PNG kèm nguồn SVG và Mermaid.**
- **10 ảnh giao diện** thật gồm bản điện thoại.
- Video giới thiệu thao tác thật 6:33 kèm phụ đề rời, kịch bản thuyết minh và poster.

## Kiểm chứng

Đã kiểm chứng.

## Hỗ trợ và bàn giao

- Bàn giao file zip chứa toàn bộ mã nguồn, tài liệu Word, slide, sơ đồ, ảnh, video và dữ liệu mẫu như danh sách trên.
- Hỗ trợ hướng dẫn cài đặt và chạy theo README, giải đáp cách đổi dữ liệu mẫu và thông tin trên bìa báo cáo.
- Nếu chương trình lỗi khác mô tả trong điều kiện môi trường đã ghi, hỗ trợ kiểm tra và sửa trong phạm vi chức năng đã mô tả.
- Nhắn qua kênh liên hệ trên trang để xác nhận môi trường máy, môn học, cách thanh toán và bàn giao trước khi chuyển tiền.
