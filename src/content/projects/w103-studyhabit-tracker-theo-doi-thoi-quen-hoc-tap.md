---
title: "Ứng dụng theo dõi thói quen học tập StudyHabit Tracker: phiên học, lịch xử lý, báo cáo"
date: 2026-12-31
category: "web"
price: 69000
sale: 0
video:
  src: "/video/w103-demo.mp4"
  poster: "/video/w103-poster.webp"
  captions: "/video/w103-demo.vtt"
  duration: "5:33"
  durationSeconds: 333
  caption: "Video giới thiệu thao tác trên chương trình đang chạy."
thumbnail: "/img/w103/01-phien-hoc.webp"
images:
  - "/img/w103/01-phien-hoc.webp"
  - "/img/w103/02-danh-muc.webp"
  - "/img/w103/03-lich-xu-ly.webp"
  - "/img/w103/04-nguoi-hoc.webp"
  - "/img/w103/05-so-phien-con-lai.webp"
  - "/img/w103/06-thanh-toan.webp"
  - "/img/w103/07-bao-cao.webp"
  - "/img/w103/08-tong-quan.webp"
  - "/img/w103/09-cai-dat.webp"
  - "/img/w103/10-tong-quan-mobile.webp"
  - "/img/w103/11-dang-nhap.webp"
  - "/img/w103/12-dang-nhap-mobile.webp"
  - "/img/w103/preview-use-case.webp"
  - "/img/w103/preview-erd.webp"
imageCaptions:
  - "Phien hoc"
  - "Danh muc"
  - "Lich xu ly"
  - "Nguoi hoc"
  - "So phien con lai"
  - "Thanh toan"
  - "Bao cao"
  - "Tong quan"
  - "Cai dat"
  - "Tong quan mobile"
  - "Dang nhap"
  - "Dang nhap mobile"
  - "Sơ đồ Use Case"
  - "Sơ đồ ERD"
gallery:
  - src: "/img/w103/01-phien-hoc.webp"
    caption: "Phien hoc"
    group: "ui"
    label: "Phien hoc"
  - src: "/img/w103/02-danh-muc.webp"
    caption: "Danh muc"
    group: "ui"
    label: "Danh muc"
  - src: "/img/w103/03-lich-xu-ly.webp"
    caption: "Lich xu ly"
    group: "ui"
    label: "Lich xu ly"
  - src: "/img/w103/04-nguoi-hoc.webp"
    caption: "Nguoi hoc"
    group: "ui"
    label: "Nguoi hoc"
  - src: "/img/w103/05-so-phien-con-lai.webp"
    caption: "So phien con lai"
    group: "ui"
    label: "So phien con lai"
  - src: "/img/w103/06-thanh-toan.webp"
    caption: "Thanh toan"
    group: "ui"
    label: "Thanh toan"
  - src: "/img/w103/07-bao-cao.webp"
    caption: "Bao cao"
    group: "ui"
    label: "Bao cao"
  - src: "/img/w103/08-tong-quan.webp"
    caption: "Tong quan"
    group: "ui"
    label: "Tong quan"
  - src: "/img/w103/09-cai-dat.webp"
    caption: "Cai dat"
    group: "ui"
    label: "Cai dat"
  - src: "/img/w103/10-tong-quan-mobile.webp"
    caption: "Tong quan mobile"
    group: "ui"
    label: "Tong quan mobile"
  - src: "/img/w103/11-dang-nhap.webp"
    caption: "Dang nhap"
    group: "ui"
    label: "Dang nhap"
  - src: "/img/w103/12-dang-nhap-mobile.webp"
    caption: "Dang nhap mobile"
    group: "ui"
    label: "Dang nhap mobile"
  - src: "/img/w103/preview-use-case.webp"
    caption: "Sơ đồ Use Case"
    group: "diagram"
    label: "Sơ đồ Use Case"
  - src: "/img/w103/preview-erd.webp"
    caption: "Sơ đồ ERD"
    group: "diagram"
    label: "Sơ đồ ERD"
tags: ["python", "sqlite"]
published: true
desc: "Mô tả: Website theo dõi thói quen học tập: đọc sách 30 phút, học từ vựng, bài tập toán, ôn tiếng Anh, nhật ký học, học lập trình, thiền tập trung, tổng kết tuần, hồ sơ người học, phiên học, lịch xử lý, số phiên còn lại, thanh toán nội bộ, báo cáo và xuất CSV. Đăng nhập có phiên phía máy chủ và phân quyền ba vai trò do "
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["ứng dụng theo dõi thói quen học tập", "source code quản lý phiên học", "quản lý kế hoạch học tập", "theo dõi phiên học và lịch xử lý", "StudyHabit Tracker", "đồ án quản lý học tập"]
features:
  - "Đăng nhập có phiên phía máy chủ, cookie HttpOnly và đăng xuất hủy phiên. Ba vai trò được máy chủ kiểm tra ở mọi trang và thao tác: quản lý toàn quyền, nhân viên vận hành phiên học, khách hàng chỉ xem. Sai vai trò bị chặn với thông báo không có quyền."
  - "Danh mục 20 mục thói quen học theo bốn nhóm Đọc, Ngôn ngữ, Kỹ năng, Ôn tập, mỗi mục có mô tả, đơn giá và số phiên còn lại."
  - "Hồ sơ 24 người học và 36 phiên học khởi tạo; lọc phiên học theo từ khóa và năm trạng thái."
  - "Tạo phiên học có kiểm tra dữ liệu: người học và nội dung học phải tồn tại, số phiên từ 1 trở lên và không vượt số phiên còn lại. Tạo thành công trừ số phiên còn lại, hủy phiên hoàn lại số phiên."
  - "Chuyển trạng thái theo bước hợp lệ trong năm trạng thái; khi phiên học hoàn thành, hệ thống tự ghi một khoản thanh toán nội bộ đúng tổng tiền và không ghi trùng."
  - "Lịch xử lý xếp 24 phiên học mới nhất lên trước; báo cáo theo trạng thái và xuất CSV cho quản lý."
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
    detail: "12 ảnh giao diện, 0 ảnh mô tả và 2 sơ đồ xem trước trên trang."
  - label: "Hướng dẫn cài đặt"
    format: "README.md"
    detail: "Tài khoản khởi tạo và lệnh chạy."
  - label: "Video giới thiệu thao tác"
    format: "MP4, 5:33"
    detail: "Xem ngay ở tab Video giới thiệu phía trên."
faq:
  - q: "Theo dõi những gì?"
    a: "Danh mục thói quen học, hồ sơ người học, phiên học, lịch xử lý, số phiên còn lại và chi phí."
  - q: "Dữ liệu khởi tạo gồm gì?"
    a: "24 hồ sơ người học, 20 mục thói quen học và 36 phiên học tự tạo lần đầu."
  - q: "Phân quyền thế nào?"
    a: "Quản lý toàn quyền, nhân viên vận hành, khách hàng chỉ xem; máy chủ kiểm tra phiên và vai trò, sai vai trò bị chặn."
  - q: "Có thông báo đẩy không?"
    a: "Chưa nối thông báo đẩy thật; lịch xử lý xem trong ứng dụng."
  - q: "Chi phí ra sao?"
    a: "Khi phiên học hoàn thành, hệ thống tự ghi một khoản thanh toán nội bộ; cổng thanh toán thật chưa nối."
  - q: "Có báo cáo không?"
    a: "Tổng quan, báo cáo theo trạng thái và xuất CSV cho quản lý."
setup:
  - title: "Cài Python"
    description: "Python 3.10 trở lên, chỉ dùng thư viện chuẩn."
  - title: "Chạy chương trình"
    description: "Chạy python3 src/app.py, mở http://127.0.0.1:8033/login; dữ liệu SQLite tự tạo lần đầu."
  - title: "Đăng nhập"
    description: "Đăng nhập bằng tài khoản khởi tạo trong README kèm gói và đổi mật khẩu trước khi dùng thật."
changelog: ["Bản hiện tại: giao diện, tài liệu Word, slide, sơ đồ và video giới thiệu kèm phụ đề riêng đồng bộ với chương trình."]
require: ["Python 3.10 trở lên", "Trình duyệt web hiện đại"]
---

# Ứng dụng theo dõi thói quen học tập StudyHabit Tracker: phiên học, lịch xử lý, báo cáo

Mô tả: Website theo dõi thói quen học tập: đọc sách 30 phút, học từ vựng, bài tập toán, ôn tiếng Anh, nhật ký học, học lập trình, thiền tập trung, tổng kết tuần, hồ sơ người học, phiên học, lịch xử lý, số phiên còn lại, thanh toán nội bộ, báo cáo và xuất CSV. Đăng nhập có phiên phía máy chủ và phân quyền ba vai trò do máy chủ kiểm tra.

![Sơ đồ Use Case](/img/w103/preview-use-case.webp)

![Phien hoc](/img/w103/01-phien-hoc.webp)

*Phien hoc trong chương trình đang chạy.*

## Giới hạn cần biết trước khi dùng

- Không tự tính chuỗi ngày liên tục.
- Chưa nối thông báo đẩy thật hay cổng thanh toán thật; thanh toán là sổ ghi nhận nội bộ, SQLite cục bộ.

Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định.

*Ảnh: "Sias Library - Students Studying 2017", Gary Todd, Wikimedia Commons, CC0. https://commons.wikimedia.org/wiki/File:Sias_Library_-_Students_Studying_2017.jpg*

*Ảnh: "Notebook writing", Jairus Monilla, Wikimedia Commons, Public domain. https://commons.wikimedia.org/wiki/File:Notebook_writing.jpg*

Nhạc nền video giới thiệu: "Carefree" — Kevin MacLeod (incompetech.com), giấy phép CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/).
