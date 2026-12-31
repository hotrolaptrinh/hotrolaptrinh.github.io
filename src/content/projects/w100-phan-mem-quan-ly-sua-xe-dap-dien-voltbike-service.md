---
title: "Phần mềm quản lý sửa xe đạp điện VoltBike Service: phiếu sửa, kho linh kiện, báo cáo"
date: 2026-12-31
category: "web"
price: 69000
sale: 0
video:
  src: "/video/w100-demo.mp4"
  poster: "/video/w100-poster.webp"
  captions: "/video/w100-demo.vtt"
  duration: "5:55"
  durationSeconds: 355
  caption: "Video giới thiệu thao tác trên chương trình đang chạy."
thumbnail: "/img/w100/01-phieu-sua.webp"
images:
  - "/img/w100/01-phieu-sua.webp"
  - "/img/w100/02-tong-quan.webp"
  - "/img/w100/03-danh-muc.webp"
  - "/img/w100/04-khach-hang.webp"
  - "/img/w100/05-lich-xu-ly.webp"
  - "/img/w100/06-kho-suat-sua.webp"
  - "/img/w100/07-thanh-toan.webp"
  - "/img/w100/08-bao-cao.webp"
  - "/img/w100/09-cai-dat.webp"
  - "/img/w100/10-phan-quyen.webp"
  - "/img/w100/11-tong-quan-mobile.webp"
  - "/img/w100/12-dang-nhap-mobile.webp"
  - "/img/w100/13-dang-nhap.webp"
  - "/img/w100/photo-1-cua-hang-xe-dien.webp"
  - "/img/w100/photo-2-pin-xe-dap-dien.webp"
  - "/img/w100/preview-use-case.webp"
  - "/img/w100/preview-erd.webp"
imageCaptions:
  - "Phieu sua"
  - "Tong quan"
  - "Danh muc"
  - "Khach hang"
  - "Lich xu ly"
  - "Kho suat sua"
  - "Thanh toan"
  - "Bao cao"
  - "Cai dat"
  - "Phan quyen"
  - "Tong quan mobile"
  - "Dang nhap mobile"
  - "Dang nhap"
  - "Cua hang xe dien"
  - "Pin xe dap dien"
  - "Sơ đồ Use Case"
  - "Sơ đồ ERD"
gallery:
  - src: "/img/w100/01-phieu-sua.webp"
    caption: "Phieu sua"
    group: "ui"
    label: "Phieu sua"
  - src: "/img/w100/02-tong-quan.webp"
    caption: "Tong quan"
    group: "ui"
    label: "Tong quan"
  - src: "/img/w100/03-danh-muc.webp"
    caption: "Danh muc"
    group: "ui"
    label: "Danh muc"
  - src: "/img/w100/04-khach-hang.webp"
    caption: "Khach hang"
    group: "ui"
    label: "Khach hang"
  - src: "/img/w100/05-lich-xu-ly.webp"
    caption: "Lich xu ly"
    group: "ui"
    label: "Lich xu ly"
  - src: "/img/w100/06-kho-suat-sua.webp"
    caption: "Kho suat sua"
    group: "ui"
    label: "Kho suat sua"
  - src: "/img/w100/07-thanh-toan.webp"
    caption: "Thanh toan"
    group: "ui"
    label: "Thanh toan"
  - src: "/img/w100/08-bao-cao.webp"
    caption: "Bao cao"
    group: "ui"
    label: "Bao cao"
  - src: "/img/w100/09-cai-dat.webp"
    caption: "Cai dat"
    group: "ui"
    label: "Cai dat"
  - src: "/img/w100/10-phan-quyen.webp"
    caption: "Phan quyen"
    group: "ui"
    label: "Phan quyen"
  - src: "/img/w100/11-tong-quan-mobile.webp"
    caption: "Tong quan mobile"
    group: "ui"
    label: "Tong quan mobile"
  - src: "/img/w100/12-dang-nhap-mobile.webp"
    caption: "Dang nhap mobile"
    group: "ui"
    label: "Dang nhap mobile"
  - src: "/img/w100/13-dang-nhap.webp"
    caption: "Dang nhap"
    group: "ui"
    label: "Dang nhap"
  - src: "/img/w100/photo-1-cua-hang-xe-dien.webp"
    caption: "Cua hang xe dien"
    group: "photo"
    label: "Cua hang xe dien"
  - src: "/img/w100/photo-2-pin-xe-dap-dien.webp"
    caption: "Pin xe dap dien"
    group: "photo"
    label: "Pin xe dap dien"
  - src: "/img/w100/preview-use-case.webp"
    caption: "Sơ đồ Use Case"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w100/preview-erd.webp"
    caption: "Sơ đồ ERD"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ["python", "sqlite"]
published: true
desc: "Yêu cầu Python 3.10 trở lên. Chạy `python3 src/app.py` trong gói khách rồi mở `http://127.0.0.1:8033/login` trên trình duyệt. Lần chạy đầu chương trình tự tạo cơ sở dữ liệu SQLite và dữ liệu ban đầu; tài khoản khởi tạo xem trong tài liệu README đi kèm gói khách, đổi mật khẩu ngay sau lần đăng nhập đầu. Gói khách có cấu"
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["phần mềm quản lý sửa xe đạp điện", "quản lý phiếu sửa xe điện", "quản lý tiệm sửa xe đạp điện", "theo dõi bảo dưỡng xe điện", "quản lý kho linh kiện xe điện", "báo cáo doanh thu sửa xe"]
features:
  - "Phiếu sửa xe theo trạng thái Mới tiếp nhận, Đang xử lý, Chờ xác nhận, Đã hoàn thành, Đã hủy"
  - "Danh mục dịch vụ bốn nhóm Pin, Điện, Cơ khí, Bảo dưỡng"
  - "Khách hàng, lịch xử lý, kho linh kiện, phiếu thu, báo cáo doanh thu và xuất CSV"
  - "Ba vai Quản lý, Nhân viên, Khách hàng đăng nhập riêng, mật khẩu băm PBKDF2 muối riêng"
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
    detail: "13 ảnh giao diện, 2 ảnh mô tả và 2 sơ đồ xem trước trên trang."
  - label: "Hướng dẫn cài đặt"
    format: "README.md"
    detail: "Tài khoản khởi tạo và lệnh chạy."
  - label: "Video giới thiệu thao tác"
    format: "MP4, 5:55"
    detail: "Xem ngay ở tab Video giới thiệu phía trên."
faq:
  - q: "Phiếu sửa đi qua những trạng thái nào?"
    a: "Phiếu đi từ Mới tiếp nhận, Đang xử lý, Chờ xác nhận đến Đã hoàn thành, hoặc Đã hủy khi khách không sửa nữa."
  - q: "Danh mục dịch vụ gồm những nhóm nào?"
    a: "Bốn nhóm Pin, Điện, Cơ khí và Bảo dưỡng, với hạng mục như thay pin lithium, kiểm tra bộ điều khiển, thay lốp, chỉnh phanh và bảo dưỡng toàn diện."
  - q: "Có những vai trò nào?"
    a: "Ba vai trò Quản lý, Nhân viên và Khách hàng, đăng nhập riêng và đổi mật khẩu được trong hệ thống."
  - q: "Mật khẩu được lưu thế nào?"
    a: "Mật khẩu băm PBKDF2 với muối riêng từng tài khoản, không lưu mật khẩu gốc."
  - q: "Có thanh toán trực tuyến hay nhắc tự động không?"
    a: "Chưa có cổng thanh toán trực tuyến, nhắc tự động, GPS hay thông báo đẩy; phiếu thu ghi trong hệ thống để đối chiếu."
  - q: "Dữ liệu lưu ở đâu?"
    a: "Dữ liệu lưu trên SQLite đi kèm gói; chương trình chưa chạy thật trên MySQL."
setup:
  - title: "Cài Python"
    description: "Python 3.10 trở lên, chỉ dùng thư viện chuẩn."
  - title: "Chạy chương trình"
    description: "Chạy python3 src/app.py trong gói khách, mở http://127.0.0.1:8033/login; dữ liệu SQLite tự tạo lần đầu."
  - title: "Đăng nhập"
    description: "Đăng nhập bằng tài khoản khởi tạo trong README kèm gói và đổi mật khẩu ngay sau lần đăng nhập đầu."
changelog: ["Bản hiện tại: giao diện, tài liệu Word, slide, sơ đồ và video giới thiệu kèm phụ đề riêng đồng bộ với chương trình."]
require: ["Python 3.10 trở lên", "Trình duyệt web hiện đại"]
---

# Phần mềm quản lý sửa xe đạp điện VoltBike Service: phiếu sửa, kho linh kiện, báo cáo

Yêu cầu Python 3.10 trở lên. Chạy `python3 src/app.py` trong gói khách rồi mở `http://127.0.0.1:8033/login` trên trình duyệt. Lần chạy đầu chương trình tự tạo cơ sở dữ liệu SQLite và dữ liệu ban đầu; tài khoản khởi tạo xem trong tài liệu README đi kèm gói khách, đổi mật khẩu ngay sau lần đăng nhập đầu. Gói khách có cấu trúc src+tailieu, gồm thư mục mã nguồn và tài liệu đi kèm.

![Cua hang xe dien](/img/w100/photo-1-cua-hang-xe-dien.webp)

![Phieu sua](/img/w100/01-phieu-sua.webp)

*Phieu sua trong chương trình đang chạy.*

## Giới hạn cần biết trước khi dùng

- Chưa nối cổng thanh toán trực tuyến, thiết bị phần cứng, API bên ngoài, nhắc tự động, GPS hay thông báo đẩy.
- Dữ liệu SQLite, chưa chạy thật trên MySQL.

Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định.

Nhạc nền video giới thiệu: "Carefree" — Kevin MacLeod (incompetech.com), giấy phép CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
