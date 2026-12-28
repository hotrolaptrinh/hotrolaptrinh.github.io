import type { SeoArticle } from "./seoCluster";

const link = (href: string, label: string) =>
  `<a href="${href}" class="font-bold text-indigo-700 hover:underline">${label}</a>`;

const DATE = { datePublished: "2026-12-28", dateModified: "2026-12-28" };

export const CODE_QUAN_LY_BAN_HANG: SeoArticle = {
  ...DATE,
  slug: "code-do-an-quan-ly-ban-hang",
  breadcrumb: "Code đồ án quản lý bán hàng",
  title: "Code đồ án quản lý bán hàng, POS và web thương mại điện tử",
  h1: "Code đồ án quản lý bán hàng gồm những chức năng nào?",
  description:
    "Tổng hợp code đồ án quản lý bán hàng, POS tại quầy và web thương mại điện tử kèm báo cáo Word, slide: sản phẩm, giỏ hàng, đơn hàng, tồn kho, mã giảm giá và báo cáo doanh thu.",
  intro:
    "Quản lý bán hàng là nhóm đề tài đồ án CNTT được chọn nhiều nhất vì nghiệp vụ quen thuộc, nhưng cũng dễ trùng nếu chỉ dừng ở thêm, sửa, xóa sản phẩm. Một bộ code đồ án quản lý bán hàng đủ chiều sâu cần có luồng mua hàng trọn vẹn: xem sản phẩm, giỏ hàng, đặt hàng, quản trị đơn, trừ tồn kho, mã giảm giá và báo cáo doanh thu. Bài này phân biệt ba hướng bán hàng thường gặp, bảng sản phẩm thật theo từng hướng và cách chọn ngách để bài của bạn không giống hệt bạn cùng lớp.",
  sections: [
    {
      id: "ba-huong-ban-hang",
      heading: "Đồ án quản lý bán hàng có mấy hướng thường gặp?",
      image: {
        src: "/img/w038-v2/01-trang-chu.webp",
        alt: "Trang chủ web thương mại điện tử bán giày Laravel với danh mục và sản phẩm nổi bật",
        caption: "Trang chủ web bán giày Laravel (W038): danh mục, sản phẩm và lối vào giỏ hàng.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Hướng thứ nhất là web thương mại điện tử cho khách mua online: danh mục, chi tiết sản phẩm, giỏ hàng, đặt hàng, theo dõi đơn và trang quản trị. Hướng thứ hai là POS bán tại quầy cho tạp hóa, quán cà phê, nhà thuốc: quét mã vạch hoặc chọn món theo bàn, tính tiền nhanh, in hóa đơn, quản lý ca thu ngân. Hướng thứ ba là quản lý bán hàng nội bộ: nhập kho, xuất kho, công nợ khách hàng và báo cáo, không có mặt tiền cho khách lẻ.",
        `Ba hướng dùng chung lõi sản phẩm, đơn hàng và tồn kho, nhưng kịch bản demo và câu hỏi phản biện khác hẳn nhau. Web thương mại điện tử bị hỏi về giỏ hàng, thanh toán và phân quyền khách hàng; POS bị hỏi về tốc độ thao tác, trừ tồn khi bán và xử lý khách nợ; quản lý nội bộ bị hỏi về xuất nhập tồn và công nợ. Hãy chọn hướng khớp với môn học của bạn, rồi xem tổng quan tại ${link("/code-do-an/", "danh sách code đồ án trọn bộ")} trước khi chốt đề tài.`,
      ],
      table: {
        head: ["Hướng đề tài", "Luồng demo chính", "Điểm nhấn tránh trùng"],
        rows: [
          ["Web thương mại điện tử", "Xem hàng, giỏ hàng, đặt hàng, quản trị đơn", "Biến thể size, IMEI, loại da, serial bảo hành theo ngành hàng"],
          ["POS tại quầy", "Chọn món hoặc quét mã, tính tiền, hóa đơn, ca thu ngân", "Sơ đồ bàn, khách nợ, lô hạn dùng FEFO, phí dịch vụ"],
          ["Quản lý bán hàng nội bộ", "Nhập kho, xuất kho, công nợ, báo cáo", "Chặn xuất vượt tồn, báo giá theo công trình, nợ vỏ bình"],
        ],
      },
    },
    {
      id: "chuc-nang-can-co",
      heading: "Code quản lý bán hàng cần những chức năng nào để đủ điểm?",
      paragraphs: [
        "Ngoài CRUD sản phẩm và danh mục, hội đồng thường tìm các quy tắc nghiệp vụ có kiểm chứng được: đặt hàng thì tồn kho giảm đúng số lượng, hết hàng thì không đặt thêm được, mã giảm giá áp đúng điều kiện, hủy đơn thì hoàn tồn, và báo cáo doanh thu khớp với các đơn đã hoàn thành. Phân quyền cũng quan trọng: khách chỉ xem đơn của mình, nhân viên xử lý đơn, quản trị xem toàn bộ doanh thu.",
        "Dữ liệu mẫu quyết định cảm giác thật khi demo. Ngành hàng càng cụ thể, dữ liệu càng thuyết phục: giày có ma trận size và màu, điện thoại có IMEI và trả góp, mỹ phẩm có loại da và hạn sử dụng, quán cà phê có sơ đồ bàn và ca thu ngân. Đây cũng là cách đổi tên đề tài từ quản lý bán hàng chung chung thành một ngách riêng, như bài " +
          link("/tuy-bien-code-do-an-khong-trung-de-tai/", "tùy biến code đồ án để không trùng đề tài") +
          " phân tích kỹ hơn.",
      ],
      bullets: [
        "<strong>Sản phẩm và biến thể:</strong> giá, tồn kho, size, màu, lô hoặc serial tùy ngành hàng.",
        "<strong>Giỏ hàng và đơn hàng:</strong> đặt hàng, trạng thái đơn, hủy đơn hoàn tồn, theo dõi đơn.",
        "<strong>Khuyến mãi:</strong> mã giảm giá có điều kiện và hạn dùng, tính đúng tổng tiền.",
        "<strong>Quản trị:</strong> xử lý đơn, quản lý danh mục, phân quyền nhân viên và quản trị.",
        "<strong>Báo cáo:</strong> doanh thu theo ngày, sản phẩm bán chạy, tồn kho sắp hết.",
      ],
    },
    {
      id: "bang-san-pham",
      heading: "Code đồ án quản lý bán hàng đang bán kèm báo cáo và slide",
      image: {
        src: "/img/w002-v2/preview-so-do-erd.webp",
        alt: "Sơ đồ ERD cơ sở dữ liệu shop phụ kiện quà tặng gồm sản phẩm, giỏ hàng, đơn hàng và khách hàng",
        caption: "Sơ đồ ERD của shop phụ kiện quà tặng (W002), tài liệu thiết kế kèm theo code.",
        width: 1800,
        height: 1150,
      },
      paragraphs: [
        "Bảng dưới đây là các bộ code bán hàng, POS và thương mại điện tử đang mở bán, giá và tài liệu lấy trực tiếp từ trang sản phẩm. Bấm vào từng đề tài để xem ảnh giao diện, video giới thiệu và gói bàn giao gồm báo cáo Word, slide, sơ đồ và hướng dẫn cài đặt.",
      ],
      productTable: true,
    },
    {
      id: "chon-cong-nghe",
      heading: "Chọn công nghệ nào cho đồ án bán hàng?",
      paragraphs: [
        `PHP và Laravel hợp với môn lập trình web, cài bằng XAMPP hoặc PHP tích hợp, nhiều đề tài bán hàng sẵn. Java Spring Boot hợp khi bạn học Java và muốn trình bày kiến trúc phân lớp. C# WinForms hợp với POS desktop chạy tại quầy không cần mạng, như phần mềm tạp hóa offline. Bài ${link("/code-do-an-theo-cong-nghe/", "code đồ án theo công nghệ")} so sánh chi tiết yêu cầu máy và độ khó cài đặt của từng stack, còn trang ${link("/source-code/php/", "source code đồ án PHP")} liệt kê riêng các sản phẩm PHP và Laravel.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Code đồ án quản lý bán hàng giá bao nhiêu?",
      a: "Giá từng bộ ghi trong bảng trên và ở trang chi tiết sản phẩm, kèm báo cáo Word, slide, sơ đồ và hướng dẫn cài đặt. Hãy nhắn mã sản phẩm để xác nhận gói bàn giao và yêu cầu môi trường trước khi thanh toán.",
    },
    {
      q: "Đề tài quản lý bán hàng có dễ bị trùng không?",
      a: "Có, nếu chỉ làm web bán hàng chung chung. Chọn ngành hàng cụ thể như giày theo size, điện thoại theo IMEI, mỹ phẩm theo loại da hoặc POS quán cà phê theo bàn sẽ giúp đề tài, dữ liệu mẫu và báo cáo khác biệt rõ rệt.",
    },
    {
      q: "POS tại quầy và web thương mại điện tử khác nhau thế nào?",
      a: "POS phục vụ nhân viên bán trực tiếp tại cửa hàng, ưu tiên thao tác nhanh, hóa đơn và ca thu ngân, thường chạy desktop hoặc web nội bộ. Web thương mại điện tử phục vụ khách mua online với giỏ hàng, đặt hàng và theo dõi đơn.",
    },
    {
      q: "Mua code bán hàng có kèm báo cáo và slide không?",
      a: "Có. Mỗi sản phẩm kèm báo cáo Word, slide thuyết trình, sơ đồ thiết kế, ảnh giao diện và hướng dẫn cài đặt; số trang và số slide cụ thể ghi rõ ở từng trang sản phẩm.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/code-do-an-theo-cong-nghe/", "Code đồ án PHP, Java, Python, ASP.NET, Node.js nên chọn loại nào?"],
    ["/tuy-bien-code-do-an-khong-trung-de-tai/", "Tùy biến code đồ án thế nào để không trùng đề tài?"],
    ["/huong-dan-mua-source-code-do-an/", "Hướng dẫn mua source code đồ án: kiểm tra trước khi trả tiền"],
  ],
};

export const CODE_QUAN_LY_THU_VIEN: SeoArticle = {
  ...DATE,
  slug: "code-do-an-quan-ly-thu-vien-truong-hoc",
  breadcrumb: "Code đồ án quản lý thư viện",
  title: "Code đồ án quản lý thư viện trường học, mượn trả sách và bạn đọc",
  h1: "Code đồ án quản lý thư viện trường học gồm những chức năng nào?",
  description:
    "Code đồ án quản lý thư viện trường học ASP.NET kèm báo cáo Word và slide: mục lục sách, bản sao mã vạch, mượn trả, đặt trước, phí quá hạn, bạn đọc và báo cáo thư viện.",
  intro:
    "Quản lý thư viện là đề tài đồ án CNTT kinh điển, nhưng điểm số nằm ở các quy tắc mượn trả chứ không phải màn hình danh sách sách. Một chương trình thư viện trường học hoàn chỉnh phải phân biệt đầu sách với từng bản sao theo mã vạch, chặn mượn vượt giới hạn, tính phí quá hạn, xếp hàng đặt trước và phân quyền thủ thư, giáo viên, học sinh. Bài này mô tả các chức năng đó, kèm các đề tài trường học liên quan đang có sẵn code và báo cáo.",
  sections: [
    {
      id: "dau-sach-ban-sao",
      heading: "Vì sao phải tách đầu sách và bản sao?",
      image: {
        src: "/img/w046-v2/01-tong-quan-thu-thu.webp",
        alt: "Tổng quan thủ thư của chương trình quản lý thư viện trường học ASP.NET với số đầu sách, bản sao và bạn đọc",
        caption: "Tổng quan thủ thư (W046): đầu sách, bản sao theo mã vạch và bạn đọc.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Một đầu sách có thể có nhiều bản sao vật lý, mỗi bản một mã vạch và một trạng thái riêng: đang trên kệ, đang được mượn, đang giữ cho người đặt trước, hỏng hoặc mất. Nếu gộp chung thành một dòng sách với số lượng tồn, chương trình không trả lời được câu hỏi bản nào đang ở đâu, ai đang giữ, khi nào phải trả. Đây là điểm hội đồng hay hỏi nhất với đề tài thư viện, và cũng là chỗ thể hiện thiết kế cơ sở dữ liệu của bạn.",
        "Bạn đọc cũng cần phân loại rõ: học sinh theo lớp, giáo viên theo tổ chuyên môn, mỗi nhóm một giới hạn số cuốn và số ngày mượn khác nhau. Khi cho mượn tại quầy, chương trình phải kiểm tra đồng thời bản sao có sẵn không, bạn đọc có vượt giới hạn không, có sách quá hạn hoặc phí chưa nộp không, rồi mới ghi phiếu mượn.",
      ],
      bullets: [
        "<strong>Mục lục sách:</strong> tìm gõ không dấu, lọc thể loại, tác giả, kệ sách.",
        "<strong>Bản sao mã vạch:</strong> từng cuốn có trạng thái và vị trí kệ riêng.",
        "<strong>Mượn trả tại quầy:</strong> chặn mượn trùng, vượt giới hạn và bạn đọc đang quá hạn.",
        "<strong>Đặt trước:</strong> xếp hàng chờ, giữ sách trong thời gian quy định, gia hạn có điều kiện.",
        "<strong>Phí quá hạn và bồi thường:</strong> tính theo ngày trễ, mất sách và hỏng sách theo quy chế.",
        "<strong>Báo cáo:</strong> sách mượn nhiều, danh sách quá hạn, tồn kho theo kệ, lượt mượn theo lớp.",
      ],
    },
    {
      id: "quy-tac-muon-tra",
      heading: "Các quy tắc mượn trả cần trình bày khi bảo vệ",
      paragraphs: [
        "Hãy chuẩn bị giải thích bốn tình huống biên: học sinh mượn tối đa bao nhiêu cuốn trong bao nhiêu ngày, giáo viên khác học sinh thế nào, sách quá hạn tính phí ra sao, và khi có người đặt trước thì người đang mượn có được gia hạn không. Các ngưỡng này nên nằm trong bảng cấu hình để chỉnh theo quy chế thư viện, thay vì ghi cứng trong code. Nếu bạn chưa chắc cách trình bày, bài " +
          link("/cau-hoi-phan-bien-do-an-cntt/", "câu hỏi phản biện đồ án CNTT") +
          " tổng hợp nhóm câu hỏi về cơ sở dữ liệu và quy tắc nghiệp vụ thường gặp.",
        "Báo cáo của đề tài thư viện cần sơ đồ ERD thể hiện quan hệ đầu sách, bản sao, bạn đọc, phiếu mượn, đặt trước và phí phạt. Ảnh giao diện trong báo cáo nên chụp từ chương trình thật ở các màn hình mục lục, mượn trả tại quầy và báo cáo quá hạn, đúng thứ tự kịch bản demo.",
      ],
    },
    {
      id: "bang-san-pham",
      heading: "Code đồ án thư viện và trường học đang bán kèm báo cáo, slide",
      image: {
        src: "/img/w046-v2/preview-word.webp",
        alt: "Trang báo cáo Word của đồ án quản lý thư viện trường học ASP.NET",
        caption: "Báo cáo Word kèm theo đồ án quản lý thư viện trường học (W046).",
        width: 935,
        height: 1210,
      },
      paragraphs: [
        "Bảng dưới đây gồm đề tài thư viện trường học và các đề tài cùng nhóm giáo dục như trường mầm non, trung tâm ngoại ngữ, thi trắc nghiệm, học tiếng Trung HSK và đưa đón học sinh. Giá và tài liệu kèm theo lấy trực tiếp từ trang sản phẩm.",
      ],
      productTable: true,
    },
    {
      id: "chon-de-tai-truong-hoc",
      heading: "Chọn đề tài trường học nào cho vừa sức?",
      paragraphs: [
        `Thư viện hợp với bạn muốn thể hiện thiết kế dữ liệu và quy tắc mượn trả. Trường mầm non hợp với điểm danh, học phí và thông báo phụ huynh. Thi trắc nghiệm hợp với chấm điểm tự động và ngân hàng câu hỏi. Trung tâm ngoại ngữ hợp với khóa học, lớp học và học viên. Xem thêm ${link("/de-tai-do-an-cntt-de-lam/", "đề tài đồ án CNTT dễ làm")} để so sánh độ khó, và ${link("/do-an-cntt/", "trang đồ án CNTT")} để nắm cấu trúc hồ sơ cần nộp.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Code quản lý thư viện chạy có cần cài SQL Server không?",
      a: "Tùy từng bộ. Bộ thư viện trường học ASP.NET trong bảng chạy ngay bằng SQLite và kèm lược đồ SQL Server để triển khai khi nhà trường cần; yêu cầu môi trường cụ thể ghi rõ ở trang sản phẩm.",
    },
    {
      q: "Học sinh và giáo viên mượn sách khác nhau thế nào?",
      a: "Chương trình thư viện trong bảng giới hạn học sinh và giáo viên ở số cuốn và số ngày mượn khác nhau, các ngưỡng chỉnh được trong cấu hình theo quy chế thư viện. Chi tiết ghi ở trang sản phẩm W046.",
    },
    {
      q: "Đề tài thư viện có quá quen và dễ trùng không?",
      a: "Tên đề tài quen, nhưng cách tách đầu sách và bản sao mã vạch, quy tắc đặt trước, phí quá hạn và báo cáo theo lớp tạo khác biệt rõ. Đổi dữ liệu sách, tên trường và quy chế mượn cũng giúp bài của bạn riêng hơn.",
    },
    {
      q: "Mua code thư viện có kèm báo cáo Word và slide không?",
      a: "Có. Mỗi sản phẩm trong bảng kèm báo cáo Word, slide, sơ đồ thiết kế, ảnh giao diện và hướng dẫn cài đặt; số trang và số slide ghi rõ ở từng trang sản phẩm.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/de-tai-do-an-cntt-de-lam/", "Đề tài đồ án CNTT dễ làm mà vẫn có chiều sâu"],
    ["/bao-cao-do-an-cntt-gom-nhung-gi/", "Báo cáo đồ án CNTT gồm những phần nào?"],
    ["/source-code/asp-net/", "Source code đồ án ASP.NET đang bán"],
  ],
};

export const CODE_QUAN_LY_PHONG_KHAM: SeoArticle = {
  ...DATE,
  slug: "code-do-an-quan-ly-phong-kham",
  breadcrumb: "Code đồ án quản lý phòng khám",
  title: "Code đồ án quản lý phòng khám, lịch hẹn, bệnh nhân và nhà thuốc",
  h1: "Code đồ án quản lý phòng khám gồm những chức năng nào?",
  description:
    "Tổng hợp code đồ án quản lý phòng khám nha khoa, phòng khám thú y, trung tâm tiêm chủng, nhà thuốc GPP và phòng lab kèm báo cáo Word, slide, sơ đồ và hướng dẫn cài đặt.",
  intro:
    "Đề tài y tế được hội đồng đánh giá cao khi chương trình xử lý đúng các ràng buộc thật: lịch hẹn không trùng ghế hoặc trùng bác sĩ, hồ sơ bệnh nhân theo từng đợt điều trị, thuốc theo lô và hạn dùng, nhắc lịch tái khám. Bài này phân biệt các hướng phòng khám, nhà thuốc, tiêm chủng và xét nghiệm, kèm bảng code đồ án y tế đang bán với báo cáo và slide để bạn chọn đúng ngách.",
  sections: [
    {
      id: "cac-huong-y-te",
      heading: "Đồ án phòng khám có những hướng nào?",
      image: {
        src: "/img/w034-v2/04-so-do-rang.webp",
        alt: "Sơ đồ răng FDI trong chương trình quản lý phòng khám nha khoa Laravel",
        caption: "Sơ đồ răng FDI của phòng khám nha khoa (W034), điểm nhấn nghiệp vụ riêng của ngách.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Phòng khám nha khoa xoay quanh ghế khám, sơ đồ răng, kế hoạch điều trị nhiều đợt và thu tiền theo đợt. Phòng khám thú y xoay quanh thú cưng, chủ nuôi, lịch tiêm phòng và nhắc hẹn. Trung tâm tiêm chủng xoay quanh vắc xin theo lô hạn dùng, lịch tiêm và hồ sơ người tiêm. Nhà thuốc xoay quanh POS bán lẻ, lô thuốc, hạn dùng và cảnh báo theo chuẩn GPP. Phòng lab xoay quanh mẫu xét nghiệm đi qua nhiều trạng thái và kiểm soát chất lượng.",
        "Mỗi hướng có một ràng buộc chống trùng riêng: trùng ghế nha khoa, trùng lịch bác sĩ, trùng khung giờ tiêm, xuất thuốc quá hạn. Trình bày được ràng buộc đó bằng dữ liệu và kiểm chứng rõ ràng là cách ghi điểm, thay vì chỉ liệt kê màn hình quản lý bệnh nhân. Hình ảnh trong báo cáo và slide của đề tài y tế nên nhẹ nhàng: giao diện chương trình, phòng tiếp nhận, lịch hẹn; tránh hình ảnh điều trị gây khó chịu.",
      ],
      table: {
        head: ["Hướng đề tài", "Đối tượng quản lý chính", "Ràng buộc nghiệp vụ nổi bật"],
        rows: [
          ["Phòng khám nha khoa", "Bệnh nhân, ghế, sơ đồ răng, kế hoạch điều trị", "Chặn trùng ghế, thu tiền theo đợt điều trị"],
          ["Phòng khám thú y", "Thú cưng, chủ nuôi, lịch tiêm phòng", "Nhắc lịch tiêm, hồ sơ theo từng thú cưng"],
          ["Trung tâm tiêm chủng", "Người tiêm, vắc xin theo lô, lịch tiêm", "Tồn kho lô hạn dùng, lịch sử mũi tiêm"],
          ["Nhà thuốc GPP", "Thuốc theo lô, POS, hóa đơn bán lẻ", "Xuất theo hạn dùng FEFO, cảnh báo GPP"],
          ["Phòng lab xét nghiệm", "Mẫu, kết quả, kiểm soát QC", "Mẫu đi qua các trạng thái, không bỏ bước"],
        ],
      },
    },
    {
      id: "chuc-nang-can-co",
      heading: "Chương trình phòng khám cần chức năng gì để bảo vệ tốt?",
      paragraphs: [
        "Lõi chung gồm hồ sơ bệnh nhân, lịch hẹn, phân quyền bác sĩ, lễ tân và quản trị, tìm kiếm nhanh theo tên hoặc số điện thoại, và báo cáo doanh thu hoặc lượt khám. Phần tạo khác biệt là hồ sơ chuyên môn của từng ngách: sơ đồ răng và kế hoạch điều trị, lịch sử mũi tiêm, lô thuốc hạn dùng, trạng thái mẫu xét nghiệm. Dữ liệu mẫu cần đủ nhiều để demo lọc, tìm kiếm và báo cáo có ý nghĩa.",
        "Khi viết báo cáo, hãy mô tả đúng phạm vi chương trình: đây là phần mềm quản lý vận hành phòng khám, không thay thế chẩn đoán y khoa. Giới hạn phạm vi rõ ràng giúp bạn trả lời phản biện tự tin, như cách chuẩn bị trong bài " +
          link("/cau-hoi-phan-bien-do-an-cntt/", "câu hỏi phản biện đồ án CNTT") +
          ".",
      ],
      bullets: [
        "<strong>Hồ sơ bệnh nhân:</strong> thông tin liên hệ, lịch sử khám và điều trị theo đợt.",
        "<strong>Lịch hẹn:</strong> đặt lịch theo bác sĩ, ghế hoặc khung giờ, chặn trùng lịch.",
        "<strong>Thuốc và vật tư:</strong> lô, hạn dùng, cảnh báo sắp hết hoặc sắp hết hạn.",
        "<strong>Thu tiền:</strong> hóa đơn, thu theo đợt, báo cáo doanh thu.",
        "<strong>Nhắc hẹn:</strong> lịch tái khám, lịch tiêm, lịch grooming hoặc lịch hẹn kỹ thuật viên.",
      ],
    },
    {
      id: "bang-san-pham",
      heading: "Code đồ án phòng khám và y tế đang bán kèm báo cáo, slide",
      image: {
        src: "/img/w060/preview-08-erd.webp",
        alt: "Sơ đồ ERD cơ sở dữ liệu trung tâm tiêm chủng gồm người tiêm, vắc xin, lô và lịch tiêm",
        caption: "Sơ đồ ERD của trung tâm tiêm chủng (W060), tài liệu thiết kế kèm theo code.",
        width: 1800,
        height: 1150,
      },
      paragraphs: [
        "Bảng dưới đây là các bộ code phòng khám, nhà thuốc, tiêm chủng, phục hồi chức năng và phòng lab đang mở bán. Giá và tài liệu kèm theo lấy trực tiếp từ trang sản phẩm, bấm vào từng đề tài để xem ảnh giao diện và video giới thiệu.",
      ],
      productTable: true,
    },
    {
      id: "chon-ngach",
      heading: "Chọn ngách y tế nào cho vừa sức?",
      paragraphs: [
        `Nếu bạn quen Laravel, phòng khám nha khoa có nghiệp vụ sâu và giao diện đẹp để demo. Nếu học ASP.NET, trung tâm tiêm chủng thể hiện tốt quản lý lô và lịch. Nếu muốn đề tài nhẹ và thân thiện, phòng khám thú y dễ tạo dữ liệu và trình bày. Xem thêm ${link("/de-tai-do-an-cntt-de-lam/", "đề tài đồ án CNTT dễ làm")} và ${link("/code-do-an/", "toàn bộ code đồ án trọn bộ")} để so sánh với các ngách khác.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Code quản lý phòng khám có kèm báo cáo Word và slide không?",
      a: "Có. Mỗi sản phẩm trong bảng kèm báo cáo Word, slide thuyết trình, sơ đồ thiết kế, ảnh giao diện và hướng dẫn cài đặt; số trang và số slide cụ thể ghi rõ ở từng trang sản phẩm.",
    },
    {
      q: "Đề tài phòng khám nha khoa khác phòng khám đa khoa thế nào?",
      a: "Nha khoa quản lý theo ghế khám, sơ đồ răng FDI, kế hoạch điều trị nhiều đợt và thu tiền theo đợt. Đây là các chức năng chuyên biệt giúp đề tài khác hẳn quản lý bệnh nhân chung chung.",
    },
    {
      q: "Nhà thuốc GPP trong đồ án cần quản lý gì?",
      a: "Thuốc theo lô và hạn dùng, xuất hàng theo nguyên tắc hết hạn trước xuất trước, cảnh báo lô sắp hết hạn và hóa đơn bán lẻ tại quầy POS.",
    },
    {
      q: "Hình ảnh trong báo cáo đồ án y tế nên chọn thế nào?",
      a: "Ưu tiên ảnh giao diện chương trình, lịch hẹn, hồ sơ và báo cáo. Tránh hình ảnh điều trị, dụng cụ hoặc cận cảnh gây khó chịu; báo cáo tập trung vào phần mềm quản lý vận hành.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/cau-hoi-phan-bien-do-an-cntt/", "Câu hỏi phản biện đồ án CNTT thường gặp"],
    ["/code-do-an-quan-ly-ban-hang/", "Code đồ án quản lý bán hàng, POS và thương mại điện tử"],
    ["/source-code/php/", "Source code đồ án PHP và Laravel đang bán"],
  ],
};

export const CODE_QUAN_LY_KHACH_SAN: SeoArticle = {
  ...DATE,
  slug: "code-do-an-quan-ly-khach-san-dat-phong",
  breadcrumb: "Code đồ án quản lý khách sạn",
  title: "Code đồ án quản lý khách sạn, đặt phòng và chống trùng lịch",
  h1: "Code đồ án quản lý khách sạn và đặt phòng gồm những gì?",
  description:
    "Code đồ án quản lý khách sạn mini ASP.NET, căn hộ dịch vụ, homestay, đặt sân bóng, đặt vé sự kiện và vé xem phim kèm báo cáo Word, slide: sơ đồ phòng, đặt phòng chống trùng, hóa đơn và báo cáo công suất.",
  intro:
    "Quản lý khách sạn là đề tài đồ án CNTT mạnh vì bài toán chống trùng lịch đặt phòng rất rõ: cùng một phòng không thể bán cho hai khách trong cùng khoảng ngày. Chương trình hoàn chỉnh cần sơ đồ phòng theo trạng thái, đặt phòng, nhận và trả phòng, dịch vụ kèm theo, hóa đơn và báo cáo công suất. Bài này mô tả các chức năng đó và mở rộng sang các đề tài đặt chỗ cùng họ như căn hộ dịch vụ, homestay, sân bóng và vé sự kiện.",
  sections: [
    {
      id: "chong-trung-phong",
      heading: "Bài toán chống trùng đặt phòng hoạt động thế nào?",
      image: {
        src: "/img/w027/02-so-do-phong.webp",
        alt: "Sơ đồ phòng của chương trình quản lý khách sạn mini ASP.NET theo trạng thái trống, đang ở và đang dọn",
        caption: "Sơ đồ phòng khách sạn mini (W027) theo trạng thái từng phòng.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Hai lượt đặt phòng trùng nhau khi khoảng ngày ở giao nhau trên cùng một phòng: khách mới nhận phòng trước khi khách cũ trả phòng. Chương trình phải kiểm tra điều kiện giao khoảng này mỗi lần đặt hoặc đổi lịch, đồng thời tính đến giờ nhận và trả phòng quy định. Đây là quy tắc nghiệp vụ trung tâm của đề tài, và là câu hỏi phản biện gần như chắc chắn xuất hiện.",
        "Sơ đồ phòng giúp lễ tân nhìn một lần thấy phòng trống, phòng đang ở, phòng đang dọn và phòng sắp có khách. Từ sơ đồ, thao tác đặt phòng, nhận phòng, thêm dịch vụ, trả phòng và lập hóa đơn nên đi theo một luồng ngắn. Báo cáo công suất phòng và doanh thu theo ngày giúp phần thống kê có ý nghĩa thay vì chỉ đếm số lượt đặt.",
      ],
      bullets: [
        "<strong>Sơ đồ phòng:</strong> trạng thái trống, đang ở, đang dọn, bảo trì theo tầng và loại phòng.",
        "<strong>Đặt phòng:</strong> kiểm tra giao khoảng ngày, đặt cọc, hủy và đổi lịch.",
        "<strong>Nhận và trả phòng:</strong> khách lưu trú, dịch vụ kèm theo, phụ thu trả muộn.",
        "<strong>Hóa đơn:</strong> tiền phòng theo đêm, dịch vụ, giảm giá và thanh toán.",
        "<strong>Báo cáo:</strong> công suất phòng, doanh thu theo ngày và loại phòng bán chạy.",
      ],
    },
    {
      id: "ho-dat-cho",
      heading: "Các đề tài đặt chỗ cùng họ với khách sạn",
      paragraphs: [
        "Cùng một lõi chống trùng lịch xuất hiện ở nhiều ngách: căn hộ dịch vụ cho thuê ngắn ngày, homestay kèm combo trải nghiệm, sân bóng mini đặt theo khung giờ, vé sự kiện theo sơ đồ ghế và mã QR, vé xem phim theo suất chiếu và ghế. Chọn ngách khác khách sạn truyền thống giúp đề tài của bạn ít trùng hơn mà vẫn giữ được bài toán lịch đặt chỗ để trình bày.",
        "Điểm khác nhau nằm ở đơn vị đặt chỗ: phòng theo đêm, sân theo giờ, ghế theo suất, căn hộ theo ngày. Khi viết báo cáo, hãy nêu rõ đơn vị đặt chỗ, quy tắc trùng lịch và cách tính tiền của ngách bạn chọn; đó là phần phân tích nghiệp vụ hội đồng muốn nghe. Bài " +
          link("/de-tai-do-an-cntt-de-lam/", "đề tài đồ án CNTT dễ làm") +
          " gợi ý thêm cách chọn ngách vừa sức.",
      ],
      table: {
        head: ["Ngách đặt chỗ", "Đơn vị đặt", "Quy tắc chống trùng"],
        rows: [
          ["Khách sạn mini", "Phòng theo đêm", "Khoảng ngày ở không giao nhau trên cùng phòng"],
          ["Căn hộ dịch vụ, homestay", "Căn hoặc phòng theo ngày", "Ngày thuê không chồng lấn, kèm dịch vụ và combo"],
          ["Sân bóng mini", "Sân theo khung giờ", "Cùng sân, cùng giờ chỉ một lượt đặt, có thu cọc"],
          ["Vé sự kiện, vé xem phim", "Ghế theo suất diễn hoặc suất chiếu", "Ghế đã bán không bán lại, soát vé bằng mã QR"],
        ],
      },
    },
    {
      id: "bang-san-pham",
      heading: "Code đồ án khách sạn và đặt chỗ đang bán kèm báo cáo, slide",
      image: {
        src: "/img/w081/preview-08-erd.webp",
        alt: "Sơ đồ ERD cơ sở dữ liệu homestay combo gồm phòng, đặt phòng, combo trải nghiệm và thanh toán",
        caption: "Sơ đồ ERD của homestay combo trải nghiệm (W081), tài liệu thiết kế kèm theo code.",
        width: 1800,
        height: 1150,
      },
      paragraphs: [
        "Bảng dưới đây gồm khách sạn mini, căn hộ dịch vụ, homestay, sân bóng, vé sự kiện và vé xem phim đang mở bán. Giá và tài liệu kèm theo lấy trực tiếp từ trang sản phẩm.",
      ],
      productTable: true,
    },
    {
      id: "chon-cong-nghe",
      heading: "Chọn công nghệ nào cho đề tài đặt phòng?",
      paragraphs: [
        `ASP.NET Core hợp với khách sạn mini và sân bóng khi bạn học C#. PHP và Laravel hợp với vé xem phim, vé sự kiện và căn hộ dịch vụ. Node.js hợp với homestay combo khi bạn quen JavaScript. Xem so sánh tại ${link("/code-do-an-theo-cong-nghe/", "code đồ án theo công nghệ")} và danh sách đầy đủ tại ${link("/code-do-an/", "code đồ án trọn bộ")}.`,
      ],
    },
  ],
  faqs: [
    {
      q: "Code quản lý khách sạn có chống trùng đặt phòng không?",
      a: "Có. Chương trình khách sạn mini trong bảng kiểm tra khoảng ngày ở giao nhau trên cùng một phòng trước khi xác nhận đặt phòng, kèm sơ đồ phòng, hóa đơn và báo cáo công suất.",
    },
    {
      q: "Đề tài khách sạn có dễ trùng với bạn cùng lớp không?",
      a: "Khách sạn truyền thống khá quen. Bạn có thể chọn căn hộ dịch vụ, homestay combo, sân bóng theo khung giờ hoặc vé sự kiện sơ đồ ghế để giữ bài toán chống trùng lịch mà ngách vẫn riêng.",
    },
    {
      q: "Mua code khách sạn có kèm báo cáo Word và slide không?",
      a: "Có. Mỗi sản phẩm trong bảng kèm báo cáo Word, slide, sơ đồ thiết kế, ảnh giao diện và hướng dẫn cài đặt; số trang và số slide ghi rõ ở từng trang sản phẩm.",
    },
    {
      q: "Báo cáo công suất phòng tính thế nào?",
      a: "Công suất là tỉ lệ phòng có khách trên tổng số phòng trong khoảng ngày báo cáo, thường tách theo loại phòng và kèm doanh thu để đánh giá hiệu quả vận hành.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/de-tai-do-an-cntt-de-lam/", "Đề tài đồ án CNTT dễ làm mà vẫn có chiều sâu"],
    ["/code-do-an-theo-cong-nghe/", "Code đồ án PHP, Java, Python, ASP.NET, Node.js nên chọn loại nào?"],
    ["/source-code/asp-net/", "Source code đồ án ASP.NET đang bán"],
  ],
};

export const DO_AN_WEB_HAY_DESKTOP: SeoArticle = {
  ...DATE,
  slug: "do-an-cntt-web-hay-desktop",
  breadcrumb: "Đồ án CNTT web hay desktop",
  title: "Đồ án CNTT nên làm web, desktop WinForms hay mobile Flutter?",
  h1: "Đồ án CNTT nên làm web, desktop hay mobile?",
  description:
    "So sánh đồ án CNTT dạng web, desktop C# WinForms và mobile Flutter theo môn học, máy demo, độ khó cài đặt, kịch bản bảo vệ và đề tài phù hợp, kèm code mẫu đang bán.",
  intro:
    "Chọn dạng chương trình là quyết định đầu tiên của đồ án CNTT: web chạy trên trình duyệt, desktop WinForms chạy tại quầy trên Windows, hay mobile Flutter chạy trên điện thoại. Lựa chọn đúng phụ thuộc vào môn học, máy bạn dùng để demo và nghiệp vụ đề tài, không phải dạng nào đang thịnh hành. Bài này so sánh ba dạng theo các tiêu chí thực tế và gợi ý đề tài phù hợp cho từng dạng.",
  sections: [
    {
      id: "so-sanh-ba-dang",
      heading: "Web, desktop và mobile khác nhau ở điểm nào khi làm đồ án?",
      image: {
        src: "/img/d001/02.webp",
        alt: "Giao diện POS bán hàng tạp hóa offline C# WinForms với lưới hàng hóa và giỏ hóa đơn",
        caption: "POS tạp hóa desktop WinForms (D001): thao tác tại quầy, không phụ thuộc mạng.",
        width: 1360,
        height: 860,
      },
      paragraphs: [
        "Web phù hợp với đề tài nhiều người dùng, phân quyền và truy cập từ nhiều máy: thương mại điện tử, đặt phòng, quản lý trường học. Demo chỉ cần trình duyệt, nhưng bạn phải chuẩn bị môi trường chạy máy chủ và cơ sở dữ liệu. Desktop WinForms phù hợp với nghiệp vụ tại một quầy cố định: POS tạp hóa, kho hàng, chấm công, bán vé xe. Chương trình chạy offline ổn định, đổi lại chỉ demo tốt trên Windows và cần đúng phiên bản .NET, SQL Server hoặc LocalDB.",
        "Mobile phù hợp khi đề tài gắn với người dùng di chuyển: đặt lịch, nhắc uống thuốc, học từ vựng, đưa đón học sinh. Flutter cho một mã nguồn chạy Android và iOS, nhưng bạn cần chuẩn bị máy ảo hoặc điện thoại thật để demo, và báo cáo phải mô tả đúng phạm vi ứng dụng di động thay vì website thu nhỏ.",
      ],
      table: {
        head: ["Tiêu chí", "Web", "Desktop WinForms", "Mobile Flutter"],
        rows: [
          ["Môn học thường gặp", "Lập trình web, PHP, Java, ASP.NET, Node.js", "Lập trình Windows, C#, SQL Server", "Lập trình di động, Flutter, Dart"],
          ["Máy demo", "Trình duyệt, máy chủ chạy local", "Windows, Visual Studio hoặc .NET SDK", "Điện thoại thật hoặc máy ảo Android"],
          ["Nghiệp vụ hợp nhất", "Nhiều vai trò, khách hàng tự phục vụ", "Tại quầy, offline, in hóa đơn, quét mã", "Nhắc hẹn, học tập, theo dõi cá nhân"],
          ["Rủi ro khi bảo vệ", "Môi trường máy chủ và database chưa sẵn sàng", "Lệch phiên bản .NET, lỗi kết nối SQL Server", "Máy ảo chậm, khác phiên bản hệ điều hành"],
        ],
      },
    },
    {
      id: "khi-nao-chon-web",
      heading: "Khi nào nên chọn đồ án web?",
      paragraphs: [
        "Chọn web khi đề tài có khách hàng hoặc nhiều vai trò cùng dùng: khách mua hàng, lễ tân đặt phòng, thủ thư và bạn đọc, giáo viên và học sinh. Web cũng dễ cho hội đồng xem trên máy chiếu và dễ chụp ảnh giao diện cho báo cáo. Nếu trường dạy PHP, Java Spring Boot, ASP.NET Core hoặc Node.js, web là lựa chọn khớp chương trình nhất. Xem các hướng bán hàng, thư viện, phòng khám và khách sạn tại " +
          link("/code-do-an-quan-ly-ban-hang/", "code đồ án quản lý bán hàng") +
          ", " +
          link("/code-do-an-quan-ly-thu-vien-truong-hoc/", "quản lý thư viện trường học") +
          " và " +
          link("/code-do-an-quan-ly-khach-san-dat-phong/", "quản lý khách sạn đặt phòng") +
          ".",
      ],
    },
    {
      id: "khi-nao-chon-desktop-mobile",
      heading: "Khi nào nên chọn desktop WinForms hoặc mobile?",
      image: {
        src: "/img/m005/preview-slide.webp",
        alt: "Slide thuyết trình của ứng dụng nhắc uống thuốc và lịch tái khám Flutter",
        caption: "Slide bảo vệ ứng dụng nhắc uống thuốc Flutter (M005).",
        width: 1467,
        height: 825,
      },
      paragraphs: [
        `Chọn desktop khi nghiệp vụ diễn ra tại một điểm cố định và không cần mạng: POS tạp hóa quét mã vạch, kho hàng xuất nhập tồn, chấm công tính lương, bán vé xe theo sơ đồ ghế. Bài ${link("/cach-chay-source-code-do-an-winforms/", "cách chạy source code đồ án WinForms")} hướng dẫn chuẩn bị môi trường và sửa lỗi cài đặt thường gặp. Chọn mobile khi giá trị chính nằm ở nhắc hẹn, thông báo và dùng mọi lúc: nhắc uống thuốc, quiz tiếng Anh, đưa đón học sinh. Dù chọn dạng nào, báo cáo, slide và lời trình bày phải khớp đúng dạng chương trình bạn demo.`,
      ],
    },
    {
      id: "bang-san-pham",
      heading: "Code mẫu web, desktop và mobile đang bán kèm báo cáo, slide",
      paragraphs: [
        "Bảng dưới đây đặt cạnh nhau các bộ code desktop WinForms, mobile Flutter và một web thương mại điện tử để bạn so sánh đề tài, công nghệ và tài liệu kèm theo. Giá lấy trực tiếp từ trang sản phẩm.",
      ],
      productTable: true,
    },
  ],
  faqs: [
    {
      q: "Đồ án CNTT làm web có dễ điểm cao hơn desktop không?",
      a: "Không hẳn. Điểm đến từ nghiệp vụ rõ, chương trình chạy ổn và bạn giải thích được thiết kế. Web hợp đề tài nhiều vai trò, desktop hợp nghiệp vụ tại quầy, mobile hợp nhắc hẹn và học tập; chọn dạng khớp môn học và máy demo của bạn.",
    },
    {
      q: "Máy yếu thì nên chọn dạng đồ án nào?",
      a: "Web PHP hoặc Python SQLite và desktop WinForms nhẹ thường dễ chạy trên máy yếu. Mobile Flutter cần máy ảo Android khá nặng, nên chuẩn bị điện thoại thật để demo nếu máy tính yếu.",
    },
    {
      q: "Đề tài POS bán hàng nên làm web hay desktop?",
      a: "POS tại quầy một máy, cần offline và in hóa đơn thì desktop WinForms hợp hơn. Nếu nhiều chi nhánh hoặc khách đặt hàng online thì web phù hợp hơn.",
    },
    {
      q: "Làm mobile Flutter có cần báo cáo và slide riêng không?",
      a: "Có. Báo cáo mô tả kiến trúc ứng dụng di động, màn hình chính, dữ liệu lưu trên thiết bị hoặc máy chủ, kèm slide và ảnh giao diện điện thoại. Các bộ Flutter trong bảng đã kèm sẵn các tài liệu này.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/code-do-an-theo-cong-nghe/", "Code đồ án PHP, Java, Python, ASP.NET, Node.js nên chọn loại nào?"],
    ["/cach-chay-source-code-do-an-winforms/", "Cách chạy source code đồ án C# WinForms và sửa lỗi cài đặt"],
    ["/chon-de-tai-do-an-lap-trinh/", "Chọn đề tài đồ án lập trình theo thời gian và máy tính"],
  ],
};

export const TUY_BIEN_CODE_DO_AN: SeoArticle = {
  ...DATE,
  slug: "tuy-bien-code-do-an-khong-trung-de-tai",
  breadcrumb: "Tùy biến code đồ án",
  title: "Tùy biến code đồ án thế nào để không trùng đề tài với bạn cùng lớp?",
  h1: "Tùy biến code đồ án thế nào để không trùng đề tài?",
  description:
    "Cách đổi tên đề tài, thay dữ liệu mẫu, thêm chức năng và viết lại báo cáo khi dùng code đồ án có sẵn để bài khác biệt, khớp yêu cầu của trường và bảo vệ tự tin.",
  intro:
    "Dùng một bộ code đồ án có sẵn làm điểm khởi đầu không đồng nghĩa với nộp nguyên bài của người khác. Bạn cần biến nó thành bài của mình: đổi tên và phạm vi đề tài, thay dữ liệu mẫu, điều chỉnh chức năng, viết lại báo cáo theo trải nghiệm chạy chương trình và hiểu rõ từng luồng chính. Bài này hướng dẫn các bước tùy biến theo thứ tự an toàn, từ thay đổi nhẹ đến thêm chức năng, để bài khác biệt mà không làm hỏng chương trình trước buổi bảo vệ.",
  sections: [
    {
      id: "doi-ten-pham-vi",
      heading: "Đổi tên đề tài và phạm vi thế nào cho hợp lý?",
      image: {
        src: "/img/w008-v3/02-tong-quan-ban-do-nhiet-do.webp",
        alt: "Tổng quan bản đồ nhiệt độ kho lạnh thực phẩm Node.js theo khu vực lưu trữ",
        caption: "Kho lạnh thực phẩm theo khu vực nhiệt độ (W008), một ngách cụ thể thay cho quản lý kho chung chung.",
        width: 1600,
        height: 900,
      },
      paragraphs: [
        "Tên đề tài nên nêu đúng ngách và bài toán chính: thay vì quản lý kho hàng, hãy là quản lý kho lạnh thực phẩm theo hạn dùng và nhiệt độ; thay vì quản lý phòng khám, hãy là quản lý phòng khám nha khoa theo ghế và kế hoạch điều trị. Tên càng cụ thể, phạm vi càng rõ và càng ít trùng với đề tài chung chung của bạn cùng lớp. Nhưng tên mới phải khớp chức năng thật của chương trình, không thêm cam kết mà code không có.",
        "Chốt phạm vi bằng danh sách chức năng sẽ demo: đăng nhập theo vai trò, luồng nghiệp vụ chính, tìm kiếm, báo cáo. Chức năng nào không dùng thì ghi là hướng phát triển trong báo cáo, không trình bày như đã hoàn thành. Cách chốt phạm vi này cũng là nền của bài " +
          link("/bao-cao-do-an-cntt-gom-nhung-gi/", "báo cáo đồ án CNTT gồm những phần nào") +
          ".",
      ],
    },
    {
      id: "thay-du-lieu",
      heading: "Thay dữ liệu mẫu và nhận diện chương trình",
      paragraphs: [
        "Dữ liệu mẫu là dấu vết dễ nhận ra nhất. Hãy thay tên cửa hàng, tên trường, danh mục, sản phẩm, khách hàng và nhân viên bằng dữ liệu do bạn tự tạo, đủ nhiều để demo tìm kiếm, lọc và báo cáo. Tên người Việt tự nhiên, số điện thoại và địa chỉ nhất quán, không để lại tên thương hiệu mẫu trong giao diện, hóa đơn, báo cáo Word và slide.",
        "Nhận diện chương trình cũng cần đồng bộ: tiêu đề trang, logo hoặc tên hệ thống, màu chủ đạo, ảnh trang đăng nhập và ảnh bìa báo cáo. Thay đổi vừa đủ để bài có dấu ấn riêng, nhưng giữ nguyên cấu trúc giao diện đã chạy ổn. Sau mỗi đợt thay đổi, chạy lại toàn bộ luồng demo và chụp lại ảnh giao diện cho báo cáo, vì ảnh cũ không còn khớp chương trình.",
      ],
      bullets: [
        "Tên hệ thống, tiêu đề, logo và màu chủ đạo đồng bộ ở giao diện, báo cáo và slide.",
        "Dữ liệu mẫu tự tạo: danh mục, sản phẩm, khách hàng, nhân viên, lịch hẹn hoặc đơn hàng.",
        "Tài khoản mẫu theo vai trò do bạn đặt lại và ghi trong hướng dẫn cài đặt của riêng bạn.",
        "Ảnh giao diện chụp lại từ bản chạy cuối cùng, đúng thứ tự kịch bản demo.",
      ],
    },
    {
      id: "them-chuc-nang",
      heading: "Thêm hoặc bớt chức năng mà không làm hỏng chương trình",
      image: {
        src: "/img/w003-v5/preview-so-do-use-case.webp",
        alt: "Sơ đồ Use Case của chương trình quản lý bãi giữ xe thẻ tháng",
        caption: "Sơ đồ Use Case bãi giữ xe (W003): thêm chức năng thì cập nhật cả sơ đồ và báo cáo.",
        width: 1800,
        height: 1150,
      },
      paragraphs: [
        "Thay đổi an toàn nhất là thêm một chức năng nhỏ, độc lập và dễ kiểm chứng: xuất báo cáo ra Excel, lọc theo khoảng ngày, nhắc việc sắp đến hạn, thống kê theo tháng, hoặc thêm một trường thông tin và hiển thị ở danh sách. Mỗi chức năng thêm vào cần đi kèm cập nhật báo cáo, sơ đồ Use Case, ảnh giao diện và slide; nếu không, hồ sơ sẽ lệch với chương trình.",
        "Tránh sửa lõi nghiệp vụ sát ngày bảo vệ: đổi cấu trúc bảng lớn, viết lại đăng nhập, thay thư viện giao diện. Hãy sao lưu bản đang chạy ổn trước khi sửa, sửa từng phần nhỏ, chạy thử luồng chính sau mỗi phần. Nếu code đang lỗi và bạn không tự gỡ được, trang " +
          link("/dich-vu-sua-code/", "dịch vụ sửa code") +
          " có chẩn đoán và báo giá cố định trước khi sửa.",
      ],
    },
    {
      id: "viet-lai-bao-cao",
      heading: "Viết lại báo cáo và slide theo trải nghiệm của bạn",
      paragraphs: [
        `Báo cáo cần mang giọng của bạn: lý do chọn đề tài, khảo sát bài toán, quyết định thiết kế, khó khăn khi cài đặt và kiểm thử, kết luận và hướng phát triển. Số bảng trong ERD, số chức năng trong Use Case và ảnh giao diện phải khớp chương trình cuối cùng. Slide rút gọn thành bài toán, giải pháp, kiến trúc, demo và kết luận; luyện trả lời theo ${link("/cau-hoi-phan-bien-do-an-cntt/", "câu hỏi phản biện đồ án CNTT")} và ${link("/chuan-bi-bao-ve-do-an-lap-trinh/", "chuẩn bị bảo vệ đồ án lập trình")}.`,
        "Bảng dưới đây là các đề tài ngách cụ thể dễ tùy biến thành bài riêng, kèm báo cáo Word, slide và sơ đồ để bạn đối chiếu khi viết lại. Giá và tài liệu lấy trực tiếp từ trang sản phẩm.",
      ],
      productTable: true,
    },
  ],
  faqs: [
    {
      q: "Chỉ đổi tên đề tài có đủ để không trùng bài không?",
      a: "Chưa đủ. Cần thay dữ liệu mẫu, nhận diện chương trình, điều chỉnh ít nhất một phần chức năng hoặc phạm vi, và viết lại báo cáo, slide theo trải nghiệm của bạn. Tên đề tài mới phải khớp chức năng thật.",
    },
    {
      q: "Thêm chức năng gì là an toàn nhất trước buổi bảo vệ?",
      a: "Chức năng nhỏ và độc lập như xuất Excel, lọc theo khoảng ngày, thống kê theo tháng hoặc nhắc việc sắp đến hạn. Sao lưu bản ổn định trước, sửa từng phần và chạy lại luồng demo sau mỗi thay đổi.",
    },
    {
      q: "Ảnh giao diện trong báo cáo có cần chụp lại không?",
      a: "Có. Sau khi đổi dữ liệu và nhận diện, hãy chụp lại ảnh từ bản chạy cuối cùng để báo cáo và slide khớp chương trình bạn sẽ demo.",
    },
    {
      q: "Dùng code có sẵn thì khi bảo vệ cần hiểu đến đâu?",
      a: "Bạn cần giải thích được kiến trúc, cơ sở dữ liệu, luồng nghiệp vụ chính, cách cài đặt và các quy tắc chống trùng, tính tiền hoặc phân quyền của đề tài. Luyện demo và câu hỏi phản biện trước buổi bảo vệ.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/do-an-cntt/", "Đồ án CNTT: đề tài, báo cáo và cách bảo vệ"],
    ["/de-tai-do-an-cntt-de-lam/", "Đề tài đồ án CNTT dễ làm mà vẫn có chiều sâu"],
    ["/bao-cao-do-an-cntt-gom-nhung-gi/", "Báo cáo đồ án CNTT gồm những phần nào?"],
    ["/chuan-bi-bao-ve-do-an-lap-trinh/", "Chuẩn bị bảo vệ đồ án lập trình"],
  ],
};
