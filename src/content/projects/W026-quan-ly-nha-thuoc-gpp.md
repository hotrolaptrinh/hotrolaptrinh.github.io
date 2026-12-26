---
title: "Source code quản lý nhà thuốc GPP PHP theo lô hạn dùng POS FEFO kèm báo cáo Word"
date: 2026-12-26
category: "web"
price: 69000
sale: 0
video:
  src: "/video/w026-demo.mp4"
  poster: "/video/W026-poster.webp"
  duration: "6:58"
  durationSeconds: 418
  caption: "Video giới thiệu: đăng nhập, tổng quan, bán hàng POS trừ tồn FEFO, danh mục thuốc, lô nhập và hạn dùng, cảnh báo GPP, hóa đơn truy vết lô xuất và báo cáo doanh thu."
thumbnail: "/img/w026-v2/02-tong-quan.webp"
images:
  - "/img/w026-v2/02-tong-quan.webp"
  - "/img/w026-v2/03-ban-hang-pos.webp"
  - "/img/w026-v2/05-lo-nhap-han-dung.webp"
  - "/img/w026-v2/06-canh-bao-gpp.webp"
  - "/img/w026-v2/04-danh-muc-thuoc.webp"
  - "/img/w026-v2/07-hoa-don-ban-le.webp"
  - "/img/w026-v2/09-bao-cao-doanh-thu.webp"
  - "/img/w026-v2/01-dang-nhap.webp"
  - "/img/w026-v2/preview-word.webp"
  - "/img/w026-v2/preview-slide.webp"
  - "/img/w026-v2/preview-so-do-erd.webp"
  - "/img/w026-v2/preview-so-do-use-case.webp"
imageCaptions:
  - "Tổng quan doanh thu, biểu đồ 7 ngày, cảnh báo hạn dùng và tồn kho"
  - "Bán hàng POS hai cột, tìm thuốc có dấu và không dấu"
  - "Lô nhập và hạn dùng, xuất kho FEFO lô hạn gần nhất trước"
  - "Cảnh báo GPP lô hết hạn, sắp hết hạn và tồn thấp"
  - "Danh mục thuốc theo nhóm, hoạt chất và tồn khả dụng"
  - "Hóa đơn bán lẻ truy vết lô xuất và hạn dùng của lô"
  - "Báo cáo doanh thu, thuốc bán chạy và giá trị tồn kho"
  - "Đăng nhập chia hai phần với ảnh kệ thuốc thật"
  - "Báo cáo Word 26 trang"
  - "Slide thuyết trình 15 slide"
  - "Sơ đồ ERD 7 bảng, 7 khóa ngoại"
  - "Sơ đồ Use Case"
gallery:
  - src: "/img/w026-v2/02-tong-quan.webp"
    caption: "Tổng quan doanh thu, biểu đồ 7 ngày, cảnh báo hạn dùng và tồn kho"
    group: "ui"
    label: "Tổng quan"
  - src: "/img/w026-v2/03-ban-hang-pos.webp"
    caption: "Bán hàng POS hai cột, tìm thuốc có dấu và không dấu"
    group: "ui"
    label: "Bán hàng POS"
  - src: "/img/w026-v2/05-lo-nhap-han-dung.webp"
    caption: "Lô nhập và hạn dùng, xuất kho FEFO lô hạn gần nhất trước"
    group: "ui"
    label: "Lô và hạn dùng"
  - src: "/img/w026-v2/06-canh-bao-gpp.webp"
    caption: "Cảnh báo GPP lô hết hạn, sắp hết hạn và tồn thấp"
    group: "ui"
    label: "Cảnh báo GPP"
  - src: "/img/w026-v2/04-danh-muc-thuoc.webp"
    caption: "Danh mục thuốc theo nhóm, hoạt chất và tồn khả dụng"
    group: "ui"
    label: "Danh mục thuốc"
  - src: "/img/w026-v2/07-hoa-don-ban-le.webp"
    caption: "Hóa đơn bán lẻ truy vết lô xuất và hạn dùng của lô"
    group: "ui"
    label: "Hóa đơn bán lẻ"
  - src: "/img/w026-v2/09-bao-cao-doanh-thu.webp"
    caption: "Báo cáo doanh thu, thuốc bán chạy và giá trị tồn kho"
    group: "ui"
    label: "Báo cáo doanh thu"
  - src: "/img/w026-v2/01-dang-nhap.webp"
    caption: "Đăng nhập chia hai phần với ảnh kệ thuốc thật"
    group: "ui"
    label: "Đăng nhập"
  - src: "/img/w026-v2/preview-word.webp"
    caption: "Ảnh xem trước báo cáo Word 26 trang"
    group: "word"
    label: "Nội dung báo cáo"
  - src: "/img/w026-v2/preview-slide.webp"
    caption: "Ảnh xem trước slide thuyết trình 15 trang"
    group: "slide"
    label: "Slide thuyết trình"
  - src: "/img/w026-v2/preview-so-do-use-case.webp"
    caption: "Sơ đồ Use Case"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w026-v2/preview-so-do-erd.webp"
    caption: "Sơ đồ ERD 7 bảng, 7 khóa ngoại"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ["php", "sqlite", "mysql"]
published: true
desc: "Source code đồ án quản lý nhà thuốc GPP PHP MVC SQLite kèm schema MySQL: danh mục thuốc, lô nhập và hạn dùng, bán lẻ POS trừ tồn FEFO, chặn bán thuốc hết hạn và bán vượt tồn khả dụng, cảnh báo sắp hết hạn và tồn thấp, nhà cung cấp, hóa đơn truy vết lô, báo cáo doanh thu xuất CSV, phân quyền quản trị viên dược sĩ thu ngân, kèm báo cáo Word 26 trang, slide 15 trang, 10 sơ đồ và ảnh giao diện thật."
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["quản lý nhà thuốc", "phần mềm nhà thuốc GPP", "quản lý lô hạn dùng", "bán hàng POS nhà thuốc FEFO", "chặn bán thuốc hết hạn", "đồ án quản lý nhà thuốc PHP"]
features:
  - "POS bán lẻ hai cột: tìm thuốc có dấu và không dấu, giỏ hàng, giảm giá, tiền thừa, in hóa đơn ghi rõ lô xuất"
  - "FEFO đúng chuẩn GPP: trừ lô còn hạn có hạn dùng gần nhất trước, một dòng bán bắc cầu nhiều lô khi cần"
  - "Chặn bán an toàn: lô đã hết hạn bị khóa bán, bán vượt tồn khả dụng bị chặn kèm thông báo số tồn còn lại"
  - "Cảnh báo sớm lô sắp hết hạn trong 30 ngày, tồn dưới mức tối thiểu và giá trị lô sắp hết hạn"
  - "Báo cáo doanh thu theo ngày và thu ngân, thuốc bán chạy, giá trị tồn kho, xuất CSV doanh thu và tồn kho theo lô"
  - "Phân quyền quản trị viên, dược sĩ, thu ngân, kiểm tra quyền ở máy chủ cho từng thao tác ghi"
documents:
  - label: "Mã nguồn"
    format: "Source code trong gói zip"
    detail: "Đã kiểm chứng"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    pages: 26
    diagrams: 10
    detail: "Mục lục, danh mục hình bảng, phân tích thiết kế, cơ sở dữ liệu 7 bảng, giao diện, kiểm chứng, kết luận."
  - label: "Slide thuyết trình"
    format: "PowerPoint (.pptx)"
    slides: 15
    detail: "Dùng ảnh giao diện và sơ đồ của chương trình."
  - label: "Bộ sơ đồ thiết kế"
    format: "PNG và SVG"
    diagrams: 10
    detail: "Ngữ cảnh, kiến trúc, triển khai module, Use Case, Activity, State, Sequence, Class, ERD và lưu đồ FEFO."
---

# Quản lý nhà thuốc GPP theo lô và hạn dùng (PHP MVC SQLite, schema MySQL)

**Công nghệ:** PHP MVC, SQLite chạy thật, schema MySQL kèm theo, PDO prepared statement, bcrypt, chống CSRF · **Giá: 69.000đ**

**Từ khóa:** quản lý nhà thuốc, phần mềm nhà thuốc GPP, quản lý lô hạn dùng, bán hàng POS nhà thuốc FEFO, chặn bán thuốc hết hạn, đồ án quản lý nhà thuốc PHP.

## Giới thiệu

Phần mềm quản lý nhà thuốc theo lô và hạn dùng: danh mục thuốc, lô nhập, bán lẻ POS trừ tồn theo FEFO, chặn bán thuốc hết hạn và bán vượt tồn, cảnh báo lô sắp hết hạn và tồn thấp, nhà cung cấp, hóa đơn truy vết lô xuất, báo cáo doanh thu và phân quyền quản trị viên, dược sĩ, thu ngân. Dữ liệu vận hành gồm 16 đầu thuốc, 23 lô nhập, 5 nhà cung cấp và lịch sử hóa đơn 14 ngày.

Đã kiểm chứng.

## Tính năng nổi bật

- **POS bán lẻ hai cột:** tìm thuốc có dấu và không dấu, giỏ hàng, giảm giá, tiền thừa, in hóa đơn; hóa đơn ghi rõ lô xuất và hạn dùng của lô.
- **FEFO đúng chuẩn GPP:** hệ thống tự trừ lô còn hạn có hạn dùng gần nhất trước, một dòng bán bắc cầu nhiều lô khi cần; giỏ trùng dòng cùng thuốc được cộng dồn trước khi kiểm tra tồn.
- **Chặn bán an toàn:** lô đã hết hạn bị khóa bán và cảnh báo thu hồi; bán vượt tồn khả dụng bị chặn kèm thông báo số tồn còn lại.
- **Cảnh báo sớm:** lô sắp hết hạn trong 30 ngày, tồn dưới mức tối thiểu, giá trị lô sắp hết hạn và hết hạn trong báo cáo.
- **Báo cáo doanh thu:** theo ngày, theo thu ngân, thuốc bán chạy, giá trị tồn kho, xuất CSV doanh thu và tồn kho theo lô.
- **Phân quyền ba vai trò:** quản trị viên toàn quyền; dược sĩ quản lý thuốc, lô, nhà cung cấp, báo cáo; thu ngân bán hàng POS.

## Công nghệ và cài đặt

- PHP 8.1 trở lên, chạy một bước bằng run.sh với SQLite tự tạo cơ sở dữ liệu và dữ liệu vận hành lần đầu.
- Cài trên XAMPP Windows với MySQL theo hướng dẫn kèm theo, import database.sql gồm 7 bảng, 7 khóa ngoại.
- Tài khoản ban đầu ghi trong hướng dẫn cài đặt, đổi mật khẩu trước khi dùng thật.

## Tài liệu đi kèm

- Báo cáo Word 26 trang: mục lục, danh mục hình bảng, phân tích thiết kế, cơ sở dữ liệu 7 bảng, giao diện thật, kiểm chứng, kết luận.
- Slide thuyết trình 15 trang dùng ảnh giao diện thật và sơ đồ.
- 10 sơ đồ PNG kèm nguồn SVG: ngữ cảnh, kiến trúc, triển khai module, Use Case, Activity, State, Sequence, Class, ERD, lưu đồ FEFO.
- Video giới thiệu thao tác thật 6:58 kèm phụ đề rời, track giọng riêng và poster.

## Ghi chú trung thực

- Chương trình chạy thật bằng SQLite; schema MySQL khớp cấu trúc đã chạy nhưng chưa kiểm chứng trên MySQL server thật.
- Chưa kiểm chứng in hóa đơn trên máy in thật tại quầy và thiết bị thật.

## Giá bán

**Giá: 69.000đ**, phù hợp làm đồ án, bài tập lớn môn lập trình web, cơ sở dữ liệu hoặc nền tảng quản lý nhà thuốc quy mô nhỏ và vừa.

## Câu hỏi thường gặp

**Chương trình có chặn bán thuốc hết hạn không?**
Có. Lô đã hết hạn bị khóa bán và hiển thị cảnh báo thu hồi, tồn khả dụng chỉ tính lô còn hạn.

**FEFO hoạt động thế nào khi một lô không đủ hàng?**
Hệ thống trừ lô hạn gần nhất trước rồi bắc cầu sang lô tiếp theo, hóa đơn ghi rõ từng lô xuất.

**Thu ngân có vào được báo cáo và nhân viên không?**
Không. Phân quyền kiểm tra ở máy chủ, thu ngân chỉ bán hàng POS.

**Cài đặt có cần MySQL không?**
Không bắt buộc. Chạy nhanh bằng SQLite một bước, hoặc cài MySQL trên XAMPP theo hướng dẫn kèm theo.
