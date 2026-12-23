---
title: "Code quản lý cho thuê xe tự lái Java Spring Boot, hợp đồng đặt cọc, lịch chống trùng, giao nhận và quyết toán hoàn cọc"
date: 2026-12-23
category: "web"
price: 69000
sale: 0
thumbnail: "/img/w035/01-tong-quan.webp"
video:
  src: "/video/W035-demo-cho-thue-xe-tu-lai.mp4"
  poster: "/video/W035-poster.webp"
  duration: "5:56"
  durationSeconds: 356
  caption: "Xem tổng quan đội xe, lập hợp đồng đặt cọc và thế chấp, lịch thuê chống trùng, giao nhận xe ghi km và nhiên liệu, quyết toán phí trả muộn, nhiên liệu thiếu, hư hỏng và hoàn cọc, bảo dưỡng và báo cáo doanh thu."
images:
  - "/img/w035/01-tong-quan.webp"
  - "/img/w035/02-doi-xe.webp"
  - "/img/w035/03-lich-thue.webp"
  - "/img/w035/04-hop-dong.webp"
  - "/img/w035/05-dat-coc-the-chap.webp"
  - "/img/w035/06-giao-nhan-quyet-toan.webp"
  - "/img/w035/07-bao-duong.webp"
  - "/img/w035/08-bao-cao.webp"
imageCaptions:
  - "Tổng quan đội xe, hợp đồng quá hạn, tiền cọc đang giữ và doanh thu tháng"
  - "Đội xe cho thuê với ảnh thật theo dòng xe, biển số, giá thuê và trạng thái"
  - "Lịch thuê xếp theo ngày giao và trả xe, đánh dấu hợp đồng quá hạn"
  - "Hợp đồng thuê xe tự tính số ngày, tiền thuê và chặn trùng lịch cùng một xe"
  - "Đặt cọc và tài sản thế chấp theo từng hợp đồng"
  - "Giao nhận xe ghi km, nhiên liệu và quyết toán hoàn cọc tự động"
  - "Bảo dưỡng xe, cảnh báo sắp đến hạn theo ngày và số km"
  - "Báo cáo doanh thu, chi phí bảo dưỡng và tiền cọc đang giữ"
gallery:
  - src: "/img/w035/01-tong-quan.webp"
    caption: "Tổng quan vận hành cơ sở cho thuê xe tự lái"
    group: "ui"
    label: "Tổng quan"
  - src: "/img/w035/02-doi-xe.webp"
    caption: "Đội xe với ảnh thật theo dòng xe và trạng thái sẵn sàng, đang thuê, bảo dưỡng"
    group: "ui"
    label: "Đội xe"
  - src: "/img/w035/04-hop-dong.webp"
    caption: "Hợp đồng thuê xe, đặt cọc và chống trùng lịch"
    group: "ui"
    label: "Hợp đồng"
  - src: "/img/w035/06-giao-nhan-quyet-toan.webp"
    caption: "Giao nhận xe và quyết toán hoàn cọc"
    group: "ui"
    label: "Giao nhận, quyết toán"
  - src: "/img/w035/08-bao-cao.webp"
    caption: "Báo cáo doanh thu theo xe và xuất CSV"
    group: "ui"
    label: "Báo cáo"
  - src: "/img/w035/preview-so-do-use-case.webp"
    caption: "Sơ đồ Use Case của quản trị, điều phối và kỹ thuật"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w035/preview-so-do-erd.webp"
    caption: "Sơ đồ ERD 7 bảng của hệ thống cho thuê xe tự lái"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ['java', 'spring-boot']
published: true
desc: "Source code đồ án quản lý cho thuê xe tự lái Java Spring Boot: đội xe, lịch thuê chống trùng, hợp đồng đặt cọc và thế chấp, giao nhận km nhiên liệu, quyết toán hoàn cọc, bảo dưỡng, phân quyền ba vai trò, báo cáo và xuất CSV, kèm báo cáo Word 23 trang, slide 14 trang và 10 sơ đồ."
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm thử"
keywords: ["phần mềm quản lý cho thuê xe tự lái", "hợp đồng đặt cọc thuê xe", "lịch thuê xe chống trùng", "giao nhận xe km nhiên liệu", "quyết toán hoàn cọc thuê xe", "đồ án Java Spring Boot"]
features:
  - "Lịch thuê chống trùng: một xe không thể có hai hợp đồng chồng thời gian ở trạng thái Đã đặt hoặc Đang thuê, lịch kề nhau vẫn đặt được"
  - "Hợp đồng đặt cọc và thế chấp: tự tính số ngày và tiền thuê, ghi tiền mặt, chuyển khoản, giữ xe máy hoặc giấy tờ, hủy hợp đồng tự hoàn cọc"
  - "Giao nhận xe ghi thời điểm, số km, nhiên liệu, tình trạng xe và nhân viên; km nhận nhỏ hơn km giao bị chặn"
  - "Quyết toán tự động phí trả muộn, nhiên liệu thiếu, hư hỏng, hoàn cọc hoặc khách nộp thêm khi phí vượt cọc"
  - "Bảo dưỡng khóa xe khỏi lịch thuê, cảnh báo sắp đến hạn theo ngày và số km"
  - "Phân quyền quản trị, điều phối và kỹ thuật kiểm tra ở máy chủ; báo cáo doanh thu và xuất CSV đội xe, hợp đồng, doanh thu"
documents:
  - label: "Mã nguồn Java Spring Boot"
    format: "Java 17, Spring Boot 3.3"
    detail: "Mã nguồn kèm schema 7 bảng và dữ liệu đội xe, khách thuê, hợp đồng, giao nhận, thu chi, bảo dưỡng"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    diagrams: 10
    detail: "Báo cáo 23 trang gồm chức năng, kiến trúc, cơ sở dữ liệu, chống trùng lịch, vòng đời hợp đồng, cài đặt và kiểm thử"
  - label: "Slide thuyết trình"
    format: "PowerPoint (.pptx)"
    slides: 14
    detail: "Giới thiệu đề tài, chức năng, thiết kế và kết quả"
  - label: "Bộ sơ đồ thiết kế"
    format: "PNG"
    diagrams: 10
    detail: "Ngữ cảnh, kiến trúc, Use Case, Activity, State, Sequence, Class, ERD, flowchart và triển khai"
  - label: "Ảnh giao diện"
    format: "PNG"
    detail: "8 ảnh giao diện thật và bìa sản phẩm giá 69.000đ"
  - label: "Cơ sở dữ liệu và dữ liệu vận hành ban đầu"
    format: "schema.sql"
    detail: "7 bảng người dùng, đội xe, khách thuê, hợp đồng, giao nhận, thu chi và bảo dưỡng"
  - label: "Hướng dẫn cài đặt"
    format: "Markdown"
    detail: "Chạy một bước bằng Maven, cơ sở dữ liệu tự tạo bảng và dữ liệu ban đầu ở lần chạy đầu"
faq:
  - q: "Chương trình dùng công nghệ gì?"
    a: "Java 17 và Spring Boot 3.3, giao diện web HTML, CSS, JavaScript. Cơ sở dữ liệu lưu file tự tạo 7 bảng và dữ liệu ban đầu ở lần chạy đầu, không cần cài máy chủ cơ sở dữ liệu riêng."
  - q: "Hệ thống chống đặt trùng lịch xe thế nào?"
    a: "Khi lập hoặc sửa hợp đồng, hệ thống đối chiếu giờ nhận và trả với mọi hợp đồng Đã đặt hoặc Đang thuê của cùng một xe. Nếu chồng thời gian, hợp đồng bị chặn kèm mã hợp đồng, tên khách và khoảng giờ đang giữ xe; lịch kề nhau vẫn đặt được."
  - q: "Tiền đặt cọc được quyết toán ra sao khi trả xe?"
    a: "Hệ thống cộng phí trả muộn, nhiên liệu thiếu và hư hỏng, rồi lấy tiền đặt cọc trừ tổng phí. Còn dư thì hoàn cho khách, thiếu thì khách nộp thêm; mọi khoản được ghi vào lịch sử thu chi của hợp đồng."
  - q: "Xe đang bảo dưỡng có đặt thuê được không?"
    a: "Không. Phiếu bảo dưỡng đưa xe sang trạng thái Bảo dưỡng và khóa khỏi lịch thuê; khi hoàn thành bảo dưỡng, xe trở lại trạng thái sẵn sàng."
  - q: "Đã kiểm thử chưa?"
    a: "Đã kiểm thử đầy đủ các chức năng chính, chương trình vận hành ổn định."
setup:
  - title: "Cài JDK 17 và Maven"
    description: "Dùng JDK 17 trở lên và Maven 3.9 trên Windows, macOS hoặc Linux."
  - title: "Giải nén mã nguồn"
    description: "Giải nén gói và mở thư mục mã nguồn cho thuê xe tự lái."
  - title: "Chạy chương trình"
    description: "Chạy ứng dụng Spring Boot theo hướng dẫn kèm gói; lần đầu chương trình tự tạo cơ sở dữ liệu và dữ liệu ban đầu."
changelog: ["v1.0: hoàn thiện gói đồ án gồm mã nguồn Java Spring Boot, báo cáo Word 23 trang, slide 14 trang, 10 sơ đồ và video giới thiệu thao tác 5:56"]
require: ["JDK 17 trở lên", "Maven 3.9", "Trình duyệt web hiện đại"]
---

# Code quản lý cho thuê xe tự lái Java Spring Boot, hợp đồng đặt cọc

Phần mềm quản lý cho thuê xe tự lái và hợp đồng đặt cọc bằng Java Spring Boot: đội xe, khách thuê, lịch thuê chống trùng, đặt cọc và thế chấp, giao nhận ghi km và nhiên liệu, quyết toán hoàn cọc, bảo dưỡng, báo cáo doanh thu và xuất CSV. Giá HTLT: 69.000đ. Phù hợp làm đồ án, bài tập lớn môn lập trình Java web Spring Boot hoặc nền tảng vận hành cho cơ sở cho thuê xe tự lái quy mô nhỏ.

![Tổng quan quản lý cho thuê xe tự lái](/img/w035/01-tong-quan.webp)

*Tổng quan: xe sẵn sàng, đang thuê, bảo dưỡng, hợp đồng quá hạn, cọc đang giữ và doanh thu tháng.*

![Đội xe cho thuê tự lái](/img/w035/02-doi-xe.webp)

*Đội xe: ảnh thật theo dòng xe, biển số, giá thuê, tiền cọc và trạng thái từng xe.*

![Hợp đồng thuê xe và đặt cọc](/img/w035/04-hop-dong.webp)

*Hợp đồng: tự tính số ngày, tiền thuê, đặt cọc và chặn trùng lịch cùng một xe.*

## Chức năng nổi bật

- Lịch thuê chống trùng, báo rõ hợp đồng và khách đang giữ xe khi chồng thời gian.
- Hợp đồng đặt cọc, thế chấp tiền mặt, chuyển khoản, xe máy hoặc giấy tờ; hủy hợp đồng tự hoàn cọc.
- Giao nhận ghi km, nhiên liệu, tình trạng xe; quyết toán phí trả muộn, nhiên liệu thiếu, hư hỏng và hoàn cọc.
- Bảo dưỡng khóa xe khỏi lịch thuê, cảnh báo sắp đến hạn theo ngày và số km.
- Phân quyền quản trị, điều phối, kỹ thuật; báo cáo doanh thu theo xe và xuất CSV.

Đã kiểm thử đầy đủ các chức năng chính, chương trình vận hành ổn định.

## Cơ sở dữ liệu

| Nhóm bảng | Nội dung |
|---|---|
| Người dùng | Tài khoản và ba vai trò quản trị, điều phối, kỹ thuật |
| Đội xe và khách thuê | Xe, biển số, giá thuê, tiền cọc, khách thuê và giấy phép lái xe |
| Hợp đồng | Lịch thuê, tiền thuê, đặt cọc, thế chấp và trạng thái |
| Giao nhận và thu chi | Km, nhiên liệu, tình trạng xe, phí phát sinh và hoàn cọc |
| Bảo dưỡng | Phiếu bảo dưỡng, chi phí, lịch bảo dưỡng tiếp theo |

![Sơ đồ ERD cơ sở dữ liệu cho thuê xe tự lái](/img/w035/preview-so-do-erd.webp)

*Sơ đồ ERD: 7 bảng dữ liệu của hệ thống quản lý cho thuê xe tự lái và hợp đồng đặt cọc.*
