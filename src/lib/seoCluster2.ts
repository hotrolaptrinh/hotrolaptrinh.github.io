import type { SeoArticle } from "./seoCluster";

const link = (href: string, label: string) =>
  `<a href="${href}" class="font-bold text-indigo-700 hover:underline">${label}</a>`;

export const DE_TAI_DE_LAM: SeoArticle = {
  slug: "de-tai-do-an-cntt-de-lam",
  breadcrumb: "Đề tài đồ án CNTT dễ làm",
  title: "Đề tài đồ án CNTT dễ làm mà vẫn đủ chiều sâu để bảo vệ",
  h1: "Đề tài đồ án CNTT dễ làm: chọn ngách nào vừa sức mà vẫn ghi điểm?",
  description:
    "Gợi ý đề tài đồ án CNTT dễ làm theo nhóm quản lý thực tế, tiêu chí chọn đề tài vừa sức, phạm vi chức năng nên chốt và các đề tài có sẵn code kèm báo cáo để tham khảo.",
  intro:
    "Đề tài đồ án CNTT dễ làm không có nghĩa là đề tài sơ sài. Bí quyết là chọn bài toán quản lý theo ngách cụ thể, nghiệp vụ bạn hiểu rõ, công nghệ đã học và phạm vi chức năng chốt gọn trong vài tuần. Bài này gợi ý các nhóm đề tài vừa sức, cách ước lượng khối lượng và những đề tài thực tế bạn có thể xem ngay kèm code và báo cáo.",
  sections: [
    {
      id: "tieu-chi",
      heading: "Tiêu chí chọn đề tài dễ làm mà vẫn đủ chiều sâu",
      paragraphs: [
        "Một đề tài vừa sức thường thỏa ba điều kiện: bạn giải thích được luồng nghiệp vụ mà không cần tra cứu, công nghệ phần lớn đã học trên lớp, và chương trình demo được trọn vẹn trong 5 đến 10 phút. Đề tài quản lý theo ngách đáp ứng cả ba: có đăng nhập phân quyền, thêm sửa xóa, tìm kiếm, thống kê và báo cáo, đủ chất liệu cho báo cáo và slide.",
      ],
      bullets: [
        "Nghiệp vụ quen thuộc: bãi giữ xe, kho hàng, phòng khám, trường học, dịch vụ sửa chữa.",
        "Có ít nhất một luồng riêng tạo điểm nhấn, ví dụ tính phí theo thẻ tháng, xuất kho theo hạn dùng, nhắc lịch tiêm phòng.",
        "Dữ liệu mẫu tự tạo được, không phụ thuộc dữ liệu thật của doanh nghiệp.",
        "Phạm vi chốt được: 5 đến 8 chức năng cốt lõi chạy ổn thay vì 15 chức năng dở dang.",
      ],
    },
    {
      id: "nhom-de-tai",
      heading: "Các nhóm đề tài đồ án CNTT dễ làm theo nghiệp vụ",
      image: {
        src: "/img/w00020-v2/02-the-lop-diem-danh.webp",
        alt: "Giao diện điểm danh theo lớp của phần mềm quản lý trường mầm non Laravel",
        caption: "Đề tài quản lý trường mầm non: điểm danh học sinh theo lớp, nghiệp vụ quen thuộc và dễ trình bày.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        `Dưới đây là các nhóm đề tài quản lý thực tế, mỗi nhóm kèm ví dụ đề tài đang có sẵn ${link("/code-do-an/", "code đồ án")} kèm báo cáo để bạn hình dung phạm vi. Chọn nhóm gần với trải nghiệm của bạn nhất để viết báo cáo tự nhiên và trả lời phản biện tự tin.`,
      ],
      table: {
        head: ["Nhóm đề tài", "Luồng nghiệp vụ tạo điểm nhấn", "Ví dụ tham khảo"],
        rows: [
          ["Quản lý dịch vụ theo lịch", "Đặt lịch, nhắc hẹn, phân công nhân viên, thanh toán", "Phòng khám thú y, studio chụp ảnh, vệ sinh theo ca"],
          ["Quản lý kho và hàng hóa", "Nhập xuất tồn, hạn dùng, cảnh báo sắp hết hàng", "Kho lạnh thực phẩm, xưởng may, xưởng in ấn"],
          ["Quản lý vận hành nội bộ", "Thẻ tháng, điểm danh, học phí, báo cáo theo kỳ", "Bãi giữ xe thẻ tháng, trường mầm non, trung tâm đào tạo lái xe"],
          ["Quản lý đơn hàng và vận chuyển", "Tạo đơn, điều phối, theo dõi trạng thái, đối soát", "Vận chuyển nội thành, bán vé xe khách, nông trại rau sạch"],
        ],
      },
    },
    {
      id: "pham-vi",
      heading: "Chốt phạm vi chức năng thế nào để kịp tiến độ?",
      image: {
        src: "/img/w00013-v2/02-tong-quan-gantt.webp",
        alt: "Biểu đồ Gantt vụ mùa của phần mềm quản lý nông trại rau sạch",
        caption: "Đề tài nông trại rau sạch với biểu đồ Gantt vụ mùa, phạm vi chức năng rõ theo từng giai đoạn.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Hãy viết ra danh sách chức năng theo ba mức: bắt buộc để demo, nên có nếu còn thời gian, và để dành phần hướng phát triển trong báo cáo. Tuần đầu chốt đề tài và thiết kế cơ sở dữ liệu, các tuần giữa làm chức năng cốt lõi, tuần cuối dành cho kiểm thử, viết báo cáo và luyện demo. Đừng để báo cáo đến sát hạn mới viết, vì sơ đồ và ảnh giao diện cần khớp với chương trình cuối cùng.",
        `Nếu bạn chưa chắc về công nghệ, bài ${link("/code-do-an-theo-cong-nghe/", "so sánh code đồ án theo công nghệ")} giúp cân nhắc giữa Python, PHP, Java, ASP.NET và Node.js theo máy tính và môn học.`,
      ],
    },
    {
      id: "de-tai-co-san",
      heading: "Đề tài có sẵn code và báo cáo để tham khảo phạm vi",
      paragraphs: [
        "Bảng dưới đây là các đề tài đang mở bán kèm báo cáo Word, slide và hướng dẫn cài đặt. Kể cả khi tự làm từ đầu, bạn cũng có thể dùng danh sách này để ước lượng phạm vi chức năng và cấu trúc tài liệu cho đề tài của mình.",
      ],
      productTable: true,
    },
  ],
  faqs: [
    {
      q: "Đề tài quản lý có bị đánh giá là quá cũ không?",
      a: "Đề tài quản lý chung chung dễ bị xem là cũ, nhưng quản lý theo ngách cụ thể với luồng nghiệp vụ riêng như thẻ tháng, hạn dùng hay nhắc lịch vẫn đủ chiều sâu nếu bạn trình bày rõ bài toán và thiết kế.",
    },
    {
      q: "Nên chọn đề tài theo công nghệ nào cho dễ làm?",
      a: "Chọn công nghệ bạn đã học và máy tính chạy ổn định: Python SQLite nhẹ máy, PHP MySQL quen thuộc với môn web, Java Spring Boot và ASP.NET phù hợp khi trường dạy các stack này.",
    },
    {
      q: "Làm đồ án một mình nên chốt bao nhiêu chức năng?",
      a: "Khoảng 5 đến 8 chức năng cốt lõi chạy ổn, có phân quyền, tìm kiếm và thống kê là vừa sức cho một người, đồng thời đủ nội dung cho báo cáo và slide.",
    },
  ],
  related: [
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/chon-de-tai-do-an-lap-trinh/", "Cách chọn đề tài đồ án lập trình theo thời gian và máy tính"],
    ["/bao-cao-do-an-cntt-gom-nhung-gi/", "Báo cáo đồ án CNTT gồm những phần nào?"],
  ],
};

export const BAO_CAO: SeoArticle = {
  slug: "bao-cao-do-an-cntt-gom-nhung-gi",
  breadcrumb: "Báo cáo đồ án CNTT",
  title: "Báo cáo đồ án CNTT gồm những phần nào? Cấu trúc chuẩn và cách viết",
  h1: "Báo cáo đồ án CNTT gồm những phần nào?",
  description:
    "Cấu trúc báo cáo đồ án CNTT chuẩn: tổng quan, phân tích yêu cầu, thiết kế hệ thống và cơ sở dữ liệu, cài đặt, kiểm thử, kết luận; cách viết để báo cáo khớp với chương trình và slide bảo vệ.",
  intro:
    "Báo cáo đồ án CNTT thường gồm bìa, mục lục, chương tổng quan, phân tích yêu cầu, thiết kế hệ thống và cơ sở dữ liệu, cài đặt chương trình, kiểm thử và kết luận, kèm sơ đồ Use Case, ERD, Activity, Sequence và ảnh giao diện. Bài này giải thích vai trò từng phần, thứ tự viết hiệu quả và cách đối chiếu báo cáo với code để tránh lệch nội dung khi bảo vệ.",
  sections: [
    {
      id: "cau-truc",
      heading: "Cấu trúc báo cáo đồ án CNTT chuẩn gồm các chương nào?",
      image: {
        src: "/img/w00018-v2/preview-word-p2.webp",
        alt: "Trang mục lục báo cáo Word của đồ án quản lý phòng lab xét nghiệm mẫu",
        caption: "Mục lục báo cáo đồ án phòng lab xét nghiệm mẫu theo cấu trúc chương chuẩn.",
        width: 765,
        height: 990,
      },
      paragraphs: [
        "Mẫu báo cáo của mỗi trường có thể khác nhau về tên chương và định dạng, nhưng khung nội dung thường thống nhất. Hãy lấy mẫu của trường làm chuẩn trình bày, còn nội dung viết theo khung dưới đây để không thiếu phần hội đồng quan tâm.",
      ],
      table: {
        head: ["Phần báo cáo", "Nội dung cần có"],
        rows: [
          ["Bìa, mục lục, danh mục hình và bảng", "Tên đề tài, thông tin sinh viên và giảng viên hướng dẫn, mục lục tự động"],
          ["Chương 1: Tổng quan", "Lý do chọn đề tài, mục tiêu, phạm vi, đối tượng sử dụng, công nghệ dự kiến"],
          ["Chương 2: Cơ sở lý thuyết và công nghệ", "Ngôn ngữ, framework, cơ sở dữ liệu và lý do lựa chọn"],
          ["Chương 3: Phân tích và thiết kế", "Yêu cầu chức năng, sơ đồ Use Case, ERD, Activity, Sequence, thiết kế giao diện"],
          ["Chương 4: Cài đặt chương trình", "Kiến trúc thư mục, chức năng chính kèm ảnh giao diện, luồng xử lý tiêu biểu"],
          ["Chương 5: Kiểm thử", "Kịch bản kiểm thử các luồng chính, kết quả đạt được, lỗi đã sửa"],
          ["Kết luận và hướng phát triển", "Kết quả đạt được, hạn chế thật của chương trình, hướng mở rộng khả thi"],
          ["Tài liệu tham khảo và phụ lục", "Nguồn đã dùng, hướng dẫn cài đặt và tài khoản mẫu nếu trường yêu cầu"],
        ],
      },
    },
    {
      id: "so-do",
      heading: "Sơ đồ nào cần có trong báo cáo đồ án CNTT?",
      image: {
        src: "/img/w00018-v2/preview-so-do-erd.webp",
        alt: "Sơ đồ ERD cơ sở dữ liệu phòng lab xét nghiệm mẫu trong báo cáo đồ án",
        caption: "Sơ đồ ERD của đề tài phòng lab, một trong các sơ đồ thiết kế cần có trong báo cáo.",
        width: 1800,
        height: 1150,
      },
      paragraphs: [
        "Bốn sơ đồ thường được hội đồng xem kỹ nhất là Use Case thể hiện ai làm được gì, ERD thể hiện bảng dữ liệu và quan hệ, Activity thể hiện luồng nghiệp vụ chính, và Sequence thể hiện tương tác giữa giao diện, xử lý và cơ sở dữ liệu. Mỗi sơ đồ nên có đoạn giải thích ngắn ngay bên dưới: sơ đồ này mô tả điều gì, điểm nào cần chú ý.",
      ],
      bullets: [
        "Use Case: tác nhân và chức năng đúng với phân quyền trong chương trình.",
        "ERD: bảng, khóa chính, khóa ngoại khớp với cơ sở dữ liệu thật.",
        "Activity: luồng nghiệp vụ tiêu biểu như tạo đơn, đặt lịch, xuất kho.",
        "Sequence: một luồng xử lý quan trọng từ thao tác người dùng tới lưu dữ liệu.",
      ],
    },
    {
      id: "viet-khop-code",
      heading: "Viết báo cáo thế nào để khớp với chương trình?",
      paragraphs: [
        `Nguyên tắc quan trọng nhất: báo cáo mô tả đúng chương trình bạn sẽ demo. Chức năng nào không có trong code thì không viết là đã làm; ảnh giao diện chụp từ bản chạy cuối cùng; số bảng trong ERD khớp dữ liệu mẫu. Khi nhận một bộ ${link("/code-do-an/", "code đồ án")} có sẵn báo cáo, hãy đối chiếu từng mục chức năng trong báo cáo với chương trình và chỉnh lại tên đề tài, dữ liệu mẫu, kết luận cho khớp bài của bạn.`,
        "Thứ tự viết hiệu quả là viết chương thiết kế và cài đặt khi chương trình đã ổn định, viết kiểm thử sau khi chạy thử các luồng chính, cuối cùng mới viết tổng quan và kết luận. Cách này tránh phải sửa lại toàn bộ khi chức năng thay đổi.",
      ],
    },
    {
      id: "slide",
      heading: "Slide bảo vệ nên rút gọn từ báo cáo ra sao?",
      paragraphs: [
        `Slide không phải bản sao của báo cáo. Một bộ slide gọn thường gồm: bài toán, mục tiêu, công nghệ, sơ đồ tổng thể, các chức năng chính, demo trực tiếp, kiểm thử và kết luận. Mỗi slide một ý, chữ lớn, ưu tiên sơ đồ và ảnh giao diện. Bài ${link("/cau-hoi-phan-bien-do-an-cntt/", "câu hỏi phản biện đồ án CNTT")} giúp bạn chuẩn bị phần hỏi đáp sau khi trình bày.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Báo cáo đồ án CNTT dài bao nhiêu trang là đủ?",
      a: "Độ dài phụ thuộc quy định của trường và quy mô đề tài. Quan trọng hơn số trang là đủ các chương tổng quan, phân tích, thiết kế, cài đặt, kiểm thử, kết luận và nội dung khớp với chương trình.",
    },
    {
      q: "Có cần đưa mã nguồn vào báo cáo không?",
      a: "Thường chỉ đưa đoạn mã tiêu biểu minh họa luồng xử lý quan trọng, không dán toàn bộ mã nguồn. Hãy theo mẫu của trường và tập trung giải thích quyết định thiết kế.",
    },
    {
      q: "Báo cáo có sẵn kèm code có dùng nguyên văn được không?",
      a: "Bạn nên chỉnh lại tên đề tài, thông tin cá nhân, dữ liệu mẫu và kết luận cho khớp bài của mình, đồng thời đọc kỹ để trả lời được câu hỏi của giảng viên về thiết kế và luồng xử lý.",
    },
  ],
  related: [
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/chuan-bi-bao-ve-do-an-lap-trinh/", "Chuẩn bị bảo vệ đồ án lập trình"],
    ["/cau-hoi-phan-bien-do-an-cntt/", "Câu hỏi phản biện đồ án CNTT thường gặp"],
  ],
};

export const PHAN_BIEN: SeoArticle = {
  slug: "cau-hoi-phan-bien-do-an-cntt",
  breadcrumb: "Câu hỏi phản biện đồ án CNTT",
  title: "Câu hỏi phản biện đồ án CNTT thường gặp và cách trả lời",
  h1: "Câu hỏi phản biện đồ án CNTT thường gặp: chuẩn bị trả lời thế nào?",
  description:
    "Tổng hợp câu hỏi phản biện đồ án CNTT về đề tài, cơ sở dữ liệu, kiến trúc, bảo mật, kiểm thử và hướng phát triển, kèm cách trả lời ngắn gọn dựa trên chương trình thật của bạn.",
  intro:
    "Câu hỏi phản biện đồ án CNTT thường xoay quanh lý do chọn đề tài và công nghệ, thiết kế cơ sở dữ liệu, luồng xử lý chính, bảo mật và phân quyền, cách kiểm thử và hướng phát triển. Bài này tổng hợp các nhóm câu hỏi hay gặp và cách trả lời dựa trên chương trình thật, giúp bạn luyện trước buổi bảo vệ thay vì học thuộc câu trả lời mẫu.",
  sections: [
    {
      id: "de-tai-cong-nghe",
      heading: "Nhóm câu hỏi về đề tài và công nghệ",
      paragraphs: [
        "Hội đồng thường mở đầu bằng lý do chọn đề tài, điểm khác biệt so với phần mềm có sẵn và vì sao chọn công nghệ này. Câu trả lời tốt nêu bài toán cụ thể, người dùng cụ thể và giới hạn phạm vi bạn đã chốt, thay vì nói chung chung về xu hướng.",
      ],
      bullets: [
        "<strong>Vì sao chọn đề tài này?</strong> Nêu bài toán thực tế, người dùng và khó khăn hiện tại mà chương trình giải quyết.",
        "<strong>Khác gì phần mềm có sẵn?</strong> Chỉ ra ngách nghiệp vụ và luồng riêng, ví dụ thẻ tháng, hạn dùng, nhắc lịch.",
        "<strong>Vì sao chọn công nghệ này?</strong> Liên hệ môn học đã học, yêu cầu máy và khả năng mở rộng trong phạm vi đề tài.",
        "<strong>Phạm vi đề tài gồm gì, không gồm gì?</strong> Trả lời thẳng phần đã làm và phần để hướng phát triển.",
      ],
    },
    {
      id: "co-so-du-lieu",
      heading: "Nhóm câu hỏi về cơ sở dữ liệu và thiết kế",
      image: {
        src: "/img/w00015-v2/preview-so-do-erd.webp",
        alt: "Sơ đồ ERD cơ sở dữ liệu chăm sóc người cao tuổi dùng để trả lời câu hỏi phản biện",
        caption: "Sơ đồ ERD đề tài chăm sóc người cao tuổi: nhìn vào đây trả lời được quan hệ giữa các bảng.",
        width: 1800,
        height: 1230,
      },
      paragraphs: [
        `Đây là nhóm câu hỏi phân loại rõ nhất. Hãy thuộc sơ đồ ERD của mình: bảng chính, khóa chính, khóa ngoại, quan hệ nhiều nhiều xử lý ra sao, dữ liệu mẫu lấy từ đâu. Nếu dùng SQLite hay lưu file thay vì database server, giải thích lý do phù hợp quy mô đề tài và giới hạn khi nhiều người dùng cùng lúc. Nội dung này cũng nên khớp với ${link("/bao-cao-do-an-cntt-gom-nhung-gi/", "báo cáo đồ án CNTT")} bạn đã nộp.`,
      ],
      bullets: [
        "Bảng nào là trung tâm, quan hệ với các bảng còn lại thế nào?",
        "Làm sao tránh trùng dữ liệu và đảm bảo toàn vẹn khi xóa bản ghi liên quan?",
        "Tìm kiếm và thống kê dựa trên trường nào, dữ liệu lớn lên thì xử lý ra sao?",
        "Sao lưu và khôi phục dữ liệu thực hiện thế nào?",
      ],
    },
    {
      id: "bao-mat-kiem-thu",
      heading: "Nhóm câu hỏi về bảo mật, phân quyền và kiểm thử",
      paragraphs: [
        "Hãy chuẩn bị sẵn cách đăng nhập và phân quyền hoạt động, mật khẩu lưu thế nào, người dùng thường không vào được chức năng quản trị ra sao. Với kiểm thử, nêu các luồng chính đã chạy thử: đăng nhập, thêm sửa xóa, tìm kiếm, thống kê và các trường hợp biên như nhập thiếu dữ liệu hoặc trùng mã.",
      ],
      bullets: [
        "Phân quyền theo vai trò thực hiện ở đâu, kiểm tra ở giao diện hay phía xử lý?",
        "Đã kiểm thử những luồng nào, kết quả ra sao, lỗi nào từng gặp và đã sửa thế nào?",
        "Chương trình xử lý thế nào khi nhập sai, mất kết nối hoặc dữ liệu trùng?",
      ],
    },
    {
      id: "demo",
      heading: "Chuẩn bị demo để trả lời bằng chương trình thật",
      image: {
        src: "/img/w00018-v2/02-workflow-mau.webp",
        alt: "Giao diện quy trình xử lý mẫu của phần mềm quản lý phòng lab xét nghiệm",
        caption: "Demo quy trình xử lý mẫu của chương trình phòng lab khi trả lời phản biện.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        `Cách trả lời thuyết phục nhất là mở đúng màn hình và thao tác ngay. Hãy luyện kịch bản demo theo thứ tự: đăng nhập, tạo dữ liệu mới, xử lý nghiệp vụ chính, tìm kiếm, xem thống kê. Chuẩn bị sẵn dữ liệu mẫu và tài khoản theo vai trò. Bài ${link("/chuan-bi-bao-ve-do-an-lap-trinh/", "chuẩn bị bảo vệ đồ án lập trình")} có checklist luyện demo và xử lý sự cố trong phòng bảo vệ.`,
        `Nếu chương trình đang lỗi sát ngày bảo vệ, bạn có thể tham khảo ${link("/dich-vu-sua-code/", "dịch vụ sửa code")} để chẩn đoán và gỡ lỗi theo phạm vi rõ ràng.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Không trả lời được câu hỏi phản biện thì nên làm gì?",
      a: "Hãy thừa nhận phần chưa làm tới, giải thích hướng xử lý nếu có thêm thời gian và quay lại phần chương trình đã làm được. Trả lời trung thực về giới hạn thường tốt hơn đoán sai.",
    },
    {
      q: "Hội đồng hay hỏi nhất về phần nào?",
      a: "Thường là thiết kế cơ sở dữ liệu, luồng nghiệp vụ chính, phân quyền và kiểm thử, vì các phần này cho thấy bạn có hiểu chương trình của mình hay không.",
    },
    {
      q: "Có nên học thuộc câu trả lời mẫu không?",
      a: "Không nên học thuộc nguyên văn. Hãy hiểu chương trình, thuộc sơ đồ ERD và luồng demo, câu trả lời sẽ tự nhiên và khớp với sản phẩm bạn trình bày.",
    },
  ],
  related: [
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/bao-cao-do-an-cntt-gom-nhung-gi/", "Báo cáo đồ án CNTT gồm những phần nào?"],
    ["/chuan-bi-bao-ve-do-an-lap-trinh/", "Chuẩn bị bảo vệ đồ án lập trình"],
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
  ],
};

export const THEO_CONG_NGHE: SeoArticle = {
  slug: "code-do-an-theo-cong-nghe",
  breadcrumb: "Code đồ án theo công nghệ",
  title: "Code đồ án PHP, Java, Python, ASP.NET, Node.js nên chọn loại nào?",
  h1: "Code đồ án theo công nghệ: PHP, Java, Python, ASP.NET hay Node.js?",
  description:
    "So sánh code đồ án PHP, Java Spring Boot, Python, ASP.NET và Node.js theo độ dễ cài đặt, yêu cầu máy, môn học phù hợp và đề tài quản lý đang có sẵn kèm báo cáo.",
  intro:
    "Chọn code đồ án theo công nghệ nên dựa trên môn học bạn đang theo, máy tính bạn có và khả năng giải thích kiến trúc khi bảo vệ. Python nhẹ máy và dễ demo, PHP MySQL quen thuộc với môn web, Java Spring Boot và ASP.NET thể hiện kiến trúc phân lớp rõ, Node.js phù hợp người quen JavaScript. Bài này so sánh từng stack và liên kết tới danh sách đề tài đang bán theo công nghệ.",
  sections: [
    {
      id: "so-sanh",
      heading: "So sánh nhanh các công nghệ làm code đồ án",
      image: {
        src: "/img/w00005-v4/01-kanban-cong-doan.webp",
        alt: "Giao diện kanban công đoạn của phần mềm quản lý xưởng may viết bằng PHP",
        caption: "Code đồ án PHP: bảng kanban công đoạn của đề tài quản lý xưởng may gia công.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Bảng dưới đây tóm tắt điểm mạnh, yêu cầu máy và tình huống phù hợp của từng stack. Không có công nghệ nào tốt nhất cho mọi người; stack bạn hiểu rõ nhất thường là stack bảo vệ tốt nhất.",
      ],
      table: {
        head: ["Công nghệ", "Điểm mạnh", "Yêu cầu máy", "Phù hợp khi"],
        rows: [
          ["Python, SQLite", "Cài nhẹ, chạy nhanh, dễ demo", "Thấp", "Muốn tập trung nghiệp vụ, máy yếu, thời gian ngắn"],
          ["PHP, MySQL, Laravel", "Phổ biến ở môn web, nhiều tài liệu", "Trung bình, cần XAMPP hoặc tương đương", "Học lập trình web, quen hosting PHP"],
          ["Java, Spring Boot", "Kiến trúc phân lớp rõ, thể hiện thiết kế tốt", "Trung bình đến cao, cần JDK và Maven", "Học Java, muốn trình bày kiến trúc bài bản"],
          ["ASP.NET, WinForms", "Gắn với C# và SQL Server, desktop mạnh", "Trung bình, cần .NET và SQL Server", "Học C#, đề tài desktop hoặc web .NET"],
          ["Node.js", "JavaScript toàn trình, API rõ ràng", "Trung bình, cần Node.js", "Quen JavaScript, muốn web app hiện đại"],
        ],
      },
    },
    {
      id: "tung-cong-nghe",
      heading: "Danh sách code đồ án theo từng công nghệ",
      image: {
        src: "/img/w00006-v4/01-tong-quan-ao.webp",
        alt: "Giao diện tổng quan ao nuôi của phần mềm quản lý trang trại thủy sản Java Spring Boot",
        caption: "Code đồ án Java Spring Boot: tổng quan ao nuôi của đề tài quản lý trang trại thủy sản.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        `Mỗi trang công nghệ liệt kê đề tài đang bán, giá, tài liệu kèm theo và điểm cần kiểm tra khi cài đặt: ${link("/source-code/python/", "code đồ án Python")}, ${link("/source-code/php/", "code đồ án PHP")}, ${link("/source-code/java/", "code đồ án Java")}, ${link("/source-code/asp-net/", "code đồ án ASP.NET")} và ${link("/source-code/nodejs/", "code đồ án Node.js")}. Nếu chưa chốt đề tài, xem trước ${link("/de-tai-do-an-cntt-de-lam/", "gợi ý đề tài đồ án CNTT dễ làm")} rồi quay lại chọn stack.`,
      ],
    },
    {
      id: "kiem-tra-may",
      heading: "Kiểm tra máy tính trước khi chốt công nghệ",
      paragraphs: [
        "Trước khi mua hoặc bắt đầu làm, hãy ghi lại phiên bản môi trường máy bạn đang có và so với yêu cầu của sản phẩm. Lệch phiên bản là nguyên nhân phổ biến nhất khiến chương trình không chạy: JDK khác bản, PHP thiếu extension, SQL Server chưa bật dịch vụ, Node.js quá cũ. Mỗi trang sản phẩm tại Hỗ Trợ Lập Trình ghi rõ yêu cầu môi trường để bạn đối chiếu trước.",
      ],
      bullets: [
        "Python: kiểm tra phiên bản Python và thư viện giao diện đi kèm.",
        "PHP: kiểm tra XAMPP, phiên bản PHP và MySQL, bước import file .sql.",
        "Java: kiểm tra JDK, Maven và lần tải thư viện đầu tiên cần mạng.",
        "ASP.NET, WinForms: kiểm tra .NET SDK và SQL Server hoặc LocalDB.",
        "Node.js: kiểm tra phiên bản Node.js và lệnh cài thư viện.",
      ],
    },
  ],
  faqs: [
    {
      q: "Máy yếu nên chọn code đồ án công nghệ nào?",
      a: "Python với SQLite thường nhẹ nhất vì không cần cài database server riêng. PHP với XAMPP cũng khá nhẹ nếu máy đã có sẵn môi trường.",
    },
    {
      q: "Trường dạy Java thì có nên mua code PHP không?",
      a: "Không nên, vì khi bảo vệ bạn phải giải thích kiến trúc và sửa lỗi nhỏ bằng công nghệ của chương trình. Hãy chọn stack khớp môn học để trình bày tự tin.",
    },
    {
      q: "Code đồ án Node.js có khó cài không?",
      a: "Thường chỉ cần cài Node.js đúng phiên bản và chạy lệnh cài thư viện theo hướng dẫn. Hãy đọc yêu cầu môi trường trên trang sản phẩm trước khi mua.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/de-tai-do-an-cntt-de-lam/", "Đề tài đồ án CNTT dễ làm mà vẫn có chiều sâu"],
    ["/huong-dan-mua-source-code-do-an/", "Hướng dẫn mua source code đồ án"],
  ],
};
