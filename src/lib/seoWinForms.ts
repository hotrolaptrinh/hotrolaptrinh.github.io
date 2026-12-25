import type { SeoArticle } from "./seoCluster";

const link = (href: string, label: string) =>
  `<a href="${href}" class="font-bold text-indigo-700 hover:underline">${label}</a>`;

export const CACH_CHAY_WINFORMS: SeoArticle = {
  slug: "cach-chay-source-code-do-an-winforms",
  breadcrumb: "Cách chạy source code WinForms",
  title: "Cách chạy source code đồ án C# WinForms, sửa lỗi cài đặt",
  h1: "Cách chạy source code đồ án C# WinForms và sửa lỗi thường gặp khi cài đặt",
  description:
    "Hướng dẫn chạy source code đồ án C# WinForms trên Windows: kiểm tra .NET SDK, Visual Studio, SQL Server/LocalDB, import dữ liệu mẫu, sửa lỗi kết nối và checklist trước khi demo.",
  intro:
    "Bạn tải một source code đồ án C# WinForms về, mở lên thì chương trình không chạy, báo thiếu .NET, không kết nối được SQL Server hoặc đăng nhập mãi không vào. Phần lớn không phải do code hỏng hoàn toàn, mà do máy chưa đúng môi trường, chưa import dữ liệu mẫu hoặc chuỗi kết nối vẫn trỏ về máy của người viết. Bài này hướng dẫn cách chạy source code WinForms theo đúng thứ tự: kiểm tra môi trường, đọc README, chuẩn bị dữ liệu, chạy thử luồng chính và xử lý các lỗi cài đặt phổ biến trước buổi demo.",
  sections: [
    {
      id: "kieu-du-lieu",
      heading: "Trước khi chạy: xác định chương trình dùng dữ liệu kiểu nào",
      image: {
        src: "/img/seo/do-an-winforms-kieu-du-lieu.svg",
        alt: "Phân biệt đồ án WinForms lưu dữ liệu trong bộ nhớ, SQLite, SQL Server LocalDB và chỉ có sơ đồ thiết kế",
        caption:
          "Sơ đồ minh họa các kiểu lưu dữ liệu của đồ án WinForms (hình minh họa, không phải ảnh chụp giao diện chương trình).",
        width: 1200,
        height: 675,
      },
      paragraphs: [
        "Không phải đồ án WinForms nào cũng kết nối SQL Server thật. Trước khi sửa code, hãy mở README và trang mô tả sản phẩm để xác định gói của bạn thuộc trường hợp nào. Điểm này rất quan trọng khi bảo vệ: báo cáo, slide và lời trình bày phải khớp với chương trình thật. Nếu chương trình dùng dữ liệu mẫu trong bộ nhớ, đừng giới thiệu là đã kết nối SQL Server đầy đủ.",
      ],
      table: {
        head: ["Kiểu dữ liệu", "Dấu hiệu nhận biết", "Bạn cần làm gì"],
        rows: [
          [
            "Dữ liệu mẫu trong bộ nhớ",
            "README ghi dữ liệu mẫu có sẵn, chương trình chạy ngay không cần import database",
            "Cài đúng .NET SDK/Visual Studio rồi chạy; dữ liệu thêm mới có thể mất khi tắt chương trình",
          ],
          [
            "SQLite",
            "Có file .db, .sqlite hoặc thư mục dữ liệu đi kèm",
            "Giữ nguyên vị trí file dữ liệu tương đối so với file chạy; sao lưu trước khi thử",
          ],
          [
            "SQL Server / LocalDB",
            "Có file .sql, .bak, schema.sql, seed.sql hoặc chuỗi kết nối trong cấu hình",
            "Cài SQL Server/LocalDB, tạo database, chạy script tạo bảng rồi mới chạy dữ liệu mẫu",
          ],
          [
            "Chỉ có sơ đồ thiết kế database",
            "Có schema.sql/seed.sql nhưng README nói chương trình chính dùng dữ liệu mẫu trong bộ nhớ",
            "Đừng coi script là database đang chạy thật; hãy hỏi rõ phạm vi bàn giao trước khi trình bày với giảng viên",
          ],
        ],
      },
    },
    {
      id: "moi-truong",
      heading: "Chuẩn bị môi trường chạy WinForms trên Windows",
      image: {
        src: "/img/w012-v2/preview-so-do-erd.webp",
        alt: "Sơ đồ ERD cơ sở dữ liệu của chương trình quản lý bán vé xe khách WinForms W012",
        caption:
          "Sơ đồ ERD thật của chương trình quản lý bán vé xe khách WinForms (W012): hãy đối chiếu sơ đồ với kiểu lưu dữ liệu chương trình thật sự dùng.",
        width: 1800,
        height: 1150,
      },
      paragraphs: [
        "WinForms là ứng dụng desktop Windows. Với các đồ án C# WinForms dùng .NET 8, máy demo thường cần Windows và Visual Studio có workload .NET desktop development, hoặc .NET 8 SDK nếu chạy bằng dòng lệnh; SQL Server hoặc LocalDB nếu chương trình thật sự dùng SQL Server; quyền ghi vào thư mục project, tránh để project trong thư mục bị khóa hoặc đồng bộ đám mây đang khóa file khi build; và giải nén toàn bộ file zip ra một thư mục riêng, không chạy trực tiếp trong file nén.",
        `Kiểm tra nhanh .NET SDK bằng PowerShell hoặc Command Prompt với lệnh <code>dotnet --list-sdks</code>. Nếu không thấy SDK tương ứng với phiên bản ghi trong README, hãy cài đúng bản đó trước. Lệch phiên bản .NET là nguyên nhân phổ biến khiến project không mở hoặc build lỗi ngay từ đầu. Bạn có thể xem thêm bài ${link("/code-do-an-theo-cong-nghe/", "code đồ án theo công nghệ")} để phân biệt yêu cầu cài đặt của WinForms, ASP.NET, PHP, Java, Python và Node.js.`,
      ],
    },
    {
      id: "cac-buoc-chay",
      heading: "Cách chạy source code đồ án WinForms từng bước",
      image: {
        src: "/img/seo/cach-chay-source-code-winforms-quy-trinh.svg",
        alt: "Quy trình 5 bước cách chạy source code đồ án C# WinForms: đọc README, cài môi trường, chuẩn bị dữ liệu, build và demo luồng chính",
        caption:
          "Sơ đồ minh họa quy trình 5 bước chạy source code WinForms (hình minh họa, không phải ảnh chụp giao diện chương trình).",
        width: 1200,
        height: 675,
      },
      paragraphs: [
        "<strong>Bước 1: Đọc README trước khi mở code.</strong> README thường ghi lệnh chạy, tài khoản mẫu theo vai trò, thư mục dữ liệu và những giới hạn của chương trình. Hãy ghi lại ba thông tin: phiên bản .NET, cách chuẩn bị database và tài khoản đăng nhập mẫu. Đừng đoán tài khoản quản trị nếu tài liệu đã ghi rõ.",
        "<strong>Bước 2: Chuẩn bị database đúng thứ tự.</strong> Nếu gói có SQL Server thật, thứ tự an toàn là tạo database trống đúng tên ghi trong hướng dẫn, chạy script tạo bảng như schema.sql, chạy script dữ liệu mẫu như seed.sql, kiểm tra các bảng đã có dữ liệu, rồi cập nhật chuỗi kết nối trong file cấu hình nếu tên máy, tên database hoặc cách đăng nhập khác máy mẫu. Nếu chỉ có file .bak, hãy restore database bằng SQL Server Management Studio. Nếu chương trình dùng LocalDB, kiểm tra chuỗi kết nối có đúng instance LocalDB hay không thay vì cài thêm một SQL Server đầy đủ không cần thiết.",
        "<strong>Bước 3: Build trước, chạy sau.</strong> Mở file .sln hoặc .csproj bằng Visual Studio, chờ khôi phục thư viện xong rồi build; hoặc chạy <code>dotnet build</code> rồi <code>dotnet run</code> trong thư mục project. Build thành công nhưng chạy lỗi thường là vấn đề dữ liệu, chuỗi kết nối hoặc file đi kèm. Build đã lỗi thì hãy xử lý lỗi biên dịch và phiên bản SDK trước, chưa cần kiểm tra database.",
        `<strong>Bước 4: Chạy thử một luồng nghiệp vụ trọn vẹn.</strong> Đừng chỉ mở màn hình đăng nhập rồi kết luận chương trình chạy tốt. Hãy đăng nhập bằng tài khoản mẫu, thêm một bản ghi mới, tìm kiếm hoặc lọc bản ghi vừa thêm, thực hiện quy tắc nghiệp vụ chính như bán vé chống trùng ghế, xuất kho không vượt tồn, tính phí hoặc phân công lịch, xem thống kê/báo cáo thay đổi sau thao tác, rồi tắt chương trình, mở lại và kiểm tra dữ liệu có còn hay không tùy kiểu lưu trữ đã ghi trong README. Nếu bạn đang cân nhắc mua code mẫu, bài ${link("/huong-dan-mua-source-code-do-an/", "hướng dẫn mua source code đồ án")} có checklist kiểm tra tài liệu bàn giao trước khi trả tiền.`,
      ],
    },
    {
      id: "loi-thuong-gap",
      heading: "Lỗi thường gặp khi cài đặt đồ án WinForms và cách sửa",
      image: {
        src: "/img/seo/loi-ket-noi-sql-server-winforms.svg",
        alt: "Checklist 5 điểm kiểm tra lỗi kết nối SQL Server trong đồ án C# WinForms",
        caption:
          "Sơ đồ minh họa checklist kiểm tra lỗi kết nối SQL Server (hình minh họa, không phải ảnh chụp giao diện chương trình).",
        width: 1200,
        height: 675,
      },
      paragraphs: [
        "<strong>Lỗi thiếu .NET SDK hoặc project không mở được.</strong> Visual Studio báo không hỗ trợ phiên bản .NET, hoặc dotnet không nhận diện được project. Hãy đối chiếu phiên bản trong file .csproj và README, cài đúng .NET SDK, đóng Visual Studio rồi mở lại project. Không hạ phiên bản project tùy tiện nếu code đang dùng thư viện hoặc cú pháp của bản mới hơn.",
        "<strong>Lỗi không kết nối được SQL Server.</strong> Chương trình báo không mở được kết nối, hết thời gian chờ, không tìm thấy server hoặc đăng nhập thất bại. Hãy kiểm tra dịch vụ SQL Server có đang chạy không, tên server/instance trong chuỗi kết nối có đúng máy của bạn không, database đã được tạo và import dữ liệu chưa, chương trình dùng Windows Authentication hay tài khoản SQL riêng, và file cấu hình bạn sửa có phải file chương trình thật sự đọc khi chạy không. Đừng sửa hàng loạt chuỗi kết nối trong code nếu cấu hình tập trung đã có sẵn; sửa đúng một nơi, build lại và ghi lại thay đổi.",
        "<strong>Đăng nhập đúng tài khoản mẫu nhưng vẫn không vào.</strong> Hãy kiểm tra dữ liệu mẫu đã được import chưa và tài khoản thuộc vai trò nào. Một số chương trình phân quyền quản trị, nhân viên và khách hàng; tài khoản đúng mật khẩu nhưng sai vai trò vẫn có thể không thấy chức năng bạn cần demo. Nếu dữ liệu nằm trong bộ nhớ, khởi động lại chương trình có thể đưa dữ liệu về trạng thái mẫu ban đầu.",
        "<strong>Thiếu file, thiếu ảnh hoặc báo cáo không khớp giao diện.</strong> Giải nén thiếu file, đổi tên thư mục hoặc di chuyển file chạy ra khỏi thư mục gốc đều có thể làm mất ảnh, file cấu hình và dữ liệu đi kèm. Hãy giữ nguyên cấu trúc thư mục của gói bàn giao. Ảnh giao diện trong báo cáo cũng cần là ảnh chụp từ chương trình thật; ảnh minh họa từ bản web hoặc ảnh sinh ra không thay thế được ảnh WinForms khi giảng viên yêu cầu đối chiếu.",
        "<strong>Chương trình chạy nhưng dữ liệu trống.</strong> Nguyên nhân thường là chưa chạy seed.sql, chạy script vào sai database hoặc chương trình đang kết nối một database khác. Kiểm tra tên database trong chuỗi kết nối, số dòng trong các bảng chính và tài khoản mẫu trước khi sửa code.",
      ],
    },
    {
      id: "checklist-demo",
      heading: "Checklist trước khi demo hoặc bảo vệ",
      image: {
        src: "/img/d001/02.webp",
        alt: "Giao diện POS bán hàng thật của phần mềm quản lý bán hàng tạp hóa C# WinForms D001",
        caption:
          "Ảnh giao diện WinForms thật của phần mềm quản lý bán hàng tạp hóa offline (D001): lưới hàng hóa, giỏ hóa đơn và ô quét mã vạch.",
        width: 1360,
        height: 860,
      },
      paragraphs: [
        `Trước buổi demo, hãy sao lưu một bản project đã chạy ổn. Nếu bạn cần một điểm khởi đầu có sẵn mã nguồn, báo cáo Word, slide, sơ đồ và hướng dẫn cài đặt để đối chiếu phạm vi, hãy xem ${link("/code-do-an/", "danh sách code đồ án trọn bộ")} hoặc ${link("/products/", "toàn bộ source code đồ án đang bán")}. Hai ví dụ WinForms có thể tham khảo cách trình bày tài liệu bàn giao là ${link("/products/w012-quan-ly-ban-ve-xe-khach/", "quản lý bán vé xe khách WinForms")} và ${link("/products/w022-quan-ly-dich-vu-sua-chua-dien-lanh/", "quản lý dịch vụ sửa chữa điện lạnh WinForms")}. Giá và tài liệu kèm theo cần được xác nhận lại trên trang chi tiết trước khi thanh toán.`,
      ],
      bullets: [
        "Máy demo đã cài đúng .NET SDK/Visual Studio và SQL Server/LocalDB nếu cần.",
        "Project build thành công từ thư mục sẽ dùng để demo.",
        "Database và dữ liệu mẫu đã sẵn sàng, không phụ thuộc mạng.",
        "Tài khoản mẫu đăng nhập được theo từng vai trò cần trình bày.",
        "Luồng nghiệp vụ chính chạy trọn vẹn từ đầu đến báo cáo/thống kê.",
        "Báo cáo Word, slide, sơ đồ ERD/Use Case và ảnh giao diện khớp chương trình thật.",
        "Bạn giải thích được dữ liệu được lưu ở đâu: bộ nhớ, SQLite hay SQL Server.",
        "Có bản sao lưu project và database, phòng trường hợp máy demo gặp sự cố.",
      ],
    },
  ],
  faqs: [
    {
      q: "Source code WinForms có chạy trên macOS hoặc Linux không?",
      a: "Chương trình WinForms chính chạy trên Windows. Một số gói có thêm bản web xem trước, nhưng bản web đó không thay thế chương trình desktop khi đề tài yêu cầu WinForms. Hãy chuẩn bị máy Windows hoặc máy ảo Windows để demo đúng môi trường.",
    },
    {
      q: "Có cần cài SQL Server cho mọi đồ án WinForms không?",
      a: "Không. Chỉ cài SQL Server/LocalDB khi README và cấu hình cho thấy chương trình kết nối SQL Server thật. Nếu chương trình dùng SQLite hoặc dữ liệu mẫu trong bộ nhớ, cài thêm SQL Server không làm chương trình tự chuyển sang dùng SQL Server.",
    },
    {
      q: "Mua source code đồ án WinForms cần kiểm tra gì trước?",
      a: "Hãy kiểm tra phiên bản .NET, kiểu lưu dữ liệu, số trang báo cáo Word, số slide, sơ đồ đi kèm, ảnh giao diện thật, video demo và phạm vi hỗ trợ cài đặt. Mọi thông tin này cần ghi rõ trên trang chi tiết và khớp với gói bàn giao.",
    },
    {
      q: "Lỗi kết nối database có phải là lỗi code không?",
      a: "Chưa chắc. Phần lớn lỗi kết nối đến từ sai tên server, chưa tạo database, chưa import dữ liệu mẫu hoặc sai cách xác thực. Hãy kiểm tra môi trường và cấu hình trước khi kết luận mã nguồn hỏng.",
    },
  ],
  related: [
    ["/code-do-an/", "Code đồ án trọn bộ có báo cáo Word và slide"],
    ["/code-do-an-theo-cong-nghe/", "Code đồ án PHP, Java, Python, ASP.NET, Node.js nên chọn loại nào?"],
    ["/huong-dan-mua-source-code-do-an/", "Hướng dẫn mua source code đồ án: kiểm tra trước khi trả tiền"],
    ["/products/w012-quan-ly-ban-ve-xe-khach/", "Quản lý bán vé xe khách WinForms sơ đồ ghế"],
    ["/products/w022-quan-ly-dich-vu-sua-chua-dien-lanh/", "Quản lý dịch vụ sửa chữa điện lạnh WinForms"],
  ],
};
