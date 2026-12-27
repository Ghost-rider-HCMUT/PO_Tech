/* ==========================================================================
   BankTech PO Academy — Roadmap, Banking Products, Quiz & Glossary Data
   ========================================================================== */

export const ROADMAP_STAGES = [
  {
    id: "stage-1",
    number: 1,
    weeks: "Tuần 1 – 2",
    badge: "Nền tảng IT & API",
    badgeClass: "badge-primary",
    title: "Giai đoạn 1: Hiểu bản chất API, Web & Dữ liệu",
    goal: "Đọc hiểu thông suốt cuộc họp kỹ thuật: Endpoint, Header, JSON, Auth JWT, HTTP Status Code và Swagger/OpenAPI.",
    lessons: [
      {
        id: "s1-l1",
        title: "1.1 Kiến trúc Client – Server & Mạng Ngân hàng (DMZ / Internal)",
        duration: "2 giờ",
        tags: ["HTTP/HTTPS", "DMZ", "Load Balancer"],
        points: [
          "Luồng Request – Response: Mobile App gửi gói tin qua Internet → Firewall/WAF → DMZ (API Gateway/BFF) → Mạng nội bộ (MCS, BPM, T24, Thẻ).",
          "Phân biệt HTTP vs HTTPS (TLS 1.3 mã hóa đường truyền), DNS, Load Balancer (chia tải nhiều server) và Timeout.",
          "Hiểu tại sao App không bao giờ được gọi thẳng vào T24 hoặc DB nội bộ vì rào cản bảo mật vùng mạng."
        ],
        callout: "Góc nhìn PO: Khi nghe Dev nói 'chưa mở firewall port từ DMZ vào vùng Core', bạn hiểu ngay đây là việc hạ tầng/InfoSec cần xin cấp quyền trước ngày lên SIT/UAT — phải đưa vào kế hoạch sớm!"
      },
      {
        id: "s1-l2",
        title: "1.2 RESTful API: Method, Header, Params, Body & Status Codes",
        duration: "3 giờ",
        tags: ["REST", "JSON", "Status Code"],
        points: [
          "5 Method chuẩn: GET (đọc dữ liệu, không đổi trạng thái), POST (tạo mới/chạy giao dịch), PUT (ghi đè toàn bộ), PATCH (cập nhật 1 trường như khóa thẻ), DELETE (xóa).",
          "Cấu trúc 1 API Call: URL + Path Param (/cards/{id}) + Query Param (?page=1&size=20) + Headers (Authorization, Idempotency-Key, X-Trace-Id) + JSON Body.",
          "Thuộc lòng 3 nhóm mã lỗi: 2xx (Thành công: 200/201/202), 4xx (Lỗi đầu vào/Quyền/Luật: 400/401/403/404/409/422/429), 5xx (Lỗi hệ thống/Treo: 500/502/503/504)."
        ],
        callout: "Mẹo cực quan trọng: Trong ngân hàng, 504 Gateway Timeout là mã nguy hiểm nhất — nghĩa là không biết T24/CMS đã trừ tiền hay chưa!"
      },
      {
        id: "s1-l3",
        title: "1.3 Đọc thành thạo JSON & Tài liệu Swagger / OpenAPI",
        duration: "2 giờ",
        tags: ["Swagger", "OpenAPI", "Data Types"],
        points: [
          "Đọc cấu trúc JSON: string, integer/decimal (lưu ý tiền VND hay ngoại tệ USD có số thập phân), boolean, null, object lồng nhau {} và danh sách array [].",
          "Đọc Swagger UI: kiểm tra trường bắt buộc (required), giá trị enum cho phép (VD: status chỉ nhận ACTIVE | LOCKED | CLOSED), định dạng ngày chuẩn ISO-8601 có múi giờ (+07:00).",
          "Đọc bảng Error Mapping: mã lỗi kỹ thuật từ Core/CMS ánh xạ sang câu thông báo thân thiện cho khách hàng."
        ],
        callout: "Bài tập thực tế: Xin Dev link Swagger môi trường SIT của 1 tính năng bạn đang làm và tự đọc hết phần Request/Response trước buổi Grooming."
      },
      {
        id: "s1-l4",
        title: "1.4 Xác thực & Phân quyền: JWT, OAuth 2.0, mTLS & Chống IDOR",
        duration: "2.5 giờ",
        tags: ["JWT", "OAuth2", "mTLS", "IDOR"],
        points: [
          "JWT (Access Token sống ngắn 5–15 phút, Refresh Token dùng xin cấp lại) giúp BFF biết ai đang đăng nhập mà không cần hỏi lại DB liên tục.",
          "mTLS (Mutual TLS): xác thực chứng chỉ số 2 chiều giữa 2 server — chuẩn bắt buộc khi ngân hàng nối ví điện tử, đối tác Open Banking, NAPAS.",
          "Phân biệt Authentication (Bạn là ai?) vs Authorization (Bạn có quyền thao tác lên tài khoản/thẻ này không? — chống lỗi bảo mật IDOR)."
        ],
        callout: "Quy tắc vàng cho PRD: `cif` hoặc `user_id` phải trích xuất từ JWT tại BFF/MCS, tuyệt đối không tin `cif` do Mobile App tự gửi lên trong Body."
      }
    ],
    doneCriteria: [
      "Tự mở 1 file Swagger thật và giải thích được Input, Output, và các mã lỗi nghiệp vụ.",
      "Nhìn 1 mã HTTP (401, 403, 409, 422, 504) nói ngay được lỗi nằm ở phía Client hay phía Backend/Core.",
      "Hiểu rõ vì sao phải gửi `Idempotency-Key` và `X-Trace-Id` trong Header."
    ],
    practice: "Vào tab [Phòng Lab Postman & API] ngay trên web này, bắn thử cả 5 API mẫu và cố tình làm sai Token / Body để xem hệ thống phản hồi."
  },
  {
    id: "stage-2",
    number: 2,
    weeks: "Tuần 3 – 4",
    badge: "Công cụ Thực chiến",
    badgeClass: "badge-cyan",
    title: "Giai đoạn 2: Thành thạo Postman, SQL cơ bản & Vẽ Luồng",
    goal: "Tự tay kiểm thử API trên môi trường SIT/UAT, tự soi dữ liệu bằng SQL cơ bản và vẽ được Sequence/State Diagram rõ ràng.",
    lessons: [
      {
        id: "s2-l1",
        title: "2.1 Làm chủ Postman: Collection, Environment & Variables",
        duration: "3 giờ",
        tags: ["Postman", "SIT/UAT", "cURL"],
        points: [
          "Import Swagger/OpenAPI hoặc paste lệnh cURL từ Dev vào Postman trong 10 giây.",
          "Tổ chức Collection theo đúng hành trình khách hàng (01_Login → 02_Get_Account → 03_Transfer → 04_Inquiry).",
          "Dùng Environment Variables (`{{base_url}}`, `{{token}}`, `{{cif}}`) để đổi môi trường SIT ↔ UAT chỉ bằng 1 cú click."
        ],
        callout: "Thủ thuật PO: Nhờ AI viết 3 dòng script nhỏ ở tab Post-response của Postman để mỗi lần bấm Login xong, `{{token}}` tự động lưu lại cho mọi API phía sau."
      },
      {
        id: "s2-l2",
        title: "2.2 Dùng Postman săn Edge-case & Báo Bug chuẩn 'Pro'",
        duration: "2.5 giờ",
        tags: ["Negative Testing", "Idempotency", "Trace ID"],
        points: [
          "Test Negative Cases: truyền số tiền = 0 hoặc âm, bỏ trống trường bắt buộc, gửi sai định dạng ngày, dùng token hết hạn.",
          "Test Bảo mật (IDOR): đăng nhập bằng user A nhưng sửa `account_no` hoặc `card_id` của user B xem MCS có chặn 403 không.",
          "Test chống trùng: gửi cùng 1 `Idempotency-Key` 2 lần liên tiếp xem lần 2 có trả kết quả cũ hay trừ tiền 2 lần.",
          "Khi báo bug cho Dev/QC: luôn gửi kèm `Endpoint + Request JSON + Response Status/Body + X-Trace-Id + Thời điểm bắn`."
        ],
        callout: "Dev cực kỳ quý PO biết gửi kèm `X-Trace-Id` và `cURL` — thời gian tìm bug giảm từ 2 tiếng xuống còn 5 phút!"
      },
      {
        id: "s2-l3",
        title: "2.3 SQL cơ bản cho Tech PO (Chỉ cần Read-only SELECT)",
        duration: "3 giờ",
        tags: ["SQL", "PostgreSQL/Oracle", "ERD"],
        points: [
          "Hiểu cấu trúc Bảng (Table), Khóa chính (Primary Key), Khóa ngoại (Foreign Key), quan hệ 1-N (1 CIF có nhiều Tài khoản/Thẻ) và khái niệm Index.",
          "6 lệnh SQL cần biết: `SELECT`, `WHERE`, `AND/OR`, `ORDER BY`, `JOIN`, `GROUP BY + COUNT/SUM`.",
          "Ứng dụng thực tế: tự soi DB môi trường SIT xem trạng thái giao dịch đang là `PROCESSING`, `PENDING` hay `SUCCESS`, và `t24_ft_ref` đã được lưu chưa."
        ],
        callout: "Mẫu câu SQL PO hay dùng nhất: `SELECT tx_id, status, t24_ft_ref, created_at FROM payment_transactions WHERE cif = '10293847' ORDER BY created_at DESC LIMIT 10;`"
      },
      {
        id: "s2-l4",
        title: "2.4 Vẽ 3 loại Diagram 'vũ khí' của Technical PO",
        duration: "2.5 giờ",
        tags: ["Sequence Diagram", "State Machine", "C4 Model"],
        points: [
          "Sequence Diagram (quan trọng nhất): vẽ luồng gọi tuần tự giữa App → BFF → MCS → BPM/T24/Thẻ, đánh dấu rõ bước nào Sync, bước nào Async, bước nào trả lỗi.",
          "State Machine Diagram: định nghĩa trọn vòng đời trạng thái của 1 giao dịch/hồ sơ và các mũi tên chuyển trạng thái hợp lệ.",
          "Dùng Mermaid hoặc Draw.io nhúng trực tiếp vào Confluence/Jira để cả BA, SA, Dev, QC nhìn chung 1 bức tranh."
        ],
        callout: "Nguyên tắc: Nếu bạn vẽ được Sequence Diagram mà không bị khựng ở bước lỗi/timeout nào, nghĩa là bạn đã thực sự hiểu tính năng đó."
      }
    ],
    doneCriteria: [
      "Tự dựng 1 Postman Collection chạy trọn vẹn tối thiểu 3 API liên tiếp trên môi trường SIT.",
      "Tự viết được 3 câu SQL lọc giao dịch theo CIF, theo trạng thái và đếm số lượng giao dịch lỗi.",
      "Tự vẽ hoàn chỉnh 1 Sequence Diagram và 1 State Diagram cho 1 tính năng thực tế."
    ],
    practice: "Lấy 1 tính năng sắp UAT của team bạn, tự viết bộ 8 test case Postman (3 Happy + 5 Edge-case) và thử chạy trước buổi Demo."
  },
  {
    id: "stage-3",
    number: 3,
    weeks: "Tuần 5 – 8",
    badge: "Kiến trúc Ngân hàng",
    badgeClass: "badge-accent",
    title: "Giai đoạn 3: Kiến trúc Bank (BFF – MCS – BPM – T24 – Thẻ)",
    goal: "Hiểu rành mạch trách nhiệm từng hệ thống trong ngân hàng và làm chủ 5 bài toán System Design sống còn của ngành tài chính.",
    lessons: [
      {
        id: "s3-l1",
        title: "3.1 Phân ranh giới chuẩn giữa 5 hệ thống: BFF, MCS, BPM, T24, Thẻ",
        duration: "3 giờ",
        tags: ["BFF", "MCS", "BPM", "T24", "CMS"],
        points: [
          "BFF: Chỉ lo xác thực phiên, gom/lọc dữ liệu cho vừa màn hình UI từng kênh (Mobile/Web). Không chứa nghiệp vụ lõi.",
          "MCS Tích hợp: Lớp điều phối (Orchestrator) và chuyển đổi giao thức (Adapter), quản lý Idempotency, Saga, Redis, Kafka và DB giao dịch kênh số.",
          "BPM: Động cơ chạy quy trình nhiều bước, phê duyệt Maker-Checker, Human Task, SLA và tra soát. Không dùng cho giao dịch tức thì < 2 giây.",
          "T24 (Core Banking): Sổ cái tài chính gốc (CIF, CASA, Hạch toán Nợ/Có, Hạn mức tín dụng). Bảo vệ T24 khỏi bị gọi thừa.",
          "Hệ thống Thẻ (CMS): Toàn bộ vòng đời thẻ (PAN/CVV/PIN, khóa/mở, hạn mức khả dụng thẻ, dư nợ sao kê, chuyển mạch ISO 8583)."
        ],
        callout: "Câu hỏi kiểm tra nhanh: Khách khóa thẻ tạm thời có cần đi qua T24 và BPM không? → KHÔNG! Đi thẳng App → BFF → MCS → Thẻ (CMS) để chặn trong < 500ms."
      },
      {
        id: "s3-l2",
        title: "3.2 Sync vs Async (Kafka) & Caching (Redis)",
        duration: "2.5 giờ",
        tags: ["Sync/Async", "Kafka", "Redis"],
        points: [
          "Sync (REST/gRPC): Dùng khi khách phải biết kết quả ngay để đi tiếp (trừ tiền, mở khóa thẻ, check số dư).",
          "Async (Kafka / Message Queue): Dùng cho việc chạy ngầm để tăng tốc phản hồi & chống nghẽn (gửi SMS/Push, cộng điểm thưởng, ghi audit log, đẩy dữ liệu sang kho AI).",
          "Redis Cache: Giảm tải cho T24/CMS với dữ liệu ít đổi, nhưng PHẢI quy định rõ TTL và cơ chế xóa cache (Cache Invalidation) ngay khi dữ liệu thay đổi."
        ],
        callout: "Lỗi PO hay gặp: Quên yêu cầu xóa Cache sau khi khách đổi hạn mức/khóa thẻ → App quay lại màn hình chủ vẫn hiển thị trạng thái cũ."
      },
      {
        id: "s3-l3",
        title: "3.3 Bộ 3 sống còn: Idempotency, ACID Transaction & Concurrency Locking",
        duration: "3 giờ",
        tags: ["Idempotency", "ACID", "Locking"],
        points: [
          "Idempotency: Dù cùng 1 request thanh toán gửi lặp 3 lần (do lag mạng/bấm đúp), hệ thống chỉ trừ tiền ĐÚNG 1 LẦN nhờ `idempotency_key`.",
          "ACID trong T24: Bút toán Nợ tài khoản A và Có tài khoản B phải thành công trọn vẹn hoặc hủy toàn bộ — không có chuyện trừ tiền A mà chưa cộng tiền B.",
          "Concurrency / Race Condition: Nếu khách dùng 2 điện thoại rút cùng lúc 10 triệu khi số dư chỉ có 10 triệu → cơ chế Locking đảm bảo chỉ 1 lệnh thành công."
        ],
        callout: "Luôn hỏi SA trong buổi thiết kế: 'Khóa chống trùng đang đặt ở BFF hay MCS, và TTL giữ key là bao lâu?'"
      },
      {
        id: "s3-l4",
        title: "3.4 Distributed Transaction (Saga), Timeout/Pending & T24 COB",
        duration: "3.5 giờ",
        tags: ["Saga", "Timeout", "Reconciliation", "T24 COB"],
        points: [
          "Giao dịch qua 2 hệ thống lõi (T24 trừ tiền → CMS gạch nợ thẻ): Nếu CMS trả lỗi rõ ràng (422) → MCS chạy Saga gọi T24 Reverse hoàn tiền ngay.",
          "Nếu CMS bị 504 Timeout (không biết đã gạch nợ chưa) → TUYỆT ĐỐI KHÔNG tự hoàn tiền mù! Giữ trạng thái `PENDING`, chạy job Inquiry, và đẩy hồ sơ tra soát sang BPM / Đối soát T+1.",
          "Hiểu về T24 COB (Close of Business): Khung giờ cuối ngày T24 chốt sổ, tính lãi và sao lưu — cần chốt rõ với SA xem tính năng của bạn chạy Online 24/7 hay bị hạn chế trong giờ COB."
        ],
        callout: "Hãy mở tab [Mô phỏng Kiến trúc Bank] trên web này và bật chế độ 'Lỗi / Timeout' ở Luồng 1 & Luồng 2 để xem trực quan cơ chế này!"
      }
    ],
    doneCriteria: [
      "Tự phân ranh giới đúng vai trò BFF – MCS – BPM – T24 – Thẻ cho 3 luồng nghiệp vụ bất kỳ.",
      "Giải thích rõ sự khác nhau giữa xử lý lỗi 422 (Auto-Reverse) và lỗi 504 Timeout (Pending + Inquiry + Đối soát).",
      "Biết cách kiểm tra ảnh hưởng của T24 COB và Cache Invalidation trong tài liệu thiết kế."
    ],
    practice: "Chạy hết cả 3 kịch bản (Happy Path + Error Path) trong tab [Mô phỏng Kiến trúc Bank] và ghi chú lại các điểm tương đồng với dự án hiện tại của bạn."
  },
  {
    id: "stage-4",
    number: 4,
    weeks: "Tuần 9 – 13",
    badge: "Nghiệp vụ Sản phẩm Bank",
    badgeClass: "badge-success",
    title: "Giai đoạn 4: Làm chủ Nghiệp vụ các Product cốt lõi trong Ngân hàng",
    goal: "Hiểu bản chất dòng tiền, quy định pháp lý, kế toán Nợ/Có và đối soát của 6 mảng sản phẩm chính — gắn chặt vào hệ thống chạy phía sau.",
    lessons: [
      {
        id: "s4-l1",
        title: "4.1 Onboarding, CIF, eKYC & Xác thực giao dịch (Quy định NHNN)",
        duration: "2.5 giờ",
        tags: ["CIF", "eKYC", "NFC", "Sinh trắc học"],
        points: [
          "CIF là hồ sơ định danh gốc duy nhất trên T24; phải có cơ chế chống trùng CIF (theo CCCD/Passport) để tránh 1 khách hàng có 2 mã CIF.",
          "Luồng eKYC chuẩn: Quét chip NFC CCCD + So khớp khuôn mặt (Liveness) + Kiểm tra Blacklist/AML/Sanction.",
          "Quy định phân loại xác thực giao dịch: Ngưỡng giá trị giao dịch đơn lẻ & tổng giao dịch trong ngày bắt buộc xác thực sinh trắc học (QĐ 2345 / Thông tư NHNN)."
        ],
        callout: "Hầu hết mọi sản phẩm (CASA, Thẻ, Vay) đều phụ thuộc trạng thái KYC của CIF trên T24."
      },
      {
        id: "s4-l2",
        title: "4.2 Tài khoản Thanh toán (CASA) & Hệ sinh thái Thanh toán",
        duration: "3.5 giờ",
        tags: ["CASA", "NAPAS 247", "VietQR", "CITAD"],
        points: [
          "Phân biệt Số dư thực (Ledger Balance) vs Số dư khả dụng (Available Balance = Số dư thực − Tiền đang phong tỏa/Hold).",
          "Phân biệt 3 đường chuyển tiền: Nội bộ (T24 FT), Chuyển nhanh liên ngân hàng NAPAS 247 / VietQR (Real-time, ISO 8583/API), Chuyển thường CITAD (theo phiên, giá trị lớn).",
          "Hạn mức theo gói tài khoản, biểu phí, mã lỗi đặc thù từ NAPAS (sai số tài khoản, ngân hàng thụ hưởng bảo trì, giao dịch timeout cần đối soát)."
        ],
        callout: "Nắm chắc dòng tiền GL trung gian: khi chuyển tiền đi NAPAS, T24 ghi Nợ TK khách hàng và ghi Có TK GL trung gian thanh toán NAPAS."
      },
      {
        id: "s4-l3",
        title: "4.3 Sản phẩm Thẻ (Debit & Credit): Từ Phát hành đến Sao kê & Chargeback",
        duration: "4 giờ",
        tags: ["Credit Card", "Open-to-Buy", "Sao kê", "Chargeback"],
        points: [
          "Thẻ Debit gắn trực tiếp CASA (T24); Thẻ Credit dùng Limit (T24) + Hạn mức khả dụng/Open-to-Buy (CMS).",
          "2 pha của giao dịch quẹt thẻ: Authorization (Tạm giữ/Hold hạn mức tức thì qua ISO 8583) → Clearing & Settlement (Chốt giao dịch thực sau 1–3 ngày qua file đối soát).",
          "Chu kỳ Sao kê Thẻ Tín dụng: Ngày chốt sao kê, Ngày đến hạn, Miễn lãi 45–55 ngày, Thanh toán tối thiểu (2–5%), Thứ tự gạch nợ (Phí → Lãi → Nợ quá hạn → Gốc).",
          "Chuyển đổi trả góp (Installment), Thẻ phụ, Tokenization (Apple Pay/Google Pay), và Quy trình Tra soát/Chargeback qua BPM."
        ],
        callout: "Đọc kỹ tab [Bản đồ Sản phẩm Bank → Thẻ] để xem trọn bộ edge-case về hoàn tiền, hủy giao dịch và thứ tự gạch nợ!"
      },
      {
        id: "s4-l4",
        title: "4.4 Tín dụng / Cho vay (Lending / LOS) & Tiết kiệm (Deposits)",
        duration: "3.5 giờ",
        tags: ["LOS", "BPM", "CIC", "T24 AA/LD"],
        points: [
          "Cho vay (Vay tiêu dùng, Thấu chi, Thế chấp): Khởi tạo hồ sơ → Tra cứu CIC → Chấm điểm & Thẩm định phê duyệt nhiều cấp trên BPM → Ký hợp đồng điện tử → Giải ngân trên T24.",
          "Sau giải ngân: Lịch trả nợ gốc/lãi, Thu nợ tự động (Auto-debit), Trả nợ trước hạn, và 5 Nhóm nợ (từ Nhóm 1 Đủ tiêu chuẩn đến Nhóm 5 Có khả năng mất vốn).",
          "Tiết kiệm Online (Deposits trên T24): Kỳ hạn, Lãi suất, Chỉ thị đáo hạn (tái tục gốc/lãi), Tất toán trước hạn hưởng lãi không kỳ hạn."
        ],
        callout: "Với mảng Tín dụng, BPM là linh hồn của khâu khởi tạo & phê duyệt, còn T24 là linh hồn của khâu giải ngân, tính lãi và quản lý nợ."
      },
      {
        id: "s4-l5",
        title: "4.5 Kế toán Ngân hàng cơ bản (Nợ/Có, GL) & Đối soát T+0 / T+1",
        duration: "3 giờ",
        tags: ["GL Accounting", "Reconciliation", "Ops"],
        points: [
          "Nguyên tắc ghi sổ kép: Mọi giao dịch tài chính đều có ít nhất 1 chân Nợ (Debit) và 1 chân Có (Credit) bằng nhau trên sổ cái T24.",
          "Tài khoản trung gian (Internal GL / Suspense Account): Đóng vai trò 'bến đỗ tạm' giữa T24 với Thẻ (CMS), NAPAS, hoặc Đối tác thu hộ — cuối ngày số dư GL trung gian phải khớp về 0 sau khi đối soát.",
          "Đối soát 2 chiều / 3 chiều (T24 ↔ CMS ↔ MCS ↔ NAPAS): Phát hiện 3 dạng lệch (T24 có – CMS không, CMS có – T24 không, Sai số tiền) và cơ chế đẩy về BPM xử lý hoàn tiền/bù trừ."
        ],
        callout: "PO biết nói chuyện về GL trung gian và file đối soát T+1 sẽ được Kế toán, Vận hành và SA tôn trọng tuyệt đối!"
      }
    ],
    doneCriteria: [
      "Giải thích trôi chảy sự khác biệt giữa Số dư thực vs Số dư khả dụng, và Authorization vs Clearing trong giao dịch thẻ.",
      "Vẽ được bản đồ kết nối Sản phẩm ↔ Hệ thống (BFF/MCS/BPM/T24/CMS) cho ít nhất 2 sản phẩm chính.",
      "Hiểu cách đọc 1 bút toán Nợ/Có cơ bản và quy trình xử lý 3 loại lệch đối soát T+1."
    ],
    practice: "Mở tab [Bản đồ Sản phẩm Bank], chọn đúng 2 dòng sản phẩm liên quan nhất tới công việc của bạn và đối chiếu với tài liệu nghiệp vụ nội bộ."
  },
  {
    id: "stage-5",
    number: 5,
    weeks: "Tuần 14 – 16",
    badge: "AI-Native Tech PO",
    badgeClass: "badge-warning",
    title: "Giai đoạn 5: Nâng cấp thành Tech PO Ngân hàng thời đại AI",
    goal: "Biết thiết kế kiến trúc AI an toàn ghép vào BFF–MCS–BPM–T24–Thẻ, viết AC định lượng (Eval) và tận dụng AI tăng tốc công việc PO.",
    lessons: [
      {
        id: "s5-l1",
        title: "5.1 Chọn đúng loại AI & Ghép AI Gateway vào kiến trúc Bank",
        duration: "2.5 giờ",
        tags: ["Rule vs ML vs GenAI", "AI Gateway", "RAG"],
        points: [
          "Chọn đúng công nghệ: Rule-based (hạch toán, phí, hạn mức) · Traditional ML (chấm điểm tín dụng, chống gian lận real-time qua Kafka) · GenAI/RAG (trợ lý RM/CSKH, tóm tắt hồ sơ BPM) · Agentic AI (tự động hóa đa bước có Human-in-the-loop).",
          "Vị trí trong kiến trúc: App → BFF → MCS → AI Gateway (PII Masking, Guardrails, Rate-limit, Audit Log) → Private LLM / Vector DB.",
          "Phân quyền RBAC trong RAG: Nhân viên cấp nào, khối nào chỉ được truy vấn tài liệu thuộc phạm vi quyền của mình."
        ],
        callout: "Tuyệt đối không cho phép đẩy trực tiếp dữ liệu định danh khách hàng (CCCD, số thẻ, số dư) ra Public LLM bên ngoài."
      },
      {
        id: "s5-l2",
        title: "5.2 Viết PRD, Acceptance Criteria & Eval cho sản phẩm xác suất",
        duration: "2.5 giờ",
        tags: ["Evaluation", "Golden Dataset", "Guardrails"],
        points: [
          "Khác phần mềm truyền thống (đúng/sai tuyệt đối), sản phẩm AI phải nghiệm thu bằng Golden Dataset (50–200 tình huống thực tế do nghiệp vụ thẩm định).",
          "Tiêu chí AC mẫu cho AI: Độ trung thực (Faithfulness >= 95%), Tỷ lệ ảo giác < 2%, Độ trễ phản hồi đầu tiên (TTFT < 1.5s bằng Streaming SSE), Có trích dẫn nguồn văn bản, và Fallback an toàn khi không chắc chắn.",
          "Tính Unit Economics: Chi phí token/hạ tầng trên mỗi phiên chat hoặc mỗi hồ sơ xử lý so với thời gian tiết kiệm được."
        ],
        callout: "Lộ trình triển khai AI ít rủi ro nhất ở ngân hàng: Internal Copilot (nội bộ) → Assisted Workflow (AI soạn, người duyệt trên BPM) → Customer-facing."
      },
      {
        id: "s5-l3",
        title: "5.3 Dùng AI nhân đôi năng suất hằng ngày của Technical PO",
        duration: "2 giờ",
        tags: ["PO Productivity", "Mermaid", "Edge-case"],
        points: [
          "Đọc nhanh tài liệu kỹ thuật: Dán spec API đã ẩn danh để AI tóm tắt trường bắt buộc và sinh danh sách Negative Test Cases cho Postman.",
          "Tăng tốc thiết kế: Mô tả luồng nghiệp vụ để AI dựng nháp Sequence Diagram (Mermaid), State Machine và ma trận phân quyền.",
          "Rà soát PRD tự động: Nhờ AI đóng vai Solution Architect & Risk Officer phản biện xem PRD còn hổng kịch bản Timeout, Idempotency, COB hay PCI-DSS nào không."
        ],
        callout: "Công thức vàng: Hiểu sâu hệ thống (Giai đoạn 1–4) + Đòn bẩy AI (Giai đoạn 5) = Top 5% Technical PO ngành ngân hàng."
      }
    ],
    doneCriteria: [
      "Thiết kế được sơ đồ kiến trúc 1 bài toán AI nội bộ (VD: Trợ lý tra cứu chính sách thẻ hoặc Tóm tắt hồ sơ vay trên BPM) có đủ PII Masking, RBAC và Audit Log.",
      "Viết được bộ Acceptance Criteria định lượng (Eval + Guardrails + Fallback) cho 1 tính năng AI.",
      "Hoàn thành bài kiểm tra 10 câu tình huống thực chiến tại tab [Kiểm tra & Sổ tay PO] đạt >= 80%."
    ],
    practice: "Chọn 1 điểm nghẽn thực tế trong quy trình BPM hoặc CSKH tại ngân hàng bạn và viết 1 trang Product Brief đề xuất giải pháp AI Copilot kèm kế hoạch đo ROI."
  }
];

export const BANKING_PRODUCTS = [
  {
    id: "onboarding",
    icon: "🪪",
    name: "Onboarding, CIF & eKYC",
    tagline: "Cửa ngõ định danh khách hàng, nền tảng cho mọi sản phẩm số",
    systems: ["App", "BFF", "MCS", "BPM", "T24"],
    summary: "Quá trình mở mới khách hàng hoàn toàn trực tuyến: đọc chip NFC CCCD, kiểm tra khuôn mặt sống (Liveness), sàng lọc rửa tiền/danh sách đen (AML/Blacklist), tạo mã khách hàng (CIF) và tài khoản đầu tiên trên T24.",
    businessFlow: [
      "Khách quét chip NFC CCCD & chụp ảnh khuôn mặt (Liveness) trên App.",
      "MCS gọi hệ thống eKYC/BCA xác thực giấy tờ và gọi hệ thống AML kiểm tra danh sách cảnh báo.",
      "MCS kiểm tra trùng lặp CIF trên T24 (Deduplication theo số CCCD/SĐT).",
      "Nếu khớp sạch 100% → mở tự động CIF & TK CASA trên T24; nếu điểm so khớp ở vùng nghi ngờ → đẩy hồ sơ vào BPM cho hậu kiểm viên duyệt.",
      "Thiết lập hạn mức giao dịch theo cấp độ định danh (gắn xác thực sinh trắc học theo quy định NHNN)."
    ],
    systemMapping: [
      "BFF: Nhận ảnh/dữ liệu NFC, quản lý phiên đăng ký từng bước (save draft).",
      "MCS: Điều phối eKYC Vendor, AML, Check trùng CIF và lưu ảnh CCCD vào Object Storage (S3/MinIO).",
      "BPM: Xử lý hồ sơ hậu kiểm (Post-check) hoặc trường hợp nghi ngờ giả mạo.",
      "T24: Tạo bản ghi CIF gốc & tài khoản CASA mặc định."
    ],
    keyTerms: ["CIF (Customer Information File)", "eKYC & NFC Chip Reading", "Liveness / Anti-Spoofing", "AML / Sanction Screening", "Deduplication (Chống trùng CIF)", "Hậu kiểm (Post-check)"],
    edgeCases: [
      "Khách hàng cũ đã mở CIF tại quầy từ 5 năm trước bằng CMND 9 số, nay đăng ký App bằng CCCD 12 số → dễ tạo trùng 2 CIF nếu không đối chiếu chặt.",
      "Đứt mạng ở bước vừa tạo xong CIF trên T24 nhưng chưa kịp tạo User đăng nhập Digital → lần sau khách quay lại phải cho đi tiếp (Resume), không báo lỗi 'CIF đã tồn tại'.",
      "Lưu trữ dữ liệu sinh trắc học & ảnh CCCD phải tuân thủ bảo mật dữ liệu cá nhân (mã hóa at-rest, không log ảnh/CCCD)."
    ]
  },
  {
    id: "casa-payment",
    icon: "💸",
    name: "CASA & Thanh toán (Payments)",
    tagline: "Tài khoản thanh toán, NAPAS 247, VietQR, CITAD & Bill Payment",
    systems: ["App", "BFF", "MCS", "T24", "BPM"],
    summary: "Sản phẩm tạo tần suất sử dụng cao nhất trên App ngân hàng: quản lý tài khoản thanh toán (CASA), chuyển tiền nội bộ, chuyển tiền nhanh 24/7 qua NAPAS/VietQR, thanh toán hóa đơn và nạp tiền ví.",
    businessFlow: [
      "Khách chọn tài khoản nguồn, nhập số tiền & tài khoản thụ hưởng (hoặc quét mã VietQR).",
      "MCS truy vấn tên người nhận (Inquiry) qua T24 (nội bộ) hoặc NAPAS 247 (liên ngân hàng).",
      "Khách xác thực SmartOTP / Sinh trắc học (tùy ngưỡng số tiền đơn lẻ & tổng ngày).",
      "MCS khóa `idempotency_key`, gọi T24 hạch toán Nợ TK khách / Có GL trung gian NAPAS.",
      "MCS gửi lệnh chuyển tiền sang NAPAS; nhận phản hồi thành công → chốt giao dịch & bắn biến động số dư (Async)."
    ],
    systemMapping: [
      "BFF: Hiển thị số dư, gợi ý danh bạ, xác thực OTP/Sinh trắc học.",
      "MCS: Kiểm tra hạn mức ngày, Idempotency (Redis), điều phối T24 ↔ NAPAS/Đối tác Bill, ghi lịch sử giao dịch.",
      "T24: Giữ số dư thực/khả dụng, hạch toán ACID (Funds Transfer - FT), quản lý GL trung gian.",
      "BPM: Tiếp nhận yêu cầu tra soát chuyển nhầm / giao dịch treo NAPAS."
    ],
    keyTerms: ["CASA (Current Account Savings Account)", "Ledger vs Available Balance", "NAPAS 247 / VietQR", "CITAD", "GL Trung gian (Suspense Account)", "Cutoff Time & COB"],
    edgeCases: [
      "T24 đã trừ tiền nhưng NAPAS bị Timeout (mã 68/504): tuyệt đối không hoàn tiền tự động mù — phải treo `PENDING` chờ đối soát T+1 hoặc Inquiry.",
      "Khách bấm xác nhận 2 lần lúc sóng yếu → bắt buộc có `Idempotency-Key` để tránh chuyển tiền đúp.",
      "Giao dịch rơi đúng khung giờ T24 chạy COB hoặc Ngân hàng thụ hưởng đang bảo trì."
    ]
  },
  {
    id: "cards",
    icon: "💳",
    name: "Thẻ Ghi nợ & Thẻ Tín dụng (Cards)",
    tagline: "Phát hành, Hạn mức khả dụng, Sao kê, Trả góp, Khóa/Mở & Chargeback",
    systems: ["App", "BFF", "MCS", "BPM", "T24", "Thẻ"],
    summary: "Hệ sinh thái kết hợp chặt nhất giữa đủ 5 hệ thống: mở thẻ qua BPM, quản trị hạn mức gốc ở T24, vận hành thẻ & sao kê trên CMS (Way4/SmartVista/VisionPLUS) và trải nghiệm số trên App/BFF/MCS.",
    businessFlow: [
      "Phát hành: App → BFF → MCS → BPM duyệt hạn mức → T24 tạo Limit → CMS phát hành thẻ ảo + lệnh in thẻ vật lý.",
      "Chi tiêu: Quẹt POS/Online đi qua Visa/Master/NAPAS → CMS tạm giữ hạn mức (Authorization) → 1–3 ngày sau quyết toán thực (Clearing).",
      "Sao kê & Thanh toán: CMS chốt sao kê hàng tháng, tính dư nợ tối thiểu & lãi/phí; khách trả nợ từ TK CASA (T24 trừ tiền → CMS gạch nợ & khôi phục Open-to-Buy).",
      "Quản lý tự phục vụ: Khóa/Mở thẻ tức thì, đổi PIN, bật/tắt thanh toán online/quốc tế, đăng ký trả góp."
    ],
    systemMapping: [
      "BFF: Gom thông tin thẻ (masked PAN, trạng thái, hạn mức, lịch sử giao dịch) cho màn hình quản lý thẻ.",
      "MCS: Điều phối thanh toán dư nợ (T24 ↔ CMS), khóa/mở thẻ, đăng ký trả góp, bắn Kafka gửi thông báo.",
      "BPM: Luồng phê duyệt mở thẻ/nâng hạn mức, xử lý khiếu nại Chargeback & ngoại lệ đối soát.",
      "T24: Quản lý CIF, Limit tín dụng tổng, tài khoản CASA nguồn để trả nợ thẻ (và Auto-debit).",
      "Thẻ (CMS): Nguồn dữ liệu gốc của PAN/CVV/PIN (HSM), trạng thái thẻ, Open-to-Buy, sao kê, dư nợ."
    ],
    keyTerms: ["Open-to-Buy (Hạn mức khả dụng)", "Auth (Hold) vs Clearing (Posted)", "Statement Date & Due Date", "Minimum Payment (Thanh toán tối thiểu)", "PCI-DSS & PAN Masking", "Chargeback (Tra soát thẻ)"],
    edgeCases: [
      "Phân biệt mã khóa thẻ (`USER_LOCK` cho khách tự mở lại vs `FRAUD_LOCK` / `OVERDUE_LOCK` bắt buộc chặn mở trên App).",
      "Khách quẹt thẻ bằng ngoại tệ (USD/JPY): số tiền lúc Hold (Authorization) và số tiền lúc chốt (Clearing) có thể lệch nhau do chênh lệch tỷ giá + phí chuyển đổi ngoại tệ.",
      "Thứ tự gạch nợ khi khách chỉ trả một phần dư nợ và xử lý khi khách thanh toán vượt dư nợ (Credit Balance)."
    ]
  },
  {
    id: "lending",
    icon: "🏠",
    name: "Tín dụng & Cho vay (Lending / LOS)",
    tagline: "Khởi tạo khoản vay trên BPM, CIC, Giải ngân & Thu nợ trên T24",
    systems: ["App", "BFF", "MCS", "BPM", "T24"],
    summary: "Bao gồm vay tiêu dùng tín chấp, thấu chi online, vay cầm cố sổ tiết kiệm và vay thế chấp. BPM đóng vai trò trung tâm quản lý luồng thẩm định phức tạp, còn T24 quản lý giải ngân, tính lãi và phân nhóm nợ.",
    businessFlow: [
      "Khách đăng ký khoản vay trên App (hoặc RM nhập hồ sơ trên cổng bán hàng).",
      "MCS khởi tạo hồ sơ vay trên BPM (LOS); BPM gọi tra cứu lịch sử tín dụng CIC và chạy Scorecard chấm điểm.",
      "Hồ sơ đi qua luồng phê duyệt tự động hoặc Maker–Checker (Chuyên viên thẩm định → Cấp phê duyệt theo thẩm quyền).",
      "Khách ký hợp đồng điện tử (e-Sign / OTP); nếu vay cầm cố sổ tiết kiệm → T24 phong tỏa sổ tiết kiệm làm tài sản đảm bảo.",
      "MCS gọi T24 tạo hợp đồng vay (AA/LD) và giải ngân tiền vào tài khoản CASA của khách."
    ],
    systemMapping: [
      "BFF: Trải nghiệm tính lịch trả nợ mô phỏng (Loan Calculator), nộp hồ sơ, ký hợp đồng số.",
      "MCS: Kết nối CIC, e-Sign, thẩm định tài sản, đẩy dữ liệu qua lại giữa BPM và T24.",
      "BPM: Trái tim của LOS — chạy Rule Engine, phân cấp thẩm quyền duyệt, theo dõi SLA, lưu hồ sơ pháp lý.",
      "T24: Tạo hợp đồng vay (AA/LD), giải ngân, tính lãi hàng ngày lúc COB, thu nợ tự động và chuyển nhóm nợ (1–5)."
    ],
    keyTerms: ["LOS (Loan Origination System)", "CIC (Trung tâm Thông tin Tín dụng)", "Maker – Checker", "Tài sản đảm bảo (Collateral)", "Auto-debit (Thu nợ tự động)", "Nhóm nợ 1–5 (NPL)"],
    edgeCases: [
      "Hồ sơ đã duyệt trên BPM quá thời hạn hiệu lực (VD: quá 30 ngày khách chưa ký nhận nợ) → phải tự động hết hạn (Expire), không cho giải ngân.",
      "Khách tất toán trước hạn đúng ngày đến kỳ trả nợ hoặc đúng giờ COB của T24 → dễ lệch tính toán lãi/phí phạt.",
      "Giải ngân xong nhưng tài khoản CASA đích bị phong tỏa → phải chặn kiểm tra điều kiện tài khoản trước khi tạo hợp đồng vay."
    ]
  },
  {
    id: "deposits",
    icon: "🏦",
    name: "Tiết kiệm & Tiền gửi (Deposits)",
    tagline: "Mở sổ online, Kỳ hạn, Đáo hạn tự động & Tất toán trước hạn",
    systems: ["App", "BFF", "MCS", "T24"],
    summary: "Sản phẩm huy động vốn cốt lõi trên kênh số: khách chuyển tiền từ CASA sang mở tài khoản tiết kiệm có kỳ hạn hoặc tích lũy định kỳ trực tiếp trên T24 với lãi suất ưu đãi hơn tại quầy.",
    businessFlow: [
      "Khách chọn kỳ hạn (1, 3, 6, 12 tháng), số tiền gửi và chỉ thị đáo hạn (Tái tục gốc + lãi / Tái tục gốc, lãi về CASA / Tất toán toàn bộ).",
      "MCS kiểm tra số tiền gửi tối thiểu, kiểm tra nguồn CASA trên T24.",
      "T24 trích tiền từ CASA mở hợp đồng Tiền gửi có kỳ hạn (AZ/AA Deposit) và trả về mã sổ tiết kiệm.",
      "Đến ngày đáo hạn, tiến trình COB của T24 tự động chạy tính lãi và thực hiện đúng chỉ thị đáo hạn đã đăng ký."
    ],
    systemMapping: [
      "BFF: Hiển thị bảng lãi suất, công cụ ước tính tiền lãi nhận được, danh sách sổ tiết kiệm.",
      "MCS: Đọc bảng lãi suất (có cache Redis), gọi T24 mở sổ/tất toán, tạo chứng chỉ tiền gửi PDF lưu S3.",
      "T24: Lưu trữ hợp đồng tiền gửi, cộng dồn lãi dự chi hàng ngày, xử lý đáo hạn & tất toán trước hạn."
    ],
    keyTerms: ["Kỳ hạn (Tenor)", "Chỉ thị đáo hạn (Rollover Instruction)", "Lãi suất không kỳ hạn (KKH)", "Tất toán trước hạn (Early Redemption)", "Phong tỏa sổ (Pledge / Lien)"],
    edgeCases: [
      "Sổ tiết kiệm đang được cầm cố/phong tỏa để bảo lãnh khoản vay hoặc mở thẻ tín dụng → PHẢI chặn không cho khách tự tất toán trên App!",
      "Ngày đáo hạn rơi vào Thứ 7 / Chủ nhật / Ngày lễ → chốt rõ quy tắc tính lãi cho những ngày nghỉ và ngày tiền về tài khoản.",
      "Thay đổi bảng lãi suất giữa ngày: giao dịch đang ở màn hình xác nhận áp dụng lãi suất cũ hay mới?"
    ]
  },
  {
    id: "reconciliation",
    icon: "⚖️",
    name: "Kế toán GL & Đối soát (Reconciliation)",
    tagline: "Xương sống giữ an toàn dòng tiền giữa T24, Thẻ, MCS và Đối tác",
    systems: ["MCS", "BPM", "T24", "Thẻ"],
    summary: "Mọi tính năng tài chính dù đẹp đến đâu đều không thể lên Production nếu thiếu thiết kế hạch toán Nợ/Có và quy trình đối soát cuối ngày (T+0/T+1) để phát hiện & xử lý giao dịch lệch.",
    businessFlow: [
      "Mỗi giao dịch thanh toán đều ghi nhận cặp mã tham chiếu chung (`tx_id` ↔ `t24_ft_ref` ↔ `cms_ref`/`napas_ref`).",
      "Cuối ngày (hoặc theo phiên T+0), các hệ thống xuất file giao dịch (Batch SFTP/Data Pipeline) về hệ thống Đối soát.",
      "Hệ thống tự động khớp 2 chiều / 3 chiều (T24 ↔ CMS ↔ MCS ↔ NAPAS).",
      "Các giao dịch khớp (Matched) → Kế toán chốt số dư tài khoản GL trung gian về 0.",
      "Các giao dịch lệch (Unmatched) → Tự động mở hồ sơ tra soát trên BPM để Vận hành hoàn tiền hoặc hạch toán bù."
    ],
    systemMapping: [
      "MCS: Lưu bản ghi gốc đầy đủ mọi mã tham chiếu chéo để làm cầu nối đối soát.",
      "T24: Xuất báo cáo bút toán FT và số dư các tài khoản GL trung gian cuối ngày.",
      "Thẻ (CMS): Xuất file giao dịch thanh toán & quyết toán Clearing với Visa/Master/NAPAS.",
      "BPM: Quản lý quy trình xử lý ngoại lệ (Exception/Dispute) có Maker–Checker và SLA hoàn tiền."
    ],
    keyTerms: ["Nợ / Có (Debit / Credit)", "GL Trung gian (Internal/Suspense GL)", "Đối soát 2 chiều / 3 chiều", "T+0 / T+1 Settlement", "Giao dịch lệch (Discrepancy)", "Hạch toán bù / Đảo bút toán (Reverse)"],
    edgeCases: [
      "Lệch múi giờ cắt ngày (Cut-off time): T24 cắt sổ lúc 23:00 nhưng CMS/NAPAS cắt sổ lúc 00:00 → giao dịch lúc 23:30 xuất hiện ở file ngày hôm nay bên này nhưng ngày mai bên kia (Timing Difference).",
      "Thiếu mã tham chiếu chung (Correlation Ref) giữa T24 và CMS khiến Vận hành không thể đối soát tự động mà phải dò bằng tay bằng Excel.",
      "Quên định nghĩa tài khoản GL hạch toán phí/VAT khi thiết kế tính năng mới."
    ]
  }
];

export const PO_QUIZZES = [
  {
    q: "Khách hàng thanh toán dư nợ thẻ 5 triệu: T24 đã trừ tiền thành công, nhưng MCS gọi sang Hệ thống Thẻ (CMS) bị 504 Gateway Timeout. Tech PO cần yêu cầu hệ thống xử lý thế nào?",
    options: [
      "Gọi ngay T24 Reverse hoàn tiền 5 triệu cho khách và báo 'Thanh toán thất bại'.",
      "Giữ trạng thái PENDING, KHÔNG tự hoàn tiền mù; chạy Inquiry kiểm tra CMS và đẩy đối soát/BPM nếu vẫn chưa rõ kết quả.",
      "Tự động gọi lại API gạch nợ sang CMS 5 lần liên tiếp ngay lập tức.",
      "Xóa bản ghi giao dịch trong DB của MCS để khách thao tác lại từ đầu."
    ],
    answer: 1,
    explain: "504 Timeout nghĩa là không biết CMS đã nhận và gạch nợ hay chưa. Nếu hoàn tiền mù, khách có nguy cơ vừa được giảm nợ thẻ vừa nhận lại 5 triệu! Phải treo PENDING, Inquiry xác minh (hoặc đối soát T+1), và hiển thị UI 'Giao dịch đang xử lý'."
  },
  {
    q: "Trong Postman, khi bạn test API đổi trạng thái thẻ `PATCH /bff/v1/cards/{card_id}/lock`, bạn dùng JWT của User A nhưng đổi `{card_id}` sang ID thẻ của User B mà hệ thống vẫn trả `200 OK`. Đây là lỗi gì và mã chuẩn phải trả là gì?",
    options: [
      "Lỗi Timeout — cần trả 504.",
      "Lỗi phân quyền truy cập (IDOR) — BFF/MCS phải chặn và trả 403 Forbidden (hoặc 404).",
      "Lỗi trùng giao dịch — cần trả 409 Conflict.",
      "Không phải lỗi vì Mobile App không bao giờ hiển thị thẻ của User B."
    ],
    answer: 1,
    explain: "Đây là lỗ hổng IDOR (Insecure Direct Object Reference) cực kỳ nghiêm trọng. Kẻ tấn công không cần dùng UI App mà gọi thẳng API bằng Postman/script. Backend BẮT BUỘC đối chiếu chủ sở hữu `cif` từ JWT với `card_id` và trả 403/404."
  },
  {
    q: "Tính năng 'Khóa thẻ tạm thời khi khách rơi ví' nên thiết kế luồng đi qua các hệ thống nào để tối ưu tốc độ (< 1 giây) và đúng trách nhiệm?",
    options: [
      "App → BFF → MCS → BPM (chờ nhân viên duyệt) → T24 → Thẻ (CMS).",
      "App → BFF → T24 → Thẻ (CMS).",
      "App → BFF → MCS → Thẻ (CMS) (Sync); sau đó MCS bắn sự kiện gửi SMS/Push và xóa Cache (Async).",
      "App gọi trực tiếp sang Hệ thống Thẻ (CMS) để bỏ qua BFF và MCS."
    ],
    answer: 2,
    explain: "Khóa thẻ là trạng thái thuộc Hệ thống Thẻ (CMS), không cần qua BPM hay T24. Đi qua BFF → MCS → CMS đảm bảo bảo mật & tốc độ tức thì, còn thông báo SMS/Push chạy Async qua Kafka để không làm chậm trải nghiệm khách hàng."
  },
  {
    q: "Khách bấm nút 'Chuyển tiền' lúc mạng 4G yếu, App tưởng chưa gửi được nên tự gửi lại request lần 2. Cơ chế kỹ thuật nào giúp hệ thống KHÔNG trừ tiền 2 lần?",
    options: [
      "Dùng phương thức HTTP GET thay cho POST.",
      "Tăng thời gian Timeout của API lên 120 giây.",
      "Dùng Idempotency-Key gắn cho mỗi lần khởi tạo giao dịch và kiểm tra khóa trùng tại MCS/Redis.",
      "Chuyển toàn bộ luồng chuyển tiền sang chạy qua BPM."
    ],
    answer: 2,
    explain: "Idempotency-Key đảm bảo cùng một ý định giao dịch dù bị gửi lặp nhiều lần do mạng chập chờn vẫn chỉ được thực thi đúng 1 lần; các lần gọi lặp sau sẽ nhận lại kết quả của lần đầu."
  },
  {
    q: "Vì sao các kỹ sư SA thường khuyên Tech PO KHÔNG nên để tính năng hiển thị màn hình Trang chủ App gọi thẳng xuống T24 mỗi lần khách mở App?",
    options: [
      "Vì T24 không có API đọc dữ liệu.",
      "Vì T24 là Core Banking có giới hạn chịu tải (throughput), chi phí scale cao và có khung giờ chạy COB; gọi quá nhiều truy vấn đọc thừa dễ làm nghẽn giao dịch tài chính.",
      "Vì T24 chỉ lưu thông tin thẻ, không lưu tài khoản thanh toán.",
      "Vì BFF chỉ kết nối được với BPM."
    ],
    answer: 1,
    explain: "T24 là trái tim hạch toán của ngân hàng. Với dữ liệu ít thay đổi (hồ sơ, danh sách sản phẩm, biểu phí), cần dùng Cache (Redis) hoặc Read-Replica tại lớp MCS để bảo vệ hiệu năng cho T24."
  },
  {
    q: "Trong nghiệp vụ Thẻ Tín dụng, tại sao một giao dịch quẹt thẻ online bằng USD lại có thể hiển thị số tiền VND hơi khác nhau giữa lúc vừa quẹt xong và lúc lên sao kê 2 ngày sau?",
    options: [
      "Do lỗi cộng sai của Hệ thống Thẻ (CMS).",
      "Do giao dịch thẻ có 2 pha: Authorization (tạm giữ theo tỷ giá lúc quẹt) và Clearing/Settlement (quyết toán thực sau 1–3 ngày theo tỷ giá ngày chốt của Visa/Mastercard).",
      "Do T24 tự động thu thêm tiền lãi.",
      "Do khách bấm nút thanh toán 2 lần."
    ],
    answer: 1,
    explain: "Giao dịch thẻ quốc tế luôn tách pha Authorization (Hold tạm) và Clearing (Posted thực). PO cần nắm rõ điều này để thiết kế UI giải thích rõ cho khách hàng (trạng thái 'Đang chờ xử lý' vs 'Đã lên sao kê') và giảm cuộc gọi lên tổng đài."
  },
  {
    q: "Trong kiến trúc BFF – MCS – BPM – T24 – Thẻ, hệ thống nào phù hợp nhất để chạy quy trình 'Thẩm định & Phê duyệt nâng hạn mức thẻ tín dụng có nhiều cấp duyệt và SLA 4 giờ'?",
    options: [
      "BFF (Backend for Frontend).",
      "Redis Cache.",
      "BPM (Business Process Management).",
      "API Gateway."
    ],
    answer: 2,
    explain: "BPM sinh ra cho các quy trình dài hơi (Long-running Workflow), có rẽ nhánh theo Rule Engine, giao việc cho người duyệt (Human Task / Maker-Checker), theo dõi SLA và lưu vết phê duyệt (Audit Trail)."
  },
  {
    q: "Khi khách hàng khóa thẻ xong trên App, CMS báo 200 OK, nhưng khách quay về trang chủ App vẫn thấy thẻ hiển thị 'Đang hoạt động' trong 5 phút tiếp theo. Nguyên nhân kỹ thuật khả dĩ nhất là gì?",
    options: [
      "T24 đang chạy COB.",
      "BFF/MCS đang đọc danh sách thẻ từ Redis Cache nhưng quên xóa/cập nhật Cache (Cache Invalidation) ngay sau khi khóa thẻ thành công.",
      "Khách chưa xác thực eKYC.",
      "API thiếu trường Idempotency-Key."
    ],
    answer: 1,
    explain: "Đây là lỗi kinh điển về Cache Invalidation! Khi thiết kế tính năng có dùng Cache, PO luôn phải ghi trong AC: mọi thao tác cập nhật trạng thái phải đồng bộ xóa hoặc làm mới cache ngay lập tức."
  },
  {
    q: "Một cuốn sổ tiết kiệm online của khách đang được cầm cố làm tài sản đảm bảo cho thẻ tín dụng. Tech PO cần chốt ràng buộc nghiệp vụ nào cho tính năng 'Tất toán sổ tiết kiệm online'?",
    options: [
      "Cho phép tất toán bình thường rồi trừ nợ sau.",
      "Kiểm tra trạng thái phong tỏa (Pledge/Lien) trên T24; nếu đang cầm cố thì CHẶN tất toán trên App và hiển thị rõ lý do.",
      "Chỉ cần kiểm tra trên Hệ thống Thẻ (CMS), không cần hỏi T24.",
      "Cho khách tất toán 50% giá trị sổ."
    ],
    answer: 1,
    explain: "Sổ tiết kiệm đang phong tỏa là tài sản bảo đảm rủi ro cho ngân hàng. MCS/T24 phải chặn tất toán sớm và trả mã lỗi nghiệp vụ rõ (422) để UI giải thích chính xác cho khách hàng."
  },
  {
    q: "Khi đưa tính năng AI Trợ lý tra cứu chính sách & hồ sơ nội bộ (RAG) vào ngân hàng, 3 yêu cầu sống còn nào Tech PO phải đưa vào thiết kế ngay từ đầu?",
    options: [
      "Dùng model mạnh nhất trên Internet và đẩy thẳng toàn bộ dữ liệu khách hàng lên để AI học.",
      "PII Masking / Bảo vệ dữ liệu nội bộ, Phân quyền truy cập tài liệu theo vai trò (RBAC), và bộ Eval (Golden Dataset) + Guardrails chống ảo giác kèm trích dẫn nguồn.",
      "Bỏ qua Audit Log để AI trả lời nhanh hơn.",
      "Chỉ cần test thủ công 3 câu hỏi trước khi đưa lên Production."
    ],
    answer: 1,
    explain: "Trong ngân hàng, AI phải tuân thủ bảo mật dữ liệu (không rò rỉ PII), phân quyền chặt (RBAC), lưu Audit Trail và được đánh giá định lượng bằng Golden Dataset + Guardrails thay vì cảm tính."
  }
];

export const GLOSSARY_TERMS = [
  { term: "BFF (Backend for Frontend)", cat: "Kiến trúc", desc: "Lớp backend phục vụ riêng từng giao diện (Mobile/Web): xác thực phiên, gom dữ liệu từ nhiều MCS và định dạng JSON gọn cho UI." },
  { term: "MCS Tích hợp", cat: "Kiến trúc", desc: "Lớp Microservices điều phối nghiệp vụ & chuyển đổi giao thức giữa BFF với các hệ thống lõi (T24, BPM, Thẻ, đối tác)." },
  { term: "Temenos T24", cat: "Core Banking", desc: "Hệ thống Core Banking sổ cái lõi quản lý CIF, tài khoản CASA, tiền gửi, khoản vay, hạn mức và hạch toán Nợ/Có chuẩn ACID." },
  { term: "BPM (Business Process Management)", cat: "Kiến trúc", desc: "Động cơ quản lý quy trình nghiệp vụ nhiều bước, phân cấp phê duyệt (Maker-Checker), Human Task, SLA và xử lý tra soát." },
  { term: "CMS (Card Management System)", cat: "Thẻ", desc: "Hệ thống quản lý thẻ chuyên dụng (như Way4, SmartVista, VisionPLUS): phát hành, PIN/HSM, khóa/mở, dư nợ sao kê, chuyển mạch." },
  { term: "Idempotency Key", cat: "API & System", desc: "Mã định danh duy nhất cho 1 ý định giao dịch giúp chống thực thi lặp (chống trừ tiền 2 lần) khi mạng lag hoặc khách bấm đúp." },
  { term: "ACID Transaction", cat: "Database", desc: "Tính toàn vẹn của giao dịch DB (Atomicity, Consistency, Isolation, Durability): hoặc thành công trọn vẹn Nợ/Có, hoặc hủy toàn bộ." },
  { term: "Saga Pattern / Reverse", cat: "API & System", desc: "Cơ chế xử lý giao dịch phân tán qua nhiều hệ thống: nếu bước sau lỗi chắc chắn, hệ thống chạy giao dịch bù trừ (đảo bút toán) cho bước trước." },
  { term: "T24 COB (Close of Business)", cat: "Core Banking", desc: "Tiến trình khóa sổ cuối ngày của T24 để tính lãi dự thu/dự chi, đáo hạn sổ, chạy báo cáo kế toán." },
  { term: "CIF (Customer Information File)", cat: "Nghiệp vụ", desc: "Mã định danh gốc duy nhất đại diện cho một khách hàng tại ngân hàng trên Core Banking." },
  { term: "CASA", cat: "Nghiệp vụ", desc: "Tài khoản thanh toán không kỳ hạn (Current Account / Savings Account) dùng cho giao dịch hằng ngày." },
  { term: "Ledger vs Available Balance", cat: "Nghiệp vụ", desc: "Số dư thực trên sổ sách so với Số dư khả dụng khách được phép tiêu (đã trừ khoản đang bị phong tỏa/tạm giữ)." },
  { term: "Open-to-Buy (OTB)", cat: "Thẻ", desc: "Hạn mức khả dụng còn lại mà chủ thẻ tín dụng có thể chi tiêu tại thời điểm hiện tại." },
  { term: "Authorization vs Clearing", cat: "Thẻ", desc: "2 pha giao dịch thẻ: Authorization tạm giữ hạn mức tức thì khi quẹt; Clearing chốt hạch toán thực sau 1–3 ngày." },
  { term: "ISO 8583", cat: "Giao thức", desc: "Chuẩn bản tin tài chính quốc tế dùng trong giao dịch thẻ, ATM, POS và chuyển mạch NAPAS/Visa/Mastercard." },
  { term: "GL Trung gian (Suspense GL)", cat: "Kế toán", desc: "Tài khoản kế toán nội bộ giữ tiền tạm giữa T24 và hệ thống ngoài (CMS, NAPAS) trước khi đối soát chốt số." },
  { term: "Reconciliation (Đối soát T+1)", cat: "Vận hành", desc: "Quá trình so khớp dữ liệu giao dịch giữa 2–3 hệ thống cuối ngày để phát hiện giao dịch lệch và hoàn tiền/bù trừ." },
  { term: "JWT & OAuth 2.0", cat: "Bảo mật", desc: "Chuẩn cấp phát và xác thực phiên đăng nhập bằng token có chữ ký số (Access Token / Refresh Token)." },
  { term: "mTLS (Mutual TLS)", cat: "Bảo mật", desc: "Xác thực bảo mật 2 chiều bằng chứng chỉ số giữa máy chủ ngân hàng và máy chủ đối tác." },
  { term: "IDOR", cat: "Bảo mật", desc: "Lỗi bảo mật khi hệ thống không kiểm tra quyền sở hữu đối tượng, cho phép user A sửa ID để xem/tác động tài khoản của user B." },
  { term: "PCI-DSS", cat: "Bảo mật", desc: "Tiêu chuẩn bảo mật dữ liệu ngành thẻ thanh toán (bắt buộc mã hóa/masking PAN, cấm lưu CVV)." },
  { term: "Kafka (Event Streaming)", cat: "Kiến trúc", desc: "Hệ thống truyền thông điệp bất đồng bộ tốc độ cao dùng cho thông báo, audit log, phát hiện gian lận và đẩy dữ liệu sang kho AI." },
  { term: "RAG (Retrieval-Augmented Generation)", cat: "AI", desc: "Kiến trúc kết hợp tìm kiếm tài liệu nội bộ (Vector DB) với LLM để trả lời chính xác, có trích dẫn và giảm ảo giác." },
  { term: "Guardrails & Eval", cat: "AI", desc: "Lớp kiểm soát đầu vào/đầu ra của AI (chặn lộ PII, chặn trả lời sai phạm) và bộ dữ liệu chuẩn đo lường chất lượng AI." }
];

export const SA_REVIEW_CHECKLIST = [
  "Ranh giới hệ thống: Đã phân rõ phần nào ở BFF, MCS, BPM, T24, Thẻ (không nhồi nghiệp vụ lõi vào BFF)?",
  "Bảo mật & IDOR: `cif` / `user_id` lấy từ JWT server-side, đã kiểm tra quyền sở hữu tài khoản/thẻ ở mọi API?",
  "Chống giao dịch trùng: Đã thiết kế `Idempotency-Key` từ App → BFF → MCS và quy định TTL khóa trùng?",
  "Kịch bản 504 Timeout: Đã tách rõ lỗi chắc chắn (Auto-Reverse) vs Timeout (treo PENDING + Inquiry + Đối soát)?",
  "Vòng đời trạng thái (State Machine): Đã liệt kê đủ các trạng thái giao dịch và thông điệp hiển thị cho khách (đặc biệt trạng thái PENDING)?",
  "Sync vs Async: Các tác vụ phụ (SMS, Push, Email, Audit Log, Loyalty) đã đẩy sang Kafka Async chưa?",
  "Cache Invalidation: Nếu có dùng Redis cache (số dư, trạng thái thẻ, hạn mức), đã xóa/cập nhật cache ngay khi dữ liệu đổi?",
  "Ảnh hưởng T24 COB: Tính năng có chạy được trong khung giờ T24 chạy Close of Business cuối ngày không?",
  "Mã tham chiếu đối soát: Đã lưu xuyên suốt `trace_id`, `tx_id`, `t24_ft_ref`, `cms_ref` để đối soát T+1?",
  "Kế toán & Phí: Đã chốt tài khoản GL trung gian, biểu phí, VAT và trường hợp hoàn phí nếu đảo giao dịch?",
  "Xác thực NHNN & PCI-DSS: Đã áp đúng ngưỡng SmartOTP/Sinh trắc học và masking số thẻ (PAN)/PII trong log?",
  "Vận hành ngoại lệ: Nếu hệ thống con chết giữa chừng, Vận hành có màn hình/task trên BPM để xử lý hay phải nhờ IT sửa DB?"
];
