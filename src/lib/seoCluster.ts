export interface SeoSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: { head: string[]; rows: string[][] };
  productTable?: boolean;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
}

export interface SeoArticle {
  slug: string;
  breadcrumb: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  sections: SeoSection[];
  faqs: { q: string; a: string }[];
  related: [string, string][];
  datePublished?: string;
  dateModified?: string;
}

const link = (href: string, label: string) =>
  `<a href="${href}" class="font-bold text-indigo-700 hover:underline">${label}</a>`;

export const CODE_DO_AN: SeoArticle = {
  slug: "code-do-an",
  breadcrumb: "Code đồ án",
  title: "Code đồ án trọn bộ có báo cáo Word, slide và hướng dẫn cài đặt",
  h1: "Code đồ án: chọn source code trọn bộ thế nào cho đúng đề tài?",
  description:
    "Tổng hợp code đồ án đang bán kèm báo cáo Word, slide, sơ đồ và hướng dẫn cài đặt, phân theo đề tài và công nghệ Python, PHP, Java, ASP.NET, Node.js.",
  intro:
    "Code đồ án tốt không chỉ là mã nguồn chạy được: bạn còn cần báo cáo Word khớp với chương trình, slide để bảo vệ, sơ đồ thiết kế, dữ liệu mẫu và hướng dẫn cài đặt rõ ràng. Trang này tổng hợp các bộ code đồ án trọn bộ đang mở bán tại Hỗ Trợ Lập Trình, cách chọn theo đề tài và công nghệ, và những điểm cần kiểm tra trước khi mua để tránh trùng đề tài với bạn cùng lớp.",
  sections: [
    {
      id: "code-do-an-tron-bo-gom-gi",
      heading: "Code đồ án trọn bộ gồm những gì?",
      image: {
        src: "/img/w003-v4/01-so-do-o-xe.webp",
        alt: "Giao diện sơ đồ ô xe của phần mềm quản lý bãi giữ xe thẻ tháng viết bằng Python",
        caption: "Giao diện quản lý bãi giữ xe thẻ tháng: sơ đồ ô xe theo khu vực và trạng thái từng ô.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Một bộ code đồ án trọn bộ thường gồm năm phần: mã nguồn đã kiểm thử, cơ sở dữ liệu kèm dữ liệu mẫu để demo ngay, báo cáo Word mô tả bài toán và thiết kế, slide thuyết trình cho buổi bảo vệ, và hướng dẫn cài đặt kèm tài khoản mẫu. Thiếu một trong các phần này, bạn sẽ tốn thêm thời gian tự viết báo cáo, tự vẽ sơ đồ hoặc tự mò cách chạy chương trình.",
        `Tại Hỗ Trợ Lập Trình, mỗi sản phẩm ghi rõ tài liệu bàn giao ngay trên trang chi tiết: báo cáo Word bao nhiêu trang, slide bao nhiêu trang, có sơ đồ nào. Bạn nên đọc bài ${link("/huong-dan-mua-source-code-do-an/", "hướng dẫn mua source code đồ án")} để biết cách đối chiếu gói bàn giao trước khi trả tiền, dù mua ở bất kỳ nơi nào.`,
      ],
      bullets: [
        "<strong>Mã nguồn:</strong> chạy được đăng nhập và các luồng nghiệp vụ chính, đã kiểm thử.",
        "<strong>Cơ sở dữ liệu và dữ liệu mẫu:</strong> import hoặc mở lên là có dữ liệu để demo, không phải tự nhập từ đầu.",
        "<strong>Báo cáo Word:</strong> tổng quan, phân tích, thiết kế, cài đặt và kiểm thử, khớp với chương trình.",
        "<strong>Slide và sơ đồ:</strong> Use Case, ERD, Activity, Sequence phục vụ trình bày và trả lời phản biện.",
        "<strong>Hướng dẫn cài đặt:</strong> yêu cầu môi trường, lệnh chạy và tài khoản mẫu theo vai trò.",
      ],
    },
    {
      id: "danh-sach-code-do-an",
      heading: "Danh sách code đồ án đang bán theo đề tài và công nghệ",
      paragraphs: [
        "Bảng dưới đây liệt kê toàn bộ code đồ án đang mở bán, sắp theo đề tài quản lý thực tế như bãi giữ xe, phòng khám thú y, xưởng may, trang trại thủy sản, kho lạnh, trường mầm non. Giá và tài liệu kèm theo lấy trực tiếp từ trang sản phẩm, bấm vào tên đề tài để xem ảnh giao diện, video giới thiệu và chi tiết gói bàn giao.",
      ],
      productTable: true,
    },
    {
      id: "chon-theo-cong-nghe",
      heading: "Chọn code đồ án theo công nghệ nào?",
      image: {
        src: "/img/diagrams/W003-erd.png",
        alt: "Sơ đồ ERD cơ sở dữ liệu bãi giữ xe gồm người dùng, khu vực, ô xe, thẻ tháng và thanh toán",
        caption: "Sơ đồ ERD của đề tài bãi giữ xe, phần tài liệu thiết kế thường kèm theo code đồ án.",
        width: 1960,
        height: 1260,
      },
      paragraphs: [
        `Công nghệ nên khớp với môn học và thứ bạn đã học, vì khi bảo vệ bạn phải giải thích được kiến trúc và sửa được lỗi nhỏ. Nếu trường dạy PHP và MySQL, chọn code PHP hoặc Laravel; học Java thì chọn Spring Boot; quen C# thì ASP.NET hoặc WinForms; muốn nhẹ máy và dễ cài thì Python SQLite. Bài ${link("/code-do-an-theo-cong-nghe/", "so sánh code đồ án PHP, Java, Python, ASP.NET và Node.js")} phân tích ưu nhược điểm và yêu cầu máy của từng stack.`,
      ],
      table: {
        head: ["Công nghệ", "Phù hợp khi", "Trang danh sách"],
        rows: [
          ["Python, SQLite", "Muốn cài nhẹ, demo nhanh, đề tài quản lý vừa và nhỏ", link("/source-code/python/", "Code đồ án Python")],
          ["PHP, MySQL, Laravel", "Môn lập trình web, quen XAMPP, cần nhiều chức năng quản lý", link("/source-code/php/", "Code đồ án PHP")],
          ["Java, Spring Boot", "Học Java, muốn kiến trúc phân lớp rõ ràng để trình bày", link("/source-code/java/", "Code đồ án Java")],
          ["ASP.NET, WinForms", "Học C# và SQL Server, đề tài desktop hoặc web .NET", link("/source-code/asp-net/", "Code đồ án ASP.NET")],
          ["Node.js", "Quen JavaScript, muốn web app hiện đại, API rõ ràng", link("/source-code/nodejs/", "Code đồ án Node.js")],
        ],
      },
    },
    {
      id: "tranh-trung-de-tai",
      heading: "Làm sao tránh trùng đề tài với bạn cùng lớp?",
      paragraphs: [
        "Đề tài quản lý quá quen như quản lý sinh viên, quản lý thư viện hay web bán hàng đơn thuần dễ trùng và khó tạo điểm nhấn. Cách an toàn là chọn ngách nghiệp vụ cụ thể: quản lý bãi giữ xe thẻ tháng, kho lạnh thực phẩm theo hạn dùng FEFO, phòng lab xét nghiệm mẫu, studio chụp ảnh. Ngách càng cụ thể, luồng nghiệp vụ càng riêng, báo cáo càng dễ viết khác biệt và giảng viên càng ít gặp lại bài giống hệt.",
        `Sau khi nhận code, hãy đổi tên đề tài theo hướng của bạn, thay dữ liệu mẫu, thêm hoặc bớt một chức năng nhỏ và viết lại phần kết luận bằng trải nghiệm thật khi chạy chương trình. Bài ${link("/de-tai-do-an-cntt-de-lam/", "đề tài đồ án CNTT dễ làm")} gợi ý cách chọn ngách vừa sức mà vẫn có chiều sâu.`,
      ],
    },
    {
      id: "kiem-tra-truoc-khi-mua",
      heading: "Kiểm tra gì trước khi mua code đồ án?",
      paragraphs: [
        "Ba thứ quyết định bạn có bảo vệ được hay không: chương trình chạy thật trên máy của bạn, báo cáo khớp với chương trình, và bạn hiểu đủ luồng chính để demo và trả lời câu hỏi. Hãy xem ảnh giao diện và video giới thiệu, đọc yêu cầu môi trường, đối chiếu số trang báo cáo và số slide, rồi nhắn mã sản phẩm để xác nhận gói bàn giao trước khi thanh toán.",
      ],
      bullets: [
        "Ảnh giao diện và video cho thấy luồng nghiệp vụ thật, không chỉ màn hình đăng nhập.",
        "Yêu cầu môi trường khớp với máy bạn đang có, hoặc bạn cài thêm được trong thời gian cho phép.",
        "Báo cáo Word, slide và sơ đồ ghi rõ số lượng để đối chiếu khi nhận file.",
        "Có hướng dẫn cài đặt và hỗ trợ khi cài theo hướng dẫn mà chương trình chưa chạy.",
      ],
    },
  ],
  faqs: [
    {
      q: "Code đồ án trọn bộ giá bao nhiêu?",
      a: "Giá từng bộ được ghi trong bảng trên và ở trang chi tiết sản phẩm, tùy đề tài và công nghệ. Trước khi thanh toán, hãy nhắn mã sản phẩm để xác nhận giá, gói bàn giao và yêu cầu môi trường.",
    },
    {
      q: "Mua code đồ án có kèm báo cáo Word và slide không?",
      a: "Có. Mỗi sản phẩm kèm báo cáo Word, slide thuyết trình, sơ đồ thiết kế, ảnh giao diện và hướng dẫn cài đặt; số trang báo cáo và số slide cụ thể được ghi rõ ở từng trang sản phẩm.",
    },
    {
      q: "Code đồ án có chạy được trên máy của em không?",
      a: "Mỗi trang sản phẩm ghi yêu cầu môi trường như phiên bản Python, PHP, JDK, .NET hoặc Node.js. Hãy đối chiếu với máy của bạn trước khi mua; gói bàn giao có hướng dẫn cài đặt và hỗ trợ qua Zalo khi cài theo hướng dẫn mà chương trình chưa chạy.",
    },
    {
      q: "Mua code rồi có bị trùng đề tài với bạn cùng lớp không?",
      a: "Nguy cơ trùng cao nhất ở đề tài quá quen. Chọn ngách nghiệp vụ cụ thể, đổi tên đề tài, thay dữ liệu mẫu và điều chỉnh một phần chức năng sẽ giúp bài của bạn khác biệt rõ rệt khi trình bày.",
    },
  ],
  related: [
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/de-tai-do-an-cntt-de-lam/", "Đề tài đồ án CNTT dễ làm mà vẫn có chiều sâu"],
    ["/code-do-an-theo-cong-nghe/", "Code đồ án PHP, Java, Python, ASP.NET, Node.js nên chọn loại nào?"],
    ["/huong-dan-mua-source-code-do-an/", "Hướng dẫn mua source code đồ án: kiểm tra trước khi trả tiền"],
    ["/code-do-an-quan-ly-ban-hang/", "Code đồ án quản lý bán hàng, POS và thương mại điện tử"],
    ["/code-do-an-quan-ly-thu-vien-truong-hoc/", "Code đồ án quản lý thư viện trường học"],
    ["/code-do-an-quan-ly-phong-kham/", "Code đồ án quản lý phòng khám và nhà thuốc"],
    ["/code-do-an-quan-ly-khach-san-dat-phong/", "Code đồ án quản lý khách sạn và đặt phòng"],
  ],
};

export const DO_AN_CNTT: SeoArticle = {
  slug: "do-an-cntt",
  breadcrumb: "Đồ án CNTT",
  title: "Đồ án CNTT: chọn đề tài, viết báo cáo và chuẩn bị bảo vệ",
  h1: "Đồ án CNTT gồm những gì và làm thế nào để bảo vệ tốt?",
  description:
    "Đồ án CNTT là gì, gồm mã nguồn, cơ sở dữ liệu, báo cáo, sơ đồ và slide; cách chọn đề tài vừa sức, cấu trúc báo cáo đồ án CNTT, chuẩn bị demo và trả lời câu hỏi phản biện.",
  intro:
    "Đồ án CNTT là bài tập tổng hợp yêu cầu bạn xây dựng một phần mềm chạy được, kèm báo cáo, sơ đồ thiết kế và phần trình bày bảo vệ. Trang này giải thích đồ án CNTT gồm những thành phần nào, cách chọn đề tài vừa sức, báo cáo cần viết ra sao và cách chuẩn bị để buổi bảo vệ diễn ra suôn sẻ, kèm các đề tài quản lý thực tế bạn có thể tham khảo.",
  sections: [
    {
      id: "do-an-cntt-la-gi",
      heading: "Đồ án CNTT là gì?",
      paragraphs: [
        "Đồ án CNTT (đồ án Công nghệ thông tin) yêu cầu sinh viên vận dụng kiến thức đã học để giải quyết một bài toán thực tế bằng phần mềm: phân tích yêu cầu, thiết kế cơ sở dữ liệu và giao diện, lập trình, kiểm thử, viết báo cáo và trình bày trước giảng viên hoặc hội đồng. Điểm số đến từ cả sản phẩm chạy được lẫn cách bạn giải thích quyết định thiết kế của mình.",
        "Tùy chương trình đào tạo, bạn sẽ gặp đồ án môn học gắn với một học phần như lập trình web hay cơ sở dữ liệu, đồ án chuyên ngành tích hợp nhiều học phần, và đồ án tốt nghiệp có quy mô lớn nhất. Dù ở cấp nào, bộ hồ sơ vẫn xoay quanh mã nguồn, dữ liệu, báo cáo, sơ đồ và slide.",
      ],
    },
    {
      id: "do-an-cntt-gom-nhung-gi",
      heading: "Một đồ án CNTT hoàn chỉnh gồm những thành phần nào?",
      image: {
        src: "/img/w004-v2/preview-word-muc-luc.webp",
        alt: "Trang mục lục báo cáo Word của đồ án quản lý phòng khám thú y",
        caption: "Mục lục báo cáo đồ án quản lý phòng khám thú y, từ tổng quan đến kiểm thử.",
        width: 935,
        height: 1210,
      },
      paragraphs: [
        `Một đồ án hoàn chỉnh không chỉ là đoạn code. Nó là bộ sản phẩm gồm chương trình, dữ liệu mẫu để demo, báo cáo mô tả bài toán và thiết kế, sơ đồ phân tích, slide trình bày và hướng dẫn cài đặt. Bài ${link("/bao-cao-do-an-cntt-gom-nhung-gi/", "báo cáo đồ án CNTT gồm những phần nào")} đi sâu vào cấu trúc từng chương của báo cáo.`,
      ],
      table: {
        head: ["Thành phần", "Vai trò khi chấm và bảo vệ"],
        rows: [
          ["Mã nguồn", "Chứng minh chương trình chạy được đúng chức năng đề ra"],
          ["Cơ sở dữ liệu và dữ liệu mẫu", "Cho thấy thiết kế bảng, quan hệ và dữ liệu đủ thật để demo"],
          ["Báo cáo Word", "Mô tả bài toán, phân tích, thiết kế, cài đặt và kiểm thử"],
          ["Sơ đồ Use Case, ERD, Activity, Sequence", "Giúp hội đồng nắm luồng nghiệp vụ và kiến trúc trong vài phút"],
          ["Slide thuyết trình", "Dẫn dắt buổi bảo vệ: bài toán, giải pháp, demo, kết luận"],
          ["Hướng dẫn cài đặt", "Giúp người chấm chạy lại chương trình đúng môi trường"],
        ],
      },
    },
    {
      id: "chon-de-tai",
      heading: "Chọn đề tài đồ án CNTT thế nào cho vừa sức?",
      paragraphs: [
        `Đề tài tốt nằm ở điểm cân bằng: đủ thách thức để thể hiện năng lực, đủ khả thi để hoàn thành đúng hạn. Ưu tiên bài toán bạn hiểu rõ nghiệp vụ, công nghệ đã học trên lớp và phạm vi chức năng chốt được trong vài tuần. Tránh đề tài quá quen như quản lý sinh viên đơn thuần; thay vào đó chọn ngách cụ thể như bãi giữ xe thẻ tháng, kho lạnh thực phẩm, phòng khám thú y hay trường mầm non. Xem thêm ${link("/de-tai-do-an-cntt-de-lam/", "gợi ý đề tài đồ án CNTT dễ làm")} và ${link("/chon-de-tai-do-an-lap-trinh/", "cách chọn đề tài đồ án lập trình")} theo thời gian và máy tính của bạn.`,
      ],
      bullets: [
        "Hiểu rõ luồng nghiệp vụ: ai dùng, nhập gì, xử lý ra sao, báo cáo gì.",
        "Công nghệ nằm trong tầm kiểm soát: phần lớn đã học, phần mới học kịp.",
        "Phạm vi vừa đủ: vài chức năng cốt lõi chạy ổn hơn nhiều chức năng dở dang.",
        "Có dữ liệu mẫu tạo được và kịch bản demo rõ ràng trong 5 đến 10 phút.",
      ],
    },
    {
      id: "de-tai-tham-khao",
      heading: "Đề tài đồ án CNTT tham khảo đang có sẵn code và báo cáo",
      paragraphs: [
        `Nếu bạn cần điểm khởi đầu nhanh, bảng dưới đây là các đề tài quản lý thực tế đang mở bán kèm báo cáo Word, slide và hướng dẫn cài đặt. Bạn có thể xem chi tiết từng đề tài, hoặc quay lại trang ${link("/code-do-an/", "code đồ án")} để so sánh toàn bộ danh sách theo công nghệ và giá.`,
      ],
      productTable: true,
    },
    {
      id: "bao-ve",
      heading: "Chuẩn bị bảo vệ đồ án CNTT ra sao?",
      image: {
        src: "/img/w004-v2/preview-slide-demo.webp",
        alt: "Slide demo chương trình quản lý phòng khám thú y dùng khi bảo vệ đồ án",
        caption: "Slide demo chương trình trong bộ slide bảo vệ đồ án phòng khám thú y.",
        width: 1467,
        height: 825,
      },
      paragraphs: [
        `Buổi bảo vệ thường xoay quanh ba việc: trình bày bài toán và giải pháp, demo chương trình theo kịch bản đã luyện, và trả lời câu hỏi về thiết kế, cơ sở dữ liệu, kiểm thử. Hãy chạy thử toàn bộ luồng demo trên đúng máy sẽ trình bày, chuẩn bị dữ liệu mẫu và phương án khi mạng hoặc máy chiếu trục trặc. Bài ${link("/chuan-bi-bao-ve-do-an-lap-trinh/", "chuẩn bị bảo vệ đồ án lập trình")} và ${link("/cau-hoi-phan-bien-do-an-cntt/", "câu hỏi phản biện đồ án CNTT thường gặp")} giúp bạn luyện trước các tình huống này.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Đồ án CNTT khác bài tập lớn ở điểm nào?",
      a: "Đồ án CNTT yêu cầu sản phẩm phần mềm hoàn chỉnh kèm báo cáo, sơ đồ và bảo vệ, trong khi bài tập lớn thường chỉ nộp code hoặc báo cáo ngắn cho một học phần. Quy mô và cách chấm tùy quy định của từng trường.",
    },
    {
      q: "Đề tài đồ án CNTT nào dễ làm mà vẫn đủ chiều sâu?",
      a: "Đề tài quản lý theo ngách cụ thể như bãi giữ xe, kho hàng, phòng khám, trường mầm non thường vừa sức: nghiệp vụ rõ, dữ liệu mẫu dễ tạo, đủ chức năng phân quyền, tìm kiếm, thống kê để trình bày.",
    },
    {
      q: "Báo cáo đồ án CNTT cần dài bao nhiêu trang?",
      a: "Không có con số chung; quan trọng là đủ các phần tổng quan, phân tích, thiết kế, cài đặt, kiểm thử và kết luận, đồng thời khớp với chương trình. Hãy theo mẫu và quy định độ dài của trường bạn.",
    },
    {
      q: "Không kịp làm đồ án từ đầu thì có lựa chọn nào?",
      a: "Bạn có thể tham khảo các bộ code đồ án trọn bộ kèm báo cáo và slide để làm điểm khởi đầu, sau đó tự điều chỉnh đề tài, dữ liệu và nội dung trình bày cho khớp yêu cầu của trường và hiểu rõ chương trình trước khi bảo vệ.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/de-tai-do-an-cntt-de-lam/", "Đề tài đồ án CNTT dễ làm mà vẫn có chiều sâu"],
    ["/bao-cao-do-an-cntt-gom-nhung-gi/", "Báo cáo đồ án CNTT gồm những phần nào?"],
    ["/cau-hoi-phan-bien-do-an-cntt/", "Câu hỏi phản biện đồ án CNTT thường gặp"],
    ["/do-an-cntt-web-hay-desktop/", "Đồ án CNTT nên làm web, desktop hay mobile?"],
    ["/tuy-bien-code-do-an-khong-trung-de-tai/", "Tùy biến code đồ án thế nào để không trùng đề tài?"],
  ],
};
