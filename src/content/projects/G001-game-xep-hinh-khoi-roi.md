---
title: "Code game xếp hình khối rơi HTML5 Canvas JavaScript, giữ khối combo và bảng điểm cao"
date: 2026-12-24
category: "web"
price: 69000
sale: 0
thumbnail: "/img/g001/02.webp"
images:
  - "/img/g001/01.webp"
  - "/img/g001/02.webp"
  - "/img/g001/03.webp"
  - "/img/g001/04.webp"
  - "/img/g001/05.webp"
  - "/img/g001/06.webp"
  - "/img/g001/07.webp"
  - "/img/g001/08.webp"
imageCaptions:
  - "Menu bắt đầu game xếp hình khối rơi"
  - "Đang chơi, bàn cờ cùng điểm số và khối tiếp theo"
  - "Bàn cờ sắp xóa bốn hàng"
  - "Khối tiếp theo và ô giữ khối"
  - "Tạm dừng ván chơi"
  - "Cấp độ cao, tốc độ rơi tăng dần"
  - "Bảng điểm cao lưu trên máy"
  - "Kết thúc ván và lưu điểm theo tên"
gallery:
  - src: "/img/g001/01.webp"
    caption: "Menu bắt đầu game xếp hình khối rơi"
    group: "ui"
    label: "Giao diện 1"
  - src: "/img/g001/02.webp"
    caption: "Đang chơi, bàn cờ cùng điểm số và khối tiếp theo"
    group: "ui"
    label: "Giao diện 2"
  - src: "/img/g001/03.webp"
    caption: "Bàn cờ sắp xóa bốn hàng"
    group: "ui"
    label: "Giao diện 3"
  - src: "/img/g001/04.webp"
    caption: "Khối tiếp theo và ô giữ khối"
    group: "ui"
    label: "Giao diện 4"
  - src: "/img/g001/preview-data.webp"
    caption: "Sơ đồ dữ liệu và trạng thái của game, thay ERD vì không dùng cơ sở dữ liệu"
    group: "diagram"
    label: "Sơ đồ dữ liệu"
  - src: "/img/g001/preview-use-case.webp"
    caption: "Sơ đồ Use Case của người chơi"
    group: "diagram"
    label: "Sơ đồ Use Case"
tags: ['html5','canvas','javascript','game']
published: true
desc: "Source code game xếp hình khối rơi HTML5 Canvas và JavaScript thuần chạy ngay trên trình duyệt: bảy loại khối màu, xoay đẩy tường, thả nhanh kèm bóng khối, giữ khối, hàng đợi bốn khối tiếp theo, xóa hàng tính điểm nhân cấp độ và combo, bảng điểm cao lưu trên máy, chơi bằng bàn phím và nút cảm ứng, kèm báo cáo Word 23 trang, slide 14 trang và 10 sơ đồ."
imageNote: "Ảnh giao diện"
testStatus: "Đã kiểm chứng"
keywords: ["game xếp hình khối rơi", "mã nguồn game HTML5 Canvas", "game JavaScript trên trình duyệt", "game arcade xếp hình", "code game giữ khối combo", "bảng điểm cao localStorage"]
features:
  - "Bảy loại khối màu phát theo túi bảy khối, xoay có đẩy tường khi sát biên, thả nhanh kèm bóng khối báo vị trí khóa"
  - "Xóa 1, 2, 3, 4 hàng tính điểm tăng dần nhân cấp độ, thưởng combo khi xóa hàng nhiều lượt liên tiếp"
  - "Cấp độ tăng sau mỗi 10 hàng đã xóa, chu kỳ rơi rút ngắn dần theo cấp độ"
  - "Hàng đợi bốn khối tiếp theo và ô giữ khối, mỗi lượt rơi giữ được một lần"
  - "Tạm dừng, chơi lại, bảng điểm cao lưu ngay trên máy, âm thanh WebAudio bật tắt được"
documents:
  - label: "Mã nguồn game"
    format: "HTML5 Canvas JavaScript"
    detail: "Lõi game tách riêng dùng chung cho trình duyệt và Node.js, không thư viện ngoài"
  - label: "Báo cáo đồ án"
    format: "Word (.docx)"
    diagrams: 10
    detail: "Báo cáo 23 trang gồm chức năng, quy tắc chơi, thiết kế và kiểm chứng, nhúng đủ 10 sơ đồ có chú thích"
  - label: "Slide thuyết trình"
    format: "PowerPoint (.pptx)"
    slides: 14
    detail: "Giới thiệu đề tài, chức năng, thiết kế và kết quả"
  - label: "Bộ sơ đồ thiết kế"
    format: "PNG"
    diagrams: 10
    detail: "Ngữ cảnh, kiến trúc, Use Case, Activity, State, Sequence, Class, dữ liệu và trạng thái, flowchart triển khai và luồng chính"
  - label: "Ảnh giao diện"
    format: "PNG"
    detail: "8 ảnh màn chơi thật và bìa sản phẩm giá 69.000đ"
faq:
  - q: "Game chạy thế nào?"
    a: "Mở tệp index.html trong thư mục mã nguồn bằng trình duyệt là chơi, không cần cài đặt thêm và không cần tài khoản."
  - q: "Chơi trên điện thoại được không?"
    a: "Giao diện có sáu nút cảm ứng và bố cục tự co theo màn hình điện thoại, chơi được bằng chạm hoặc bàn phím."
  - q: "Đã kiểm chứng chưa?"
    a: "Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định."
setup:
  - title: "Giải nén gói"
    description: "Giải nén gói sản phẩm vào một thư mục trên máy."
  - title: "Mở game"
    description: "Mở tệp index.html trong thư mục mã nguồn bằng trình duyệt, hoặc chạy máy chủ tĩnh rồi mở địa chỉ local."
  - title: "Bắt đầu chơi"
    description: "Nhập tên người chơi, bấm Bắt đầu chơi và điều khiển bằng bàn phím hoặc nút cảm ứng."
changelog: ["v1.0: hoàn thiện gói đồ án gồm mã nguồn HTML5 Canvas JavaScript, báo cáo Word 23 trang, slide 14 trang và 10 sơ đồ"]
require: ["Trình duyệt web hiện đại"]
---

# Code game xếp hình khối rơi HTML5 Canvas JavaScript

Game xếp hình khối rơi chạy ngay trên trình duyệt với giao diện arcade nền tối, bàn chơi ở giữa cùng hai cột panel điểm số, khối tiếp theo và khối giữ. Bảy loại khối màu rơi xuống bàn 10 cột x 20 hàng, người chơi xoay, trượt và thả khối để lấp kín từng hàng ngang, giữ khối đẹp cho lượt sau, ăn combo và leo cấp độ khi tốc độ rơi tăng dần. Mở file là chơi, không cần cài đặt thêm. Giá HTLT: 69.000đ.

![Đang chơi game xếp hình khối rơi](/img/g001/02.webp)

*Màn chơi thật: bàn cờ, điểm số, khối tiếp theo và ô giữ khối.*

![Bàn cờ sắp xóa bốn hàng](/img/g001/03.webp)

*Bàn cờ sắp xóa bốn hàng, điểm thưởng tăng theo số hàng và cấp độ.*

## Chức năng nổi bật

- Bảy loại khối màu, xoay đẩy tường, thả nhanh kèm bóng khối.
- Giữ khối, hàng đợi bốn khối tiếp theo, combo và cấp độ tăng tốc độ rơi.
- Bảng điểm cao lưu trên máy, chơi bằng bàn phím và cảm ứng, âm thanh bật tắt.

Đã kiểm chứng đầy đủ các chức năng chính, chương trình vận hành ổn định.

![Sơ đồ dữ liệu và trạng thái](/img/g001/preview-data.webp)

*Sơ đồ dữ liệu và trạng thái: bàn cờ, khối đang rơi, hàng đợi, ô giữ và bản ghi điểm cao.*
