/**
 * Nội dung các trang danh mục source code theo công nghệ (/source-code/<slug>/).
 * Mỗi trang có giới thiệu, điểm cần kiểm tra và FAQ riêng cho stack đó.
 * Sản phẩm hiển thị vẫn lấy từ getPublishedProducts() và lọc theo techStack,
 * nên sản phẩm chưa published không bao giờ xuất hiện ở đây.
 */
export interface TechPage {
  slug: string;
  /** Nhãn công nghệ khớp với techStack của sản phẩm (xem lib/products.ts). */
  matchTech: string;
  label: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  checks: string[];
  faq: { q: string; a: string }[];
}

export const TECH_PAGES: TechPage[] = [
  {
    slug: "python",
    matchTech: "Python",
    label: "Python",
    title: "Mua source code đồ án Python đã kiểm thử kèm báo cáo | Hỗ Trợ Lập Trình",
    description:
      "Source code đồ án Python kèm ảnh giao diện, kèm báo cáo Word, slide và sơ đồ. Xem yêu cầu phiên bản Python, thư viện và dữ liệu mẫu trước khi mua.",
    h1: "Source code đồ án Python đã kiểm thử",
    intro: [
      "Code Python ở đây chạy trực tiếp trên máy cá nhân, không cần thuê hosting hay dựng server database riêng: các bản đang bán dùng SQLite, dữ liệu nằm trong một file .db đi kèm gói bàn giao. Bạn cài Python, cài thư viện theo file requirements, mở chương trình và đăng nhập bằng tài khoản mẫu ghi trong hướng dẫn.",
      "Điểm hay vướng nhất của đồ án Python không phải thuật toán mà là môi trường: sai phiên bản Python, thiếu thư viện, hoặc đường dẫn file dữ liệu bị cứng theo máy của người viết. Vì vậy mỗi trang chi tiết đều ghi trạng thái kiểm thử và ảnh chụp giao diện để bạn đối chiếu trước khi mua.",
    ],
    checks: [
      "Phiên bản Python yêu cầu (ví dụ 3.10 trở lên) và máy của bạn đã cài đúng chưa; lệnh python --version kiểm tra trong vài giây.",
      "File requirements.txt có liệt kê đủ thư viện không, cài bằng pip có cần mạng lần đầu không.",
      "File dữ liệu SQLite mẫu có đi kèm không, tài khoản đăng nhập mẫu ghi ở đâu trong hướng dẫn.",
      "Chương trình là giao diện web chạy localhost hay cửa sổ desktop, để chuẩn bị đúng cách mở và chụp màn hình khi demo.",
    ],
    faq: [
      {
        q: "Mua source code Python có cần cài MySQL hay SQL Server không?",
        a: "Các bản Python trên trang này dùng SQLite nên không cần cài thêm hệ quản trị cơ sở dữ liệu; dữ liệu mẫu nằm trong file đi kèm. Nếu sau này có bản dùng database khác, trang chi tiết của bản đó sẽ ghi rõ yêu cầu cài đặt.",
      },
      {
        q: "Máy em chưa cài Python thì chạy được không?",
        a: "Bạn cần cài Python đúng phiên bản ghi trong hướng dẫn của từng sản phẩm, rồi cài thư viện theo requirements. Trang chi tiết có mục yêu cầu môi trường; nếu chưa chắc máy mình phù hợp, nhắn mã code để được kiểm tra trước khi thanh toán.",
      },
      {
        q: "Code Python mua về có sửa giao diện và thêm chức năng được không?",
        a: "Được, bạn nhận source đầy đủ nên tự sửa được. Báo cáo Word và sơ đồ đi kèm giúp bạn hiểu cấu trúc trước khi sửa; khi sửa nên giữ lại bản gốc để đối chiếu nếu chạy lỗi.",
      },
    ],
  },
  {
    slug: "php",
    matchTech: "PHP",
    label: "PHP",
    title: "Mua source code đồ án PHP MySQL đã kiểm thử kèm báo cáo | Hỗ Trợ Lập Trình",
    description:
      "Source code đồ án PHP MySQL đang mở bán: Đã kiểm thử, ảnh giao diện, kèm báo cáo Word, slide và sơ đồ. Kiểm tra phiên bản PHP, cách import database trước khi mua.",
    h1: "Source code đồ án PHP MySQL đã kiểm thử",
    intro: [
      "Đồ án PHP thường chạy trên XAMPP hoặc Laragon ở máy cá nhân, dữ liệu nằm trong MySQL/MariaDB và phải import file .sql trước lần chạy đầu. Nghe đơn giản nhưng đây cũng là chỗ sinh viên hay kẹt nhất: import lỗi do khác phiên bản MySQL, cấu hình kết nối còn giữ mật khẩu máy cũ, hoặc thư mục project đặt sai chỗ khiến đường dẫn vỡ.",
      "Bản PHP đang mở bán: Đã kiểm thử. Trang chi tiết có ảnh chụp màn hình thật và tài liệu bàn giao để bạn biết mình nhận được gì trước khi trả tiền.",
    ],
    checks: [
      "Phiên bản PHP và MySQL/MariaDB yêu cầu; XAMPP/Laragon trên máy bạn có đáp ứng không.",
      "File .sql import có đi kèm không, tên database cần tạo trước và tài khoản kết nối cấu hình ở file nào.",
      "Project có dùng file .htaccess để rút gọn đường dẫn không; nếu có, Apache cần bật mod_rewrite.",
      "Thư mục chứa ảnh upload có cần cấp quyền ghi khi đưa lên hosting thật hay không.",
    ],
    faq: [
      {
        q: "Source code PHP mua về chạy trên XAMPP được không?",
        a: "Được nếu phiên bản PHP và MySQL/MariaDB trong XAMPP của bạn đáp ứng yêu cầu ghi ở trang chi tiết. Bạn import file .sql, sửa thông tin kết nối database theo hướng dẫn rồi mở project qua localhost.",
      },
      {
        q: "Em muốn đưa code PHP lên hosting để demo thì cần gì?",
        a: "Cần hosting hỗ trợ PHP và MySQL đúng phiên bản yêu cầu, tạo database trên hosting rồi import file .sql và sửa cấu hình kết nối. Nếu chỉ demo trên máy cá nhân thì XAMPP hoặc Laragon là đủ, không cần mua hosting.",
      },
      {
        q: "Database có dữ liệu mẫu sẵn không hay phải tự nhập?",
        a: "Gói bàn giao có dữ liệu mẫu để bạn đăng nhập và xem các luồng chính ngay, thay vì màn hình trống. Trang chi tiết của từng sản phẩm liệt kê rõ tài liệu và dữ liệu đi kèm.",
      },
    ],
  },
  {
    slug: "java",
    matchTech: "Java",
    label: "Java",
    title: "Mua source code đồ án Java Spring Boot đã kiểm thử kèm báo cáo | Hỗ Trợ Lập Trình",
    description:
      "Source code đồ án Java Spring Boot kèm ảnh giao diện, kèm báo cáo Word, slide và sơ đồ. Kiểm tra JDK, Maven và database yêu cầu trước khi mua.",
    h1: "Source code đồ án Java Spring Boot đã kiểm thử",
    intro: [
      "Đồ án Java Spring Boot chạy bằng JDK và công cụ build Maven hoặc Gradle. Lần build đầu tiên cần mạng để tải thư viện về máy; sau đó chương trình khởi động kèm server nhúng và mở trên localhost, không phải cài thêm Tomcat riêng như các đồ án Java web kiểu cũ.",
      "Rủi ro thường gặp khi mua code Java là lệch phiên bản JDK (code viết cho JDK 17 nhưng máy chỉ có JDK 8), hoặc database cấu hình theo máy người bán. Mỗi sản phẩm ở đây ghi rõ trạng thái kiểm thử và yêu cầu môi trường trong trang chi tiết để bạn so với máy của mình trước.",
    ],
    checks: [
      "Phiên bản JDK yêu cầu và biến JAVA_HOME trên máy bạn đang trỏ tới bản nào.",
      "Project build bằng Maven hay Gradle, có sẵn wrapper (mvnw/gradlew) để không phải cài thêm công cụ build không.",
      "Dữ liệu lưu ở đâu: database nhúng, MySQL/PostgreSQL cài riêng, hay dữ liệu mẫu trong bộ nhớ; khởi động lại chương trình dữ liệu còn không.",
      "Cổng chạy mặc định có trùng phần mềm khác trên máy bạn không và sửa ở file cấu hình nào.",
    ],
    faq: [
      {
        q: "Chạy source code Java Spring Boot có cần cài Tomcat không?",
        a: "Spring Boot thường đóng gói kèm server nhúng nên chỉ cần JDK đúng phiên bản và chạy project bằng Maven/Gradle theo hướng dẫn. Yêu cầu cụ thể của từng bản được ghi ở trang chi tiết.",
      },
      {
        q: "Máy em dùng IntelliJ/Eclipse/VS Code thì mở project được không?",
        a: "Được, miễn IDE nhận đúng JDK yêu cầu và import project Maven/Gradle thành công. Lần đầu mở cần mạng để tải thư viện; nếu trường chặn mạng, hãy tải dependencies ở nhà trước buổi demo.",
      },
      {
        q: "Build lần đầu báo lỗi tải thư viện thì xử lý sao?",
        a: "Kiểm tra mạng, phiên bản JDK và thử build lại để Maven/Gradle tải nốt phần còn thiếu. Nếu vẫn lỗi, gửi lại thông báo lỗi và bước bạn đã làm để được hỗ trợ theo phạm vi đã chốt khi mua.",
      },
    ],
  },
  {
    slug: "asp-net",
    matchTech: "ASP.NET",
    label: "ASP.NET",
    title: "Mua source code đồ án ASP.NET C# đã kiểm thử kèm báo cáo | Hỗ Trợ Lập Trình",
    description:
      "Source code đồ án C# ASP.NET Core kèm ảnh giao diện, kèm báo cáo Word, slide và sơ đồ. Kiểm tra .NET SDK và cách lưu dữ liệu trước khi mua.",
    h1: "Source code đồ án ASP.NET C# đã kiểm thử",
    intro: [
      "Đồ án ASP.NET Core viết bằng C#, chạy bằng .NET SDK và mở tốt nhất trong Visual Studio hoặc VS Code. Khác với ASP.NET kiểu cũ chỉ chạy trên Windows, ASP.NET Core chạy được cả trên macOS và Linux, nhưng phiên bản SDK vẫn phải khớp với phiên bản project yêu cầu.",
      "Một điểm cần hỏi rõ khi mua code ASP.NET là dữ liệu lưu ở đâu: SQL Server, SQLite, hay chỉ lưu tạm trong bộ nhớ và mất khi tắt chương trình. Trang chi tiết của từng sản phẩm ghi trạng thái kiểm thử và giới hạn của bản code để bạn không mua nhầm kỳ vọng.",
    ],
    checks: [
      "Phiên bản .NET SDK yêu cầu; kiểm tra bằng lệnh dotnet --list-sdks trên máy của bạn.",
      "Dữ liệu lưu ở SQL Server/LocalDB, SQLite hay bộ nhớ tạm; tắt chương trình mở lại dữ liệu mẫu còn không.",
      "Chuỗi kết nối database nằm ở appsettings.json và cần sửa gì cho máy của bạn.",
      "Mở bằng Visual Studio hay VS Code, có cần cài thêm workload/extension nào không.",
    ],
    faq: [
      {
        q: "Source code ASP.NET Core chạy trên máy không phải Windows được không?",
        a: "ASP.NET Core chạy được trên Windows, macOS và Linux nếu cài đúng .NET SDK. Tuy vậy từng sản phẩm có thể phụ thuộc thư viện hoặc database riêng, nên hãy xem mục yêu cầu môi trường ở trang chi tiết trước khi mua.",
      },
      {
        q: "Em chỉ có VS Code, không có Visual Studio thì sao?",
        a: "VS Code mở và chạy được project ASP.NET Core bằng lệnh dotnet run, kèm extension C# để đọc code dễ hơn. Hướng dẫn cài đặt trong gói bàn giao ghi các bước chạy cụ thể.",
      },
      {
        q: "Dữ liệu nhập vào có mất khi tắt chương trình không?",
        a: "Tùy cách từng bản lưu dữ liệu: bản dùng database thì dữ liệu còn sau khi khởi động lại, bản lưu tạm trong bộ nhớ thì không. Giới hạn này được ghi ở trang chi tiết; nếu chưa rõ, nhắn mã code để hỏi trước khi thanh toán.",
      },
    ],
  },
  {
    slug: "nodejs",
    matchTech: "Node.js",
    label: "Node.js",
    title: "Mua source code đồ án Node.js đã kiểm thử kèm báo cáo | Hỗ Trợ Lập Trình",
    description:
      "Source code đồ án Node.js kèm ảnh giao diện, kèm báo cáo Word, slide và sơ đồ. Kiểm tra phiên bản Node, lệnh npm và dữ liệu mẫu trước khi mua.",
    h1: "Source code đồ án Node.js đã kiểm thử",
    intro: [
      "Đồ án Node.js chạy bằng Node và npm: cài thư viện theo package.json, chạy lệnh khởi động ghi trong hướng dẫn, rồi mở localhost trên trình duyệt. Không cần XAMPP hay server riêng, nhưng phiên bản Node lệch nhau vẫn có thể làm lệnh cài thư viện báo lỗi.",
      "Khi mua code Node.js, hãy hỏi rõ dữ liệu lưu ở đâu: file JSON, SQLite, hay database cài riêng như MySQL/MongoDB. Bản đang mở bán ghi trạng thái kiểm thử và ảnh giao diện ở trang chi tiết để bạn đối chiếu trước khi quyết định.",
    ],
    checks: [
      "Phiên bản Node.js yêu cầu; kiểm tra bằng lệnh node --version trên máy của bạn.",
      "Lệnh cài thư viện và lệnh chạy chương trình ghi trong package.json/hướng dẫn, lần cài đầu cần mạng.",
      "Dữ liệu mẫu lưu ở file hay database riêng, có cần tạo file cấu hình .env từ bản mẫu không.",
      "Cổng chạy mặc định và cách đổi cổng nếu máy bạn đang dùng cổng đó cho phần mềm khác.",
    ],
    faq: [
      {
        q: "Chạy source code Node.js cần cài thêm gì ngoài Node?",
        a: "Thường chỉ cần Node.js đúng phiên bản và chạy npm install để tải thư viện. Nếu bản code dùng database cài riêng, trang chi tiết sẽ ghi rõ; bản dùng file dữ liệu đi kèm thì không cần cài thêm.",
      },
      {
        q: "npm install báo lỗi thì có phải code hỏng không?",
        a: "Chưa chắc: lỗi thường do lệch phiên bản Node, mạng chặn tải thư viện, hoặc thư mục project nằm trong đường dẫn có dấu tiếng Việt. Kiểm tra ba điểm này trước, vẫn lỗi thì gửi thông báo lỗi để được hỗ trợ theo phạm vi đã chốt.",
      },
      {
        q: "Code Node.js mua về deploy lên mạng để demo được không?",
        a: "Được nếu nơi deploy hỗ trợ Node.js đúng phiên bản và cách lưu dữ liệu của bản code. Nếu chỉ cần demo tại lớp, chạy localhost trên máy cá nhân là đủ và ổn định hơn.",
      },
    ],
  },
  {
    slug: "laravel", matchTech: "Laravel", label: "Laravel",
    title: "Mua source code đồ án Laravel kèm báo cáo Word | Hỗ Trợ Lập Trình",
    description: "Source code đồ án Laravel kèm ảnh giao diện, báo cáo Word, slide và sơ đồ. Kiểm tra phiên bản PHP, Composer và database trước khi mua.",
    h1: "Source code đồ án Laravel",
    intro: ["Đồ án Laravel chạy bằng PHP và Composer, dữ liệu thường ở MySQL hoặc SQLite tùy từng bản. Trang chi tiết ghi rõ yêu cầu môi trường, cách import dữ liệu và phạm vi đã kiểm chứng để bạn đối chiếu trước khi mua."],
    checks: ["Phiên bản PHP và Composer yêu cầu", "Database là MySQL hay SQLite, file import đi kèm", "Lệnh cài thư viện và chạy chương trình trong hướng dẫn"],
    faq: [{ q: "Mua source code Laravel gồm những gì?", a: "Gói bàn giao gồm mã nguồn, cơ sở dữ liệu hoặc lược đồ, dữ liệu mẫu, báo cáo Word, slide, sơ đồ, ảnh giao diện và hướng dẫn cài đặt; phạm vi kiểm chứng ghi rõ ở trang chi tiết." },
          { q: "Chưa chắc máy chạy được thì sao?", a: "Nhắn mã code kèm phiên bản PHP trên máy để được xác nhận trước khi thanh toán." }],
  },
  {
    slug: "spring-boot", matchTech: "Spring Boot", label: "Spring Boot",
    title: "Mua source code đồ án Spring Boot kèm báo cáo Word | Hỗ Trợ Lập Trình",
    description: "Source code đồ án Java Spring Boot kèm ảnh giao diện, báo cáo Word, slide và sơ đồ. Kiểm tra phiên bản JDK, Maven và database trước khi mua.",
    h1: "Source code đồ án Spring Boot",
    intro: ["Đồ án Spring Boot cần JDK đúng phiên bản và Maven hoặc Gradle để tải thư viện lần đầu. Trang chi tiết ghi rõ database, dữ liệu mẫu và phạm vi đã kiểm chứng của từng bản."],
    checks: ["Phiên bản JDK yêu cầu", "Maven/Gradle và mạng lần cài đầu", "Database và cách import dữ liệu mẫu"],
    faq: [{ q: "Mua source code Spring Boot gồm những gì?", a: "Gói bàn giao gồm mã nguồn, cơ sở dữ liệu hoặc lược đồ, dữ liệu mẫu, báo cáo Word, slide, sơ đồ, ảnh giao diện và hướng dẫn cài đặt; phạm vi kiểm chứng ghi rõ ở trang chi tiết." },
          { q: "Chưa chắc máy chạy được thì sao?", a: "Nhắn mã code kèm phiên bản JDK trên máy để được xác nhận trước khi thanh toán." }],
  },
  {
    slug: "winforms", matchTech: "WinForms", label: "WinForms",
    title: "Mua source code đồ án WinForms kèm báo cáo Word | Hỗ Trợ Lập Trình",
    description: "Source code đồ án C# WinForms kèm ảnh giao diện, báo cáo Word, slide và sơ đồ. Kiểm tra Visual Studio, .NET và SQL Server trước khi mua.",
    h1: "Source code đồ án WinForms",
    intro: ["Đồ án WinForms chạy trên Windows bằng Visual Studio, dữ liệu thường ở SQL Server hoặc file đi kèm tùy từng bản. Trang chi tiết ghi rõ yêu cầu và phạm vi đã kiểm chứng."],
    checks: ["Phiên bản Visual Studio và .NET yêu cầu", "SQL Server hay dữ liệu file đi kèm", "Cách khôi phục database mẫu trong hướng dẫn"],
    faq: [{ q: "Mua source code WinForms gồm những gì?", a: "Gói bàn giao gồm mã nguồn, cơ sở dữ liệu hoặc lược đồ, dữ liệu mẫu, báo cáo Word, slide, sơ đồ, ảnh giao diện và hướng dẫn cài đặt; phạm vi kiểm chứng ghi rõ ở trang chi tiết." },
          { q: "Chưa chắc máy chạy được thì sao?", a: "Nhắn mã code kèm phiên bản Visual Studio trên máy để được xác nhận trước khi thanh toán." }],
  },
];
