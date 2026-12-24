---
title: "Code quản lý tiệm sửa xe máy và phụ tùng Laravel PHP MySQL, phiếu sửa theo thợ, kho phụ tùng, bảo hành, POS"
date: 2026-12-23
category: "web"
price: 69000
sale: 0
thumbnail: "/img/w044/02-tong-quan.webp"
video:
  src: "/video/W044-demo-tiem-sua-xe-may.mp4"
  poster: "/video/W044-poster.webp"
  duration: "9:25"
  durationSeconds: 565
  caption: "Tổng quan tiệm sửa xe, tiếp nhận xe theo biển số, phiếu sửa phân thợ và bàn nâng, báo giá chờ khách duyệt, kho phụ tùng, thu cọc và thanh toán POS, nhắc bảo dưỡng, báo cáo doanh thu."
images:
  - "/img/w044/01-dang-nhap.webp"
  - "/img/w044/02-tong-quan.webp"
  - "/img/w044/03-phieu-sua-chua.webp"
  - "/img/w044/04-chi-tiet-bao-gia.webp"
  - "/img/w044/05-kho-phu-tung.webp"
  - "/img/w044/07-nhac-bao-duong.webp"
  - "/img/w044/08-pos-thu-tien.webp"
  - "/img/w044/09-bao-cao-doanh-thu.webp"
imageCaptions:
  - "Đăng nhập split ảnh tiệm sửa xe thật, hai ô trống"
  - "Tổng quan tiệm sửa xe, phiếu đang mở, phụ tùng sắp hết và nhắc bảo dưỡng"
  - "Danh sách phiếu sửa chữa, tiếp nhận xe và lọc theo trạng thái, thợ"
  - "Chi tiết phiếu, báo giá dịch vụ và phụ tùng, thu cọc và bảo hành từng hạng mục"
  - "Kho phụ tùng kèm ảnh thật khớp từng phụ tùng, tồn kho và cảnh báo sắp hết"
  - "Nhắc bảo dưỡng theo km và ngày, phân loại sắp đến hạn và quá hạn"
  - "Quầy POS thu cọc và thanh toán cho các phiếu đang mở"
  - "Báo cáo doanh thu theo ngày, theo thợ, phụ tùng bán chạy và công nợ"
gallery:
  - src: "/img/w044/02-tong-quan.webp"
    caption: "Tổng quan xe đang sửa, báo giá chờ duyệt, doanh thu hôm nay và phụ tùng sắp hết"
    group: "ui"
    label: "Tổng quan"
  - src: "/img/w044/04-chi-tiet-bao-gia.webp"
    caption: "Báo giá dịch vụ và phụ tùng, khách duyệt rồi mới sửa, bảo hành từng hạng mục"
    group: "ui"
    label: "Chi tiết báo giá"
  - src: "/img/w044/05-kho-phu-tung.webp"
    caption: "Kho phụ tùng ảnh thật khớp loại, xuất cho phiếu trừ tồn ngay, chặn vượt tồn"
    group: "ui"
    label: "Kho phụ tùng"
  - src: "/img/w044/08-pos-thu-tien.webp"
    caption: "Quầy POS thu cọc và thanh toán, chặn thu vượt số còn phải thu"
    group: "ui"
    label: "POS thu tiền"
  - src: "/img/w044/preview-so-do-use-case.webp"
    caption: "Sơ đồ Use Case của chủ tiệm, thợ sửa xe và thu ngân"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w044/preview-so-do-erd.webp"
    caption: "Sơ đồ ERD 12 bảng của hệ thống quản lý tiệm sửa xe máy và phụ tùng"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ['laravel', 'php', 'mysql']
published: true
desc: "Source code đồ án quản lý tiệm sửa xe máy và phụ tùng Laravel PHP MySQL: tiếp nhận xe theo biển số, phiếu sửa phân thợ và bàn nâng chặn trùng lịch chồng giờ, báo giá dịch vụ và phụ tùng khách duyệt rồi mới sửa, kho phụ tùng ảnh thật xuất trừ tồn chặn vượt tồn, bảo hành từng hạng mục, nhắc bảo dưỡng theo km và ngày, quầy POS thu cọc và thanh toán, báo cáo doanh thu, kèm báo cáo Word, slide 14 trang và 10 sơ đồ."
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["quản lý tiệm sửa xe máy", "phần mềm sửa xe Laravel", "quản lý phiếu sửa chữa", "quản lý kho phụ tùng xe máy", "nhắc thay nhớt theo km", "bảo hành sửa chữa xe máy"]
features:
  - "Tiếp nhận xe theo biển số và khách hàng, tạo phiếu sửa phân thợ và bàn nâng, chặn trùng lịch thợ và trùng bàn nâng trong cùng khung giờ, lịch kề nhau vẫn xếp được"
  - "Báo giá gồm dịch vụ và phụ tùng, khách duyệt rồi mới bắt đầu sửa; quy trình trạng thái tiếp nhận, báo giá, chờ duyệt, đang sửa, chờ phụ tùng, hoàn thành, giao xe, hủy"
  - "Kho phụ tùng theo mã SKU, nhóm, thương hiệu, giá nhập, giá bán, tồn tối thiểu cảnh báo sắp hết, ảnh thật khớp từng phụ tùng; xuất phụ tùng cho phiếu trừ tồn ngay và chặn xuất vượt tồn, gỡ hạng mục hoặc hủy phiếu hoàn kho"
  - "Bảo hành sửa chữa theo từng hạng mục, hạn tính từ ngày giao xe; hạng mục quá hạn bảo hành bị từ chối và hướng dẫn lập phiếu mới"
  - "Nhắc bảo dưỡng theo mốc km và ngày, cảnh báo sắp đến hạn và quá hạn; giao xe tự hẹn nhắc thay nhớt sau 2.000 km"
  - "Quầy POS thu tiền cọc và thanh toán, chặn thu vượt số còn phải thu, chưa thu đủ không giao xe; báo cáo doanh thu theo ngày, theo thợ, phụ tùng bán chạy và công nợ"
  - "Đăng nhập split ảnh thật hai ô trống, phân quyền chủ tiệm, thợ sửa xe và thu ngân kiểm tra ở máy chủ, chống CSRF cho mọi biểu mẫu"
documents:
  - label: "Mã nguồn Laravel"
    format: "Laravel PHP, MySQL"
    detail: "Mã nguồn kèm database.sql 12 bảng, migration và seeder cùng schema, bản SQLite chạy ngay và ảnh thật phụ tùng trong source"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    diagrams: 10
    detail: "Báo cáo gồm chức năng, nghiệp vụ phiếu sửa và kho phụ tùng, cơ sở dữ liệu, cài đặt và kiểm chứng"
  - label: "Slide thuyết trình"
    format: "PowerPoint (.pptx)"
    slides: 14
    detail: "Giới thiệu đề tài, chức năng, thiết kế và kết quả"
  - label: "Bộ sơ đồ thiết kế"
    format: "PNG, SVG"
    diagrams: 10
    detail: "Ngữ cảnh, kiến trúc, Use Case, Activity, State, Sequence, Class, ERD, flowchart và triển khai"
  - label: "Ảnh giao diện"
    format: "PNG"
    detail: "8 ảnh giao diện thật và bìa sản phẩm giá 69.000đ"
  - label: "Cơ sở dữ liệu"
    format: "database.sql"
    detail: "12 bảng người dùng, khách hàng, xe, thợ, bàn nâng, dịch vụ, phụ tùng, phiếu sửa, hạng mục, thanh toán, nhắc bảo dưỡng và bảo hành"
  - label: "Hướng dẫn cài đặt"
    format: "Markdown"
    detail: "Chạy nhanh bằng SQLite cùng schema, hoặc nạp database.sql vào MySQL 8"
  - label: "Video giới thiệu thao tác"
    format: "MP4 1600x900, 9:25"
    detail: "Tổng quan tiệm sửa xe, tiếp nhận xe theo biển số, phiếu sửa phân thợ và bàn nâng, báo giá chờ khách duyệt, kho phụ tùng, thu cọc và thanh toán POS, nhắc bảo dưỡng, báo cáo doanh thu. Xem ngay ở tab Video giới thiệu phía trên, file video cũng nằm trong gói bàn giao"
faq:
  - q: "Hệ thống chặn trùng lịch thợ và bàn nâng ra sao?"
    a: "Khi tạo phiếu, hệ thống so khung giờ với các phiếu đang mở của cùng thợ và cùng bàn nâng. Phiếu chồng giờ bị chặn kèm thông tin phiếu đang chiếm lịch; lịch kề nhau vẫn nhận được."
  - q: "Xuất phụ tùng và tồn kho xử lý thế nào?"
    a: "Thêm phụ tùng vào phiếu sửa sẽ trừ tồn ngay và chặn xuất vượt tồn kho. Gỡ hạng mục hoặc hủy phiếu sẽ hoàn kho đúng số lượng."
  - q: "Bảo hành và nhắc bảo dưỡng hoạt động ra sao?"
    a: "Hạn bảo hành tính theo từng hạng mục từ ngày giao xe, hạng mục quá hạn bị từ chối. Nhắc bảo dưỡng theo mốc km và ngày, cảnh báo sắp đến hạn và quá hạn."
  - q: "Đã kiểm chứng chưa?"
    a: "Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định."
  - q: "Có video giới thiệu không?"
    a: "Có video giới thiệu thao tác 9:25 ở tab Video giới thiệu phía trên, quay trực tiếp trên chương trình."
setup:
  - title: "Cài PHP và Composer"
    description: "Dùng PHP 8.2 trở lên và Composer; triển khai thật dùng MySQL 8, học tập chạy nhanh bằng SQLite cùng schema kèm sẵn."
  - title: "Cài đặt mã nguồn"
    description: "Chạy composer install, sao chép .env.example thành .env, tạo khóa ứng dụng và cấu hình cơ sở dữ liệu theo hướng dẫn kèm gói."
  - title: "Nạp dữ liệu và chạy"
    description: "Chạy migration kèm seeder hoặc nạp database.sql vào MySQL, rồi khởi động máy chủ Laravel và mở trang đăng nhập."
changelog: ["v1.1: bổ sung video quay thao tác thật 9:25", "v1.0: hoàn thiện gói đồ án gồm mã nguồn Laravel PHP MySQL, báo cáo Word, slide 14 trang và 10 sơ đồ"]
require: ["PHP 8.2 trở lên", "Composer", "MySQL 8 hoặc SQLite", "Trình duyệt web hiện đại"]
---

# Code quản lý tiệm sửa xe máy và phụ tùng Laravel PHP MySQL

Phần mềm quản lý tiệm sửa xe máy Thành Phát bằng Laravel PHP và MySQL: tiếp nhận xe theo biển số, lập phiếu sửa chữa phân thợ và bàn nâng, báo giá dịch vụ và phụ tùng cho khách duyệt trước khi sửa, kho phụ tùng, bảo hành từng hạng mục, nhắc bảo dưỡng theo km và quầy POS thu tiền. Giá HTLT: 69.000đ. Phù hợp làm đồ án, bài tập lớn môn lập trình web Laravel hoặc nền tảng vận hành tiệm sửa xe quy mô nhỏ.

![Tổng quan tiệm sửa xe máy](/img/w044/02-tong-quan.webp)

*Tổng quan: xe đang sửa, báo giá chờ duyệt, doanh thu hôm nay, phụ tùng sắp hết và nhắc bảo dưỡng gần nhất.*

![Kho phụ tùng xe máy](/img/w044/05-kho-phu-tung.webp)

*Kho phụ tùng: ảnh thật khớp từng phụ tùng, tồn kho, giá bán và hạn bảo hành.*

![Quầy POS thu tiền tiệm sửa xe](/img/w044/08-pos-thu-tien.webp)

*POS: thu cọc và thanh toán cho phiếu đang mở, chặn thu vượt số còn phải thu.*

## Chức năng nổi bật

- Chặn trùng lịch thợ và trùng bàn nâng chồng giờ, lịch kề nhau vẫn xếp được.
- Xuất phụ tùng trừ tồn ngay, chặn xuất vượt tồn, gỡ hạng mục hoàn kho.
- Bảo hành từng hạng mục, quá hạn bị từ chối rõ ràng.
- Nhắc bảo dưỡng theo mốc km và ngày, giao xe tự hẹn nhắc thay nhớt.
- POS thu cọc và thanh toán, chưa thu đủ không giao xe.

Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định.

## Cơ sở dữ liệu

| Nhóm bảng | Nội dung |
|---|---|
| Người dùng và khách hàng | Tài khoản chủ tiệm, thợ, thu ngân, khách hàng và xe theo biển số |
| Vận hành tiệm | Thợ sửa xe, bàn nâng và bảng giá dịch vụ |
| Phiếu sửa | Phiếu sửa chữa, hạng mục dịch vụ và phụ tùng, thanh toán POS |
| Kho và hậu mãi | Phụ tùng, nhắc bảo dưỡng theo km và yêu cầu bảo hành |

![Sơ đồ ERD cơ sở dữ liệu tiệm sửa xe](/img/w044/preview-so-do-erd.webp)

*Sơ đồ ERD: 12 bảng dữ liệu của hệ thống quản lý tiệm sửa xe máy và phụ tùng.*
