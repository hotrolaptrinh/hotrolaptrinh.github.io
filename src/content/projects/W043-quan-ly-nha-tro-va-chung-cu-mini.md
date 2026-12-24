---
title: "Code quản lý nhà trọ và chung cư mini Java Spring Boot, hợp đồng chống trùng, điện lũy tiến, công nợ"
date: 2026-12-23
category: "web"
price: 69000
sale: 0
thumbnail: "/img/w043/04-phong.webp"
video:
  src: "/video/W043-demo-nha-tro-chung-cu-mini.mp4"
  poster: "/video/W043-poster.webp"
  duration: "8:54"
  durationSeconds: 534
  caption: "Đăng nhập, lọc phòng theo trạng thái, tạo hợp đồng thuê, ghi chỉ số điện nước và tính hóa đơn, báo sự cố, thống kê doanh thu phòng trọ."
images:
  - "/img/w043/01-dang-nhap.webp"
  - "/img/w043/02-tong-quan.webp"
  - "/img/w043/03-toa-nha.webp"
  - "/img/w043/04-phong.webp"
  - "/img/w043/05-hop-dong-sap-het-han.webp"
  - "/img/w043/06-chi-so-dien-nuoc.webp"
  - "/img/w043/07-hoa-don-qua-han.webp"
  - "/img/w043/08-su-co-bao-tri.webp"
  - "/img/w043/09-bao-cao.webp"
imageCaptions:
  - "Đăng nhập split ảnh tòa nhà thật, hai ô trống"
  - "Tổng quan vận hành, phòng trống, hóa đơn quá hạn và hợp đồng sắp hết hạn"
  - "Tòa nhà và chung cư mini kèm ảnh thật từng tòa"
  - "Phòng theo trạng thái kèm ảnh thật từng phòng"
  - "Hợp đồng thuê và lọc hợp đồng sắp hết hạn"
  - "Chỉ số điện nước hằng tháng, tiền điện lũy tiến 6 bậc"
  - "Hóa đơn tháng, thu tiền từng phần và công nợ quá hạn"
  - "Sự cố và bảo trì theo phòng"
  - "Báo cáo doanh thu, công nợ và phòng trống"
gallery:
  - src: "/img/w043/04-phong.webp"
    caption: "Phòng theo trạng thái còn trống, đang thuê, đã đặt cọc và bảo trì, kèm ảnh thật từng phòng"
    group: "ui"
    label: "Phòng"
  - src: "/img/w043/06-chi-so-dien-nuoc.webp"
    caption: "Ghi chỉ số điện nước, tiền điện tính lũy tiến 6 bậc theo bảng giá"
    group: "ui"
    label: "Chỉ số điện nước"
  - src: "/img/w043/07-hoa-don-qua-han.webp"
    caption: "Hóa đơn tháng gồm tiền phòng, điện nước, dịch vụ, gửi xe, thu từng phần và đếm ngày trễ"
    group: "ui"
    label: "Hóa đơn"
  - src: "/img/w043/02-tong-quan.webp"
    caption: "Tổng quan vận hành nhiều tòa trong một hệ thống"
    group: "ui"
    label: "Tổng quan"
  - src: "/img/w043/preview-so-do-use-case.webp"
    caption: "Sơ đồ Use Case của chủ nhà, nhân viên và khách thuê"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w043/preview-so-do-erd.webp"
    caption: "Sơ đồ ERD 10 bảng của hệ thống quản lý nhà trọ và chung cư mini"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ['java', 'spring-boot', 'mysql']
published: true
desc: "Source code đồ án quản lý nhà trọ và chung cư mini Java Spring Boot: nhiều tòa và phòng theo trạng thái kèm ảnh thật, khách thuê, hợp đồng chống trùng phòng đang thuê, chỉ số điện nước tính điện lũy tiến 6 bậc, hóa đơn tháng, thu tiền từng phần, tiền cọc, công nợ quá hạn đếm ngày trễ, sự cố bảo trì, hợp đồng sắp hết hạn, báo cáo doanh thu và phòng trống, kèm báo cáo Word 15 trang, slide 14 trang và 10 sơ đồ."
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["phần mềm quản lý nhà trọ", "quản lý chung cư mini", "tính tiền điện nước phòng trọ", "hóa đơn tiền phòng hằng tháng", "quản lý hợp đồng thuê phòng", "source code Java Spring Boot quản lý nhà trọ"]
features:
  - "Nhiều tòa nhà và phòng theo trạng thái còn trống, đang thuê, đã đặt cọc, bảo trì, kèm ảnh thật từng tòa và từng phòng"
  - "Hợp đồng thuê chống trùng phòng đang thuê và chồng thời gian, lọc hợp đồng sắp hết hạn"
  - "Chỉ số điện nước hằng tháng, tiền điện lũy tiến 6 bậc, chặn chỉ số cuối nhỏ hơn chỉ số đầu"
  - "Hóa đơn tháng gồm tiền phòng, điện nước, phí dịch vụ, gửi xe và phí khác, chặn lập trùng tháng"
  - "Thu tiền từng phần hoặc đủ, chặn thu vượt số còn nợ, tiền cọc và công nợ quá hạn đếm ngày trễ"
  - "Sự cố bảo trì theo phòng, phân quyền chủ nhà, nhân viên và khách thuê tự xem phòng và hóa đơn của mình"
  - "Báo cáo doanh thu, công nợ và phòng trống theo tòa"
documents:
  - label: "Mã nguồn Java"
    format: "Java 17, Spring Boot 3.3, JdbcTemplate"
    detail: "Mã nguồn kèm database.sql 10 bảng, bản H2 chế độ tương thích MySQL cùng schema và ảnh thật trong source"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    diagrams: 10
    detail: "Báo cáo 15 trang gồm chức năng, quy tắc nghiệp vụ, kiến trúc, cơ sở dữ liệu, cài đặt và kiểm chứng"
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
    detail: "9 ảnh giao diện thật và bìa sản phẩm giá 69.000đ"
  - label: "Cơ sở dữ liệu"
    format: "database.sql"
    detail: "10 bảng người dùng, tòa nhà, phòng, khách thuê, hợp đồng, chỉ số điện nước, hóa đơn, thanh toán, sự cố và bảng giá"
  - label: "Hướng dẫn cài đặt"
    format: "Markdown"
    detail: "Build Maven, chạy một bước bằng H2, hoặc nạp database.sql vào MySQL 8 cùng schema"
  - label: "Video giới thiệu thao tác"
    format: "MP4 1600x900, 8:54"
    detail: "Đăng nhập, lọc phòng theo trạng thái, tạo hợp đồng thuê, ghi chỉ số điện nước và tính hóa đơn, báo sự cố, thống kê doanh thu phòng trọ. Xem ngay ở tab Video giới thiệu phía trên, file video cũng nằm trong gói bàn giao"
faq:
  - q: "Hệ thống chống trùng hợp đồng thuê phòng ra sao?"
    a: "Khi lập hợp đồng, hệ thống kiểm tra phòng đang có hợp đồng hiệu lực chồng thời gian; trùng phòng đang thuê bị chặn kèm thông báo, phòng trống lập được và chuyển trạng thái đang thuê."
  - q: "Tiền điện phòng trọ tính thế nào?"
    a: "Chỉ số điện hằng tháng được chia vào 6 bậc giá lũy tiến trong bảng giá, cộng tiền nước theo mét khối, tiền phòng, phí dịch vụ và gửi xe thành hóa đơn tháng."
  - q: "Thu tiền có bị thu vượt công nợ không?"
    a: "Thu từng phần hoặc thu đủ đều gắn theo hóa đơn, tổng thu không vượt số còn nợ; thu vượt bị chặn, hóa đơn quá hạn hiển thị số ngày trễ."
  - q: "Có video giới thiệu không?"
    a: "Có video giới thiệu thao tác 8:54 ở tab Video giới thiệu phía trên, quay trực tiếp trên chương trình."
  - q: "Đã kiểm chứng chưa?"
    a: "Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định."
setup:
  - title: "Cài Java và Maven"
    description: "Dùng Java 17 trở lên và Maven, MySQL 8 khi nạp database.sql hoặc chạy nhanh bằng H2 kèm sẵn."
  - title: "Build chương trình"
    description: "Chạy mvn -DskipTests package trong thư mục mã nguồn, dữ liệu tự tạo lần đầu khi khởi động."
  - title: "Chạy chương trình"
    description: "Chạy java -jar target/quan-ly-nha-tro-chung-cu-mini-1.0.0.jar rồi mở http://127.0.0.1:18443 trên trình duyệt."
changelog: ["v1.1: bổ sung video quay thao tác thật 8:54", "v1.0: hoàn thiện gói đồ án gồm mã nguồn Java Spring Boot, báo cáo Word 15 trang, slide 14 trang và 10 sơ đồ"]
require: ["Java 17 trở lên", "Maven", "MySQL 8 hoặc H2 kèm sẵn", "Trình duyệt web hiện đại"]
---

# Code quản lý nhà trọ và chung cư mini Java Spring Boot

An Cư là phần mềm quản lý nhà trọ và chung cư mini bằng Java Spring Boot giúp chủ nhà vận hành nhiều tòa trong một hệ thống duy nhất: phòng theo trạng thái kèm ảnh thật, khách thuê, hợp đồng chống trùng phòng đang thuê, chỉ số điện nước tính điện lũy tiến 6 bậc, hóa đơn tháng, thu tiền từng phần, tiền cọc, công nợ quá hạn đếm ngày trễ, sự cố bảo trì và báo cáo doanh thu, phòng trống. Phân quyền ba mức cho chủ nhà, nhân viên và khách thuê tự xem phòng và hóa đơn của mình. Giá HTLT: 69.000đ. Phù hợp làm đồ án, bài tập lớn môn lập trình Java web hoặc nền tảng vận hành cho nhà trọ, chung cư mini quy mô nhỏ.

![Phòng theo trạng thái kèm ảnh thật](/img/w043/04-phong.webp)

*Phòng: còn trống, đang thuê, đã đặt cọc và bảo trì, tìm theo mã phòng, lọc theo tòa và trạng thái.*

![Chỉ số điện nước hằng tháng](/img/w043/06-chi-so-dien-nuoc.webp)

*Chỉ số điện nước: ghi đầu kỳ và cuối kỳ, tiền điện lũy tiến 6 bậc, tiền nước theo mét khối.*

![Hóa đơn tháng và công nợ quá hạn](/img/w043/07-hoa-don-qua-han.webp)

*Hóa đơn: bảng kê tiền phòng, điện nước, dịch vụ, gửi xe, thu từng phần và đếm ngày trễ.*

## Chức năng nổi bật

- Chặn hợp đồng chồng thời gian trên cùng phòng đang thuê.
- Điện lũy tiến 6 bậc, chặn chỉ số cuối nhỏ hơn chỉ số đầu và hóa đơn trùng tháng.
- Chặn thu vượt số còn nợ, công nợ quá hạn đếm ngày trễ, hợp đồng sắp hết hạn.
- Phân quyền chủ nhà, nhân viên và khách thuê tự xem phòng, hóa đơn của mình.
- Báo cáo doanh thu, công nợ và phòng trống theo tòa.

Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định.

## Cơ sở dữ liệu

| Nhóm bảng | Nội dung |
|---|---|
| Người dùng và tòa nhà | Chủ nhà, nhân viên, khách thuê, tòa nhà và phòng |
| Hợp đồng và chỉ số | Khách thuê, hợp đồng, chỉ số điện nước và bảng giá |
| Hóa đơn và thu tiền | Hóa đơn tháng, thanh toán từng phần và công nợ |
| Vận hành | Sự cố bảo trì theo phòng và trạng thái xử lý |

![Sơ đồ ERD cơ sở dữ liệu nhà trọ](/img/w043/preview-so-do-erd.webp)

*Sơ đồ ERD: 10 bảng dữ liệu của hệ thống quản lý nhà trọ và chung cư mini.*
