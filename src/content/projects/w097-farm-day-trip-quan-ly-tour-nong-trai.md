---
title: "Phần mềm quản lý tour nông trại Farm Day Trip: đặt tour, chỗ còn trống và doanh thu"
date: 2026-12-31
category: "web"
price: 69000
sale: 0
video:
  src: "/video/w097-demo.mp4"
  poster: "/video/w097-poster.webp"
  captions: "/video/w097-demo.vtt"
  duration: "5:41"
  durationSeconds: 341
  caption: "Video giới thiệu thao tác trên chương trình đang chạy."
thumbnail: "/img/w097/01-dat-tour.webp"
images:
  - "/img/w097/01-dat-tour.webp"
  - "/img/w097/02-tong-quan.webp"
  - "/img/w097/03-danh-muc.webp"
  - "/img/w097/04-khach-hang.webp"
  - "/img/w097/05-lich-xu-ly.webp"
  - "/img/w097/06-cho-tour-con-trong.webp"
  - "/img/w097/07-thanh-toan.webp"
  - "/img/w097/08-bao-cao.webp"
  - "/img/w097/09-cai-dat.webp"
  - "/img/w097/10-tong-quan-mobile.webp"
  - "/img/w097/11-dang-nhap.webp"
  - "/img/w097/photo-1-dan-de.webp"
  - "/img/w097/photo-2-vuon-rau.webp"
  - "/img/w097/preview-use-case.webp"
  - "/img/w097/preview-erd.webp"
imageCaptions:
  - "Dat tour"
  - "Tong quan"
  - "Danh muc"
  - "Khach hang"
  - "Lich xu ly"
  - "Cho tour con trong"
  - "Thanh toan"
  - "Bao cao"
  - "Cai dat"
  - "Tong quan mobile"
  - "Dang nhap"
  - "Dan de"
  - "Vuon rau"
  - "Sơ đồ Use Case"
  - "Sơ đồ ERD"
gallery:
  - src: "/img/w097/01-dat-tour.webp"
    caption: "Dat tour"
    group: "ui"
    label: "Dat tour"
  - src: "/img/w097/02-tong-quan.webp"
    caption: "Tong quan"
    group: "ui"
    label: "Tong quan"
  - src: "/img/w097/03-danh-muc.webp"
    caption: "Danh muc"
    group: "ui"
    label: "Danh muc"
  - src: "/img/w097/04-khach-hang.webp"
    caption: "Khach hang"
    group: "ui"
    label: "Khach hang"
  - src: "/img/w097/05-lich-xu-ly.webp"
    caption: "Lich xu ly"
    group: "ui"
    label: "Lich xu ly"
  - src: "/img/w097/06-cho-tour-con-trong.webp"
    caption: "Cho tour con trong"
    group: "ui"
    label: "Cho tour con trong"
  - src: "/img/w097/07-thanh-toan.webp"
    caption: "Thanh toan"
    group: "ui"
    label: "Thanh toan"
  - src: "/img/w097/08-bao-cao.webp"
    caption: "Bao cao"
    group: "ui"
    label: "Bao cao"
  - src: "/img/w097/09-cai-dat.webp"
    caption: "Cai dat"
    group: "ui"
    label: "Cai dat"
  - src: "/img/w097/10-tong-quan-mobile.webp"
    caption: "Tong quan mobile"
    group: "ui"
    label: "Tong quan mobile"
  - src: "/img/w097/11-dang-nhap.webp"
    caption: "Dang nhap"
    group: "ui"
    label: "Dang nhap"
  - src: "/img/w097/photo-1-dan-de.webp"
    caption: "Dan de"
    group: "photo"
    label: "Dan de"
  - src: "/img/w097/photo-2-vuon-rau.webp"
    caption: "Vuon rau"
    group: "photo"
    label: "Vuon rau"
  - src: "/img/w097/preview-use-case.webp"
    caption: "Sơ đồ Use Case"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w097/preview-erd.webp"
    caption: "Sơ đồ ERD"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ["python", "sqlite"]
published: true
desc: "Yêu cầu Python 3.10 trở lên, không cần cài thêm gói. Chạy `python3 src/app.py` trong gói khách, cổng mặc định 8033 đổi bằng biến PORT, tệp dữ liệu đổi bằng biến APP_DB, rồi mở trang đăng nhập trên trình duyệt theo địa chỉ chương trình in ra. Lần chạy đầu chương trình tự tạo cơ sở dữ liệu SQLite và dữ liệu ban đầu gồm 2"
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["phần mềm quản lý tour nông trại", "source code đặt tour trải nghiệm", "quản lý tour gia đình cuối tuần", "quản lý tour trường học nông trại", "Farm Day Trip", "đồ án quản lý tour"]
features:
  - "Danh mục 20 mục tour và trải nghiệm thuộc 4 nhóm Trải nghiệm, Gia đình, Trường học, Ẩm thực"
  - "Đặt tour tự trừ chỗ, chặn đặt vượt chỗ còn lại, hủy lượt chưa thu hoàn chỗ đúng một lần"
  - "Khóa trạng thái cuối, hoàn thành ghi đúng một phiếu thu không ghi trùng"
  - "Lịch xử lý theo ngày, chỗ tour còn trống, thanh toán, báo cáo doanh thu và xuất CSV"
  - "Phân quyền ba vai Quản lý, Nhân viên, Khách hàng kiểm tra ở máy chủ"
documents:
  - label: "Mã nguồn"
    format: "Source code trong gói zip"
    detail: "Đã kiểm chứng"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    diagrams: 10
    detail: "Bìa, mục lục, phân tích thiết kế, cơ sở dữ liệu, giao diện, kết luận và phụ lục."
  - label: "Slide thuyết trình"
    format: "PowerPoint (.pptx)"
    slides: 15
    detail: "Dùng ảnh giao diện và sơ đồ của chương trình."
  - label: "Bộ sơ đồ thiết kế"
    format: "PNG và Mermaid"
    diagrams: 10
    detail: "Ngữ cảnh, kiến trúc, Use Case, Activity, State, Sequence, Class, ERD, flowchart và triển khai."
  - label: "Ảnh giao diện"
    format: "WebP"
    detail: "11 ảnh giao diện, 2 ảnh mô tả và 2 sơ đồ xem trước trên trang."
  - label: "Hướng dẫn cài đặt"
    format: "README.md"
    detail: "Tài khoản khởi tạo và lệnh chạy."
  - label: "Video giới thiệu thao tác"
    format: "MP4, 5:41"
    detail: "Xem ngay ở tab Video giới thiệu phía trên."
faq:
  - q: "Quản lý những gì?"
    a: "Danh mục tour và trải nghiệm, khách, lượt đặt tour, lịch xử lý, chỗ tour còn trống, thanh toán, báo cáo doanh thu và xuất CSV."
  - q: "Dữ liệu ban đầu gồm gì?"
    a: "24 khách, 20 mục tour và trải nghiệm thuộc 4 nhóm và 36 lượt đặt tour tự tạo lần đầu."
  - q: "Đặt tour trừ chỗ ra sao?"
    a: "Hệ thống tự trừ chỗ khi đặt, chặn đặt vượt chỗ còn lại, hủy lượt chưa thu hoàn chỗ đúng một lần."
  - q: "Khách hàng xem được gì?"
    a: "Khách chỉ xem lượt đặt của mình, phân quyền ba vai kiểm tra ở máy chủ."
  - q: "Thanh toán ra sao?"
    a: "Ghi nhận khoản thu theo lượt đặt hoàn thành trong hệ thống; cổng thanh toán trực tuyến thật chưa nối."
  - q: "Có nhắc lịch tự động không?"
    a: "Chưa nối lịch ngoài và nhắc tự động; lịch xử lý theo ngày xem trong chương trình."
setup:
  - title: "Cài Python"
    description: "Python 3.10 trở lên, chỉ dùng thư viện chuẩn."
  - title: "Chạy chương trình"
    description: "Giải nén gói khách rồi chạy python3 src/app.py, mở địa chỉ chương trình in ra; dữ liệu SQLite tự tạo lần đầu."
  - title: "Đăng nhập"
    description: "Đăng nhập bằng tài khoản khởi tạo trong README kèm gói và đổi mật khẩu trước khi vận hành thật."
changelog: ["Bản hiện tại: giao diện, tài liệu Word, slide, sơ đồ và video giới thiệu kèm phụ đề riêng đồng bộ với chương trình."]
require: ["Python 3.10 trở lên", "Trình duyệt web hiện đại"]
---

# Phần mềm quản lý tour nông trại Farm Day Trip: đặt tour, chỗ còn trống và doanh thu

Yêu cầu Python 3.10 trở lên, không cần cài thêm gói. Chạy `python3 src/app.py` trong gói khách, cổng mặc định 8033 đổi bằng biến PORT, tệp dữ liệu đổi bằng biến APP_DB, rồi mở trang đăng nhập trên trình duyệt theo địa chỉ chương trình in ra. Lần chạy đầu chương trình tự tạo cơ sở dữ liệu SQLite và dữ liệu ban đầu gồm 24 khách, 20 mục tour và trải nghiệm thuộc 4 nhóm Trải nghiệm, Gia đình, Trường học, Ẩm thực và 36 lượt đặt tour; tài khoản khởi tạo xem trong tài liệu README đi kèm gói khách, đổi mật khẩu ngay sau lần đăng nhập đầu. Gói khách có cấu trúc src+tailieu, gồm thư mục mã nguồn và tài liệu đi kèm.

![Dan de](/img/w097/photo-1-dan-de.webp)

*Ảnh vườn rau: Azimronnie, Wikimedia Commons, CC BY-SA 4.0.*

![Dat tour](/img/w097/01-dat-tour.webp)

*Dat tour trong chương trình đang chạy.*

## Giới hạn cần biết trước khi dùng

- Chưa nối cổng thanh toán trực tuyến, lịch ngoài hay nhắc tự động.
- Dữ liệu SQLite cục bộ một máy chủ, chưa đồng bộ nhiều chi nhánh.

Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định.

*Ảnh đàn dê: Jooojay, Wikimedia Commons, CC BY-SA 4.0.*

Nhạc nền video giới thiệu: "Carefree" — Kevin MacLeod (incompetech.com), giấy phép CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
