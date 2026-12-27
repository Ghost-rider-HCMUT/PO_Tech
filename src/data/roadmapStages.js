/* ==========================================================================
   BankTech PO Academy — Visual, Analogy-Driven Lessons (20 Lessons / 5 Stages)
   Designed for effortless understanding:
   - tldr: Hiểu cốt lõi trong 5 giây
   - analogy: Ví dụ đời thường dễ nhớ
   - visual: Sơ đồ luồng / Thẻ so sánh / So sánh 2 cột / Code có chú thích tiếng Việt
   - bankExample: Tình huống thực tế tại ngân hàng
   - poQuestions: Câu hỏi PO mang thẳng vào họp với SA / Dev / BA
   ========================================================================== */

export const ROADMAP_STAGES = [
  /* ========================================================================
     GIAI ĐOẠN 1: NỀN TẢNG API & WEB
     ======================================================================== */
  {
    id: "stage-1",
    number: 1,
    weeks: "Tuần 1 – 2",
    badge: "Nền tảng IT & API",
    badgeClass: "badge-primary",
    title: "Giai đoạn 1: Hiểu bản chất API, Web & Dữ liệu",
    goal: "Hết ngợp trước thuật ngữ kỹ thuật: nhìn vào 1 API hiểu ngay nó đi qua đâu, gửi gì, trả gì và lỗi do ai.",
    lessons: [
      {
        id: "s1-l1",
        title: "1.1 Client – Server & Các lớp cửa bảo vệ trong Ngân hàng",
        duration: "10 phút đọc",
        tags: ["HTTP/HTTPS", "DMZ", "Firewall"],
        tldr: "App điện thoại KHÔNG BAO GIỜ chạm thẳng vào kho tiền (T24). Mọi yêu cầu phải đi qua nhiều lớp cửa kiểm soát an ninh từ ngoài vào trong.",
        analogy: {
          title: "Hình dung như khi bạn vào Ngân hàng rút tiền",
          text: "Bạn đứng ngoài đường (Internet) → đi qua cửa bảo vệ kiểm tra an ninh (Firewall / DMZ) → gặp giao dịch viên quầy tiếp đón (BFF) → giao dịch viên gọi bộ phận xử lý nghiệp vụ bên trong (MCS) → mới được mở cửa vào kho tiền trung tâm (T24)."
        },
        visual: {
          type: "flow",
          title: "Đường đi của 1 cú chạm trên App ngân hàng",
          steps: [
            { label: "Mobile App", sub: "Khách bấm nút", tone: "primary" },
            { label: "Firewall / DMZ", sub: "Chặn tấn công", tone: "warning" },
            { label: "BFF", sub: "Quầy tiếp đón", tone: "cyan" },
            { label: "MCS Tích hợp", sub: "Điều phối luồng", tone: "accent" },
            { label: "T24 / Thẻ", sub: "Kho dữ liệu gốc", tone: "success" }
          ]
        },
        bankExample: "Khi Dev nói 'chưa mở firewall port từ DMZ vào Core', hiểu đơn giản là: cửa nối giữa phòng giao dịch viên (BFF) và phòng nghiệp vụ bên trong (MCS/T24) chưa được bộ phận An ninh thông tin (InfoSec) cấp chìa khóa — bạn phải giục xin mở sớm trước ngày UAT!",
        poQuestions: [
          "Tính năng này cần mở kết nối Firewall mới giữa vùng mạng nào với vùng nào không? Mất mấy ngày xin duyệt InfoSec?",
          "Dữ liệu nhạy cảm đi qua mạng đã mã hóa HTTPS (TLS 1.3) toàn tuyến chưa?"
        ]
      },
      {
        id: "s1-l2",
        title: "1.2 RESTful API là gì? Đọc vị Method & Mã lỗi HTTP",
        duration: "12 phút đọc",
        tags: ["REST API", "GET/POST/PATCH", "2xx/4xx/5xx"],
        tldr: "API giống như một tờ 'Phiếu gọi món' có quy chuẩn rõ ràng giữa App và Server để hai bên hiểu nhau không cần đoán.",
        analogy: {
          title: "Cấu trúc 1 API = 1 Tờ phiếu gọi món nhà hàng",
          text: "• Method (GET/POST/PATCH) = Hành động (Xem menu / Gọi món mới / Đổi ít đá)\n• Header = Thẻ thành viên VIP (JWT Token) & Mã phiếu chống đặt nhầm 2 lần (Idempotency-Key)\n• Body (JSON) = Chi tiết món bạn đặt (số tiền, số thẻ)\n• Status Code = Câu trả lời của bếp (200 xong rồi, 400 ghi sai, 504 bếp im re!)."
        },
        visual: {
          type: "grid",
          title: "3 nhóm Mã trạng thái (HTTP Status Code) PO bắt buộc thuộc",
          items: [
            {
              badge: "2xx · Xanh lá",
              tone: "success",
              title: "Thành công / Đã tiếp nhận",
              desc: "• 200 OK: Xong ngay lập tức.\n• 201 Created: Tạo mới thành công.\n• 202 Accepted: Đã nhận hồ sơ đẩy vào BPM chạy ngầm."
            },
            {
              badge: "4xx · Vàng cam",
              tone: "warning",
              title: "Lỗi đầu vào / Quyền / Luật",
              desc: "• 400: Sai định dạng.\n• 401: Chưa đăng nhập / Hết hạn Token.\n• 403: Không có quyền (IDOR / Khóa rủi ro).\n• 409: Trùng hồ sơ · 422: Không đủ tiền."
            },
            {
              badge: "5xx · Đỏ",
              tone: "error",
              title: "Lỗi hệ thống / Treo mạng",
              desc: "• 500: Lỗi code server.\n• 503: Hệ thống bảo trì / T24 COB.\n• 504 Timeout: Nguy hiểm nhất — KHÔNG BIẾT tiền đã trừ hay chưa!"
            }
          ]
        },
        bankExample: "Khách thanh toán dư nợ thẻ bị báo 422 nghĩa là số dư không đủ (lỗi luật nghiệp vụ — dừng gọn). Nhưng nếu bị 504 Timeout thì hệ thống KHÔNG ĐƯỢC báo thất bại ngay mà phải treo 'Đang xử lý' để kiểm tra lại!",
        poQuestions: [
          "API này dùng Method gì (GET đọc dữ liệu, POST tạo giao dịch, hay PATCH sửa 1 trạng thái)?",
          "Đã có bảng ánh xạ (Error Mapping) từ mã lỗi 4xx/5xx sang câu thông báo tiếng Việt thân thiện cho khách chưa?"
        ]
      },
      {
        id: "s1-l3",
        title: "1.3 Đọc nhanh JSON & Tài liệu Swagger không bị hoa mắt",
        duration: "10 phút đọc",
        tags: ["JSON", "Swagger", "OpenAPI"],
        tldr: "JSON chỉ là cách viết dữ liệu theo từng cặp 'Tên trường : Giá trị'. Còn Swagger là cuốn 'Menu API' liệt kê sẵn mọi món Backend đang có.",
        analogy: {
          title: "JSON giống như một tờ khai thông tin khách hàng",
          text: "Thay vì viết thành đoạn văn dài, máy tính thích viết theo từng dòng gọn gàng trong ngoặc nhọn { }: tên trường bên trái, giá trị bên phải. Dấu ngoặc vuông [ ] nghĩa là một danh sách nhiều món (ví dụ: danh sách 3 chiếc thẻ của khách)."
        },
        visual: {
          type: "code",
          title: "Giải mã 1 gói tin JSON thanh toán thẻ",
          code: `{
  "card_id": "CRD-7721",          // String (Chữ): luôn nằm trong ngoặc kép ""
  "amount": 5000000,              // Number (Số): không có ngoặc kép, không có dấu phẩy ngăn cách
  "restore_realtime": true,       // Boolean (Đúng/Sai): chỉ nhận true hoặc false
  "tags": ["VISA", "PLATINUM"],   // Array (Danh sách): nằm trong ngoặc vuông [ ]
  "note": null                    // Null (Rỗng): khách không nhập ghi chú
}`,
          notes: [
            "Khi đọc Swagger, luôn để ý dấu sao đỏ (*) hoặc chữ `required` — trường bắt buộc phải truyền.",
            "Chú ý kiểu `enum`: danh sách giá trị cố định (VD: status chỉ được là ACTIVE, LOCKED hoặc CLOSED).",
            "Chú ý định dạng ngày giờ: luôn chốt chuẩn ISO-8601 có múi giờ Việt Nam (+07:00) để tránh lệch ngày đối soát!"
          ]
        },
        bankExample: "Rất nhiều bug UAT xảy ra chỉ vì App gửi `amount: \"5,000,000\"` (kiểu chữ có dấu phẩy) trong khi Backend/T24 yêu cầu `amount: 5000000` (kiểu số nguyên).",
        poQuestions: [
          "Cho mình xin link Swagger môi trường SIT để kiểm tra trước danh sách trường dữ liệu và giá trị enum nhé?",
          "Số tiền ngoại tệ (USD) có cho phép số lẻ thập phân (ví dụ 10.50) hay chỉ nhận số nguyên (VND)?"
        ]
      },
      {
        id: "s1-l4",
        title: "1.4 Bảo mật API dễ hiểu: JWT, mTLS & Lỗi chết người IDOR",
        duration: "12 phút đọc",
        tags: ["JWT", "mTLS", "IDOR"],
        tldr: "Đăng nhập đúng (Authentication) là chưa đủ — hệ thống còn phải kiểm tra xem bạn có ĐÚNG LÀ CHỦ của tài khoản/thẻ đó không (Authorization).",
        analogy: {
          title: "Phân biệt Authentication vs Authorization như ở Khách sạn",
          text: "• Authentication (JWT) = Thẻ từ khách sạn chứng minh bạn là khách đang lưu trú (401 nếu không có thẻ hoặc thẻ hết hạn).\n• Authorization (Chống IDOR) = Thẻ từ phòng 305 CHỈ mở được cửa phòng 305, cấm quẹt mở cửa phòng 306 của người khác (403 Forbidden!)."
        },
        visual: {
          type: "compare",
          title: "Cách làm SAI vs Cách làm CHUẨN trong Ngân hàng",
          leftTitle: "❌ Thiết kế hổng bảo mật (Dính IDOR)",
          leftTone: "error",
          leftItems: [
            "Cho Mobile App tự gửi `cif: \"10293847\"` trong JSON Body.",
            "Backend tin luôn số `card_id` gửi lên mà không kiểm tra chủ sở hữu.",
            "Hacker dùng Postman đổi `card_id` sang thẻ người khác → khóa trộm hoặc xem trộm sao kê!"
          ],
          rightTitle: "✅ Thiết kế chuẩn Ngân hàng",
          rightTone: "success",
          rightItems: [
            "BFF tự giải mã JWT Token để lấy `cif` chính chủ trên Server.",
            "MCS luôn đối chiếu: `card_id` này có đúng thuộc `cif` đang đăng nhập không?",
            "Nếu nối đối tác (Ví điện tử / NAPAS), dùng thêm mTLS (2 máy chủ xuất trình chứng chỉ số cho nhau)."
          ]
        },
        bankExample: "Khi review API `GET /accounts/{account_no}/transactions`, bạn chỉ cần hỏi 1 câu: 'Nếu mình lấy Token của anh A nhưng đổi số tài khoản trên URL thành của chị B thì hệ thống có trả 403 không?' — câu hỏi này giúp chặn đứng lỗ hổng bảo mật nghiêm trọng nhất ngành web!",
        poQuestions: [
          "Mã `cif` có đang được trích xuất từ JWT ở BFF/Server thay vì nhận từ App không?",
          "Mọi API tra cứu/thao tác theo `account_no` hoặc `card_id` đã có bước kiểm tra chủ sở hữu chống IDOR chưa?"
        ]
      }
    ],
    doneCriteria: [
      "Mở được 1 file Swagger thật và giải thích lại bằng tiếng Việt bình thường: API nhận gì, trả gì.",
      "Nhìn mã 401, 403, 422, 504 biết ngay lỗi ở đâu và cần xử lý ra sao.",
      "Hiểu rõ vì sao không bao giờ tin `cif` do App gửi lên trong Body."
    ],
    practice: "Sang ngay tab [Lab Postman], thử chọn API số 2 (Tra cứu số dư) rồi bấm lần lượt 3 nút kịch bản nhanh: 200 OK, 401 Token hết hạn và 403 IDOR."
  },

  /* ========================================================================
     GIAI ĐOẠN 2: POSTMAN, SQL & VẼ LUỒNG
     ======================================================================== */
  {
    id: "stage-2",
    number: 2,
    weeks: "Tuần 3 – 4",
    badge: "Công cụ Thực chiến",
    badgeClass: "badge-cyan",
    title: "Giai đoạn 2: Thực chiến Postman, SQL cơ bản & Vẽ Luồng",
    goal: "Tự tay kiểm chứng API trên SIT bằng Postman, tự soi dữ liệu bằng SQL và vẽ sơ đồ luồng để Dev/SA nhìn phát hiểu ngay.",
    lessons: [
      {
        id: "s2-l1",
        title: "2.1 Dùng Postman cực nhàn: Collection & Biến môi trường",
        duration: "10 phút đọc",
        tags: ["Postman", "Environment", "Variables"],
        tldr: "Postman là 'chiếc Mobile App thu nhỏ' giúp bạn gọi thẳng vào Backend để test trước khi Mobile Dev code xong giao diện.",
        analogy: {
          title: "Postman Collection giống như một Hộp đồ nghề có sẵn ngăn",
          text: "Thay vì mỗi lần test lại phải gõ lại URL và copy-paste Token dài ngoằng, bạn tạo các biến môi trường `{{base_url}}`, `{{token}}`. Muốn đổi từ môi trường SIT sang UAT chỉ cần bấm đổi 1 nút ở góc trên phải — toàn bộ 20 API tự đổi địa chỉ theo!"
        },
        visual: {
          type: "flow",
          title: "Quy trình 4 bước dùng Postman mỗi ngày của Tech PO",
          steps: [
            { label: "1. Import", sub: "Nhập file Swagger / cURL", tone: "primary" },
            { label: "2. Chọn Env", sub: "SIT hoặc UAT", tone: "cyan" },
            { label: "3. Bắn Login", sub: "Tự lưu {{token}}", tone: "accent" },
            { label: "4. Test Luồng", sub: "Bắn API & soi JSON", tone: "success" }
          ]
        },
        bankExample: "Trong buổi Sprint Review, thay vì chờ đội Mobile làm xong UI mới nghiệm thu Backend, PO tự mở Postman bắn luồng `01_Login → 02_Balance → 03_CardPayment` để chốt xong Backend sớm hơn cả tuần!",
        poQuestions: [
          "Dev xuất giúp mình file Postman Collection (hoặc link Swagger) của môi trường SIT kèm 1 tài khoản test nhé?",
          "Khi gọi API môi trường SIT có cần bật VPN công ty hoặc thêm Header đặc biệt nào không?"
        ]
      },
      {
        id: "s2-l2",
        title: "2.2 Bí kíp dùng Postman săn Edge-case & Báo Bug cực chuẩn",
        duration: "12 phút đọc",
        tags: ["Negative Testing", "Idempotency", "X-Trace-Id"],
        tldr: "Test đường đẹp (Happy Path) ai cũng làm được — giá trị của Tech PO nằm ở việc cố tình nhập sai để tìm ra lỗi tiền bạc trước khi khách hàng gặp phải.",
        analogy: {
          title: "Báo bug có `X-Trace-Id` giống như đưa Mã vận đơn cho Shipper",
          text: "Nếu bạn nhắn Dev: 'API lỗi rồi em ơi!' → Dev phải mò kim đáy bể trong hàng triệu dòng log. Nếu bạn gửi kèm `X-Trace-Id: trc-7741a` → Dev gõ đúng mã đó vào Kibana, 3 giây sau tìm ra ngay dòng code bị lỗi ở hệ thống nào!"
        },
        visual: {
          type: "grid",
          title: "4 bài test 'phá phách' PO nên bắn trong Postman",
          items: [
            {
              badge: "Test 1 · Dữ liệu biên",
              tone: "warning",
              title: "Số tiền âm / bằng 0 / cực lớn",
              desc: "Thử gửi `amount: 0`, `amount: -50000`, hoặc vượt quá số dư khả dụng xem hệ thống có chặn 400/422 không."
            },
            {
              badge: "Test 2 · Chống bấm đúp",
              tone: "primary",
              title: "Bắn 2 lần cùng Idempotency-Key",
              desc: "Giữ nguyên `Idempotency-Key` và bấm Send 2 lần liên tiếp → lần 2 PHẢI trả kết quả cũ, cấm trừ tiền đúp!"
            },
            {
              badge: "Test 3 · Bảo mật IDOR",
              tone: "error",
              title: "Dùng Token A sửa ID của B",
              desc: "Đăng nhập bằng user A nhưng sửa `card_id` sang thẻ user B → bắt buộc phải nhận 403 Forbidden."
            },
            {
              badge: "Test 4 · Báo bug chuẩn",
              tone: "success",
              title: "Combo 4 món gửi Dev",
              desc: "1) Endpoint · 2) Request JSON · 3) Response Status & Body · 4) Mã `X-Trace-Id` trong Response Header."
            }
          ]
        },
        bankExample: "Rất nhiều lỗi trừ tiền 2 lần hoặc lỗi bỏ qua validate số tiền âm bị lọt qua UI vì Mobile đã chặn sẵn, nhưng khi dùng Postman bắn thẳng vào API thì lòi ra ngay!",
        poQuestions: [
          "Response Header của hệ thống mình đang đặt tên mã lần vết là `X-Trace-Id` hay `X-Correlation-Id`?",
          "Trên môi trường SIT có sẵn tài khoản test đủ các trạng thái (hết tiền, thẻ khóa gian lận, nhóm nợ 2) chưa?"
        ]
      },
      {
        id: "s2-l3",
        title: "2.3 SQL cho Tech PO: Chỉ cần biết 6 từ khóa để tự soi dữ liệu",
        duration: "10 phút đọc",
        tags: ["SQL", "Database", "ERD"],
        tldr: "Bạn KHÔNG cần học tối ưu Database hay viết lệnh sửa/xóa dữ liệu. PO chỉ cần biết đọc dữ liệu (`SELECT`) giống như dùng bộ lọc Filter trong Excel.",
        analogy: {
          title: "Bảng Database = 1 Sheet Excel khổng lồ",
          text: "• `SELECT` = Chọn các cột muốn xem\n• `FROM` = Chọn tên Sheet (bảng dữ liệu)\n• `WHERE` = Bật bộ lọc Filter (VD: chỉ xem của khách CIF này)\n• `ORDER BY ... DESC LIMIT 10` = Sắp xếp mới nhất lên đầu và lấy 10 dòng\n• `JOIN` = Hàm VLOOKUP ghép 2 sheet lại với nhau!"
        },
        visual: {
          type: "code",
          title: "Câu SQL 'tủ' PO dùng nhiều nhất khi kiểm tra giao dịch",
          code: `SELECT tx_id, status, amount, t24_ft_ref, created_at
FROM   payment_transactions          -- Bảng lưu lịch sử giao dịch của MCS
WHERE  cif = '10293847'              -- Lọc đúng 1 khách hàng đang test
  AND  status = 'PENDING_RECON'      -- Tìm các giao dịch đang bị treo
ORDER BY created_at DESC             -- Xếp giao dịch mới nhất lên đầu
LIMIT  10;                           -- Chỉ lấy 10 dòng cho nhẹ DB`,
          notes: [
            "Luôn thêm `LIMIT` khi query để tránh tải hàng triệu dòng làm chậm DB!",
            "Chỉ cần xin quyền **Read-only** trên môi trường SIT/UAT — hoàn toàn an toàn, không bao giờ làm hỏng dữ liệu.",
            "Khái niệm **Index** giống như 'Mục lục sách': tra theo cột có Index (`cif`, `tx_id`) nhanh như chớp; tra theo cột không có Index phải lật từng trang nên rất chậm."
          ]
        },
        bankExample: "Khi UAT giao dịch trả nợ thẻ báo treo, PO tự chạy đúng 1 câu `SELECT` trên DB MCS là thấy ngay `t24_ft_ref` đã có mã bút toán T24 chưa và `cms_status` đang kẹt ở đâu.",
        poQuestions: [
          "Các trạng thái giao dịch đang lưu trong bảng nào của MCS và có cột lưu mã đối chiếu `t24_ft_ref` / `cms_ref` không?",
          "Tra cứu lịch sử giao dịch 1 năm của khách đã đánh Index theo `(cif, created_at)` chưa để tránh load chậm?"
        ]
      },
      {
        id: "s2-l4",
        title: "2.4 Hai loại sơ đồ giúp PO giao tiếp với SA/Dev nhanh gấp 5 lần",
        duration: "10 phút đọc",
        tags: ["Sequence Diagram", "State Machine"],
        tldr: "Một trang chữ dài ngoằng khiến mỗi người hiểu một kiểu; một sơ đồ Sequence + một sơ đồ State khiến cả Business, SA, Dev, QC hiểu khớp 100%.",
        analogy: {
          title: "Sequence Diagram = Kịch bản phim · State Machine = Bản đồ đèn giao thông",
          text: "• Sequence Diagram cho thấy: Ai gọi Ai, gọi theo thứ tự nào (Bước 1 → 2 → 3), gửi đi cái gì và nhận về cái gì.\n• State Machine cho thấy: 1 giao dịch có những trạng thái nào (`INIT`, `PROCESSING`, `PENDING`, `SUCCESS`, `FAILED`) và từ trạng thái nào ĐƯỢC PHÉP chuyển sang trạng thái nào."
        },
        visual: {
          type: "compare",
          title: "Khi nào vẽ sơ đồ nào trong PRD?",
          leftTitle: "📐 Sequence Diagram (Luồng gọi hệ thống)",
          leftTone: "primary",
          leftItems: [
            "Vẽ khi tính năng đi qua từ 2 hệ thống trở lên (BFF → MCS → T24 → Thẻ).",
            "Chỉ rõ đường nét liền (Sync – chờ ngay) vs nét đứt (Async – chạy ngầm).",
            "Vẽ thêm nhánh rẽ `alt` cho trường hợp lỗi hoặc Timeout."
          ],
          rightTitle: "🚦 State Machine (Vòng đời trạng thái)",
          rightTone: "success",
          rightItems: [
            "Bắt buộc vẽ cho mọi giao dịch tiền hoặc hồ sơ duyệt trên BPM.",
            "Chặn lỗi logic: VD đã `SUCCESS` rồi thì KHÔNG BAO GIỜ được chuyển về `FAILED`.",
            "Gắn thẳng câu thông báo UI App tương ứng với từng trạng thái."
          ]
        },
        bankExample: "Chỉ cần vẽ xong State Machine có trạng thái `PENDING_RECON`, cả team UI/UX lập tức biết phải thiết kế thêm màn hình 'Giao dịch đang xử lý' thay vì chỉ vẽ 2 màn Thành công & Thất bại!",
        poQuestions: [
          "Một giao dịch đang ở trạng thái `PENDING` có thể chuyển sang những trạng thái cuối nào, và ai/job nào thực hiện việc chuyển đó?",
          "Mình nhúng sơ đồ Mermaid/Draw.io vào trang Confluence PRD để SA và QC review chung 1 bản nhé?"
        ]
      }
    ],
    doneCriteria: [
      "Tự chạy được 3 API liên tiếp bằng Postman (hoặc trên Lab Postman của web này) kèm ít nhất 3 ca lỗi.",
      "Đọc hiểu được 1 câu lệnh SQL `SELECT ... WHERE ... ORDER BY ... LIMIT`.",
      "Tự phác thảo được Sequence Diagram và các trạng thái giao dịch cho 1 tính năng của mình."
    ],
    practice: "Mở tab [Lab Postman], chọn API số 3 (Thanh toán dư nợ thẻ) và bấm Gửi Request 2 lần liên tiếp với cùng `Idempotency-Key` để tận mắt xem cơ chế chống trừ đúp."
  },

  /* ========================================================================
     GIAI ĐOẠN 3: KIẾN TRÚC NGÂN HÀNG (BFF - MCS - BPM - T24 - THẺ)
     ======================================================================== */
  {
    id: "stage-3",
    number: 3,
    weeks: "Tuần 5 – 8",
    badge: "Kiến trúc Ngân hàng",
    badgeClass: "badge-accent",
    title: "Giai đoạn 3: Hiểu trọn Kiến trúc Bank (BFF – MCS – BPM – T24 – Thẻ)",
    goal: "Biết chính xác việc nào đặt ở hệ thống nào và nắm lòng 5 bài toán sống còn để không bao giờ gây sự cố mất tiền hay sập Core.",
    lessons: [
      {
        id: "s3-l1",
        title: "3.1 Bản đồ phân vai 5 hệ thống: Ai làm việc gì cho đúng chuẩn?",
        duration: "12 phút đọc",
        tags: ["BFF", "MCS", "BPM", "T24", "CMS"],
        tldr: "Mỗi hệ thống trong ngân hàng có một 'sở trường' riêng. Đặt sai chỗ (như nhồi hạch toán vào BFF hay bắt khóa thẻ đi qua BPM) sẽ làm hệ thống vừa chậm vừa dễ lỗi.",
        analogy: {
          title: "Ví von 5 hệ thống như một Bệnh viện lớn",
          text: "• BFF = Quầy tiếp đón riêng cho từng cổng (cổng khám nhanh / cổng web).\n• MCS Tích hợp = Điều dưỡng điều phối đưa hồ sơ đi đúng các khoa.\n• BPM = Hội đồng hội chẩn nhiều bác sĩ ký duyệt các ca phức tạp.\n• T24 = Kho hồ sơ bệnh án & thu ngân gốc của bệnh viện.\n• Hệ thống Thẻ (CMS) = Khoa chuyên biệt chỉ quản lý thẻ khám bệnh & thanh toán thẻ."
        },
        visual: {
          type: "grid",
          title: "Nhớ nhanh 5 hệ thống trong 1 phút",
          items: [
            { badge: "BFF", tone: "cyan", title: "Gom dữ liệu cho vừa UI", desc: "Verify JWT, cắt gọt JSON cho gọn màn hình App/Web. KHÔNG gọi thẳng T24, KHÔNG chứa nghiệp vụ lõi." },
            { badge: "MCS Tích hợp", tone: "primary", title: "Nhạc trưởng điều phối", desc: "Nối mọi hệ thống, giữ DB giao dịch kênh số, Redis chống trùng, Kafka bắn sự kiện và xử lý Saga hoàn tiền." },
            { badge: "BPM", tone: "accent", title: "Quy trình duyệt nhiều bước", desc: "Chấm điểm, Maker–Checker, Human Task, SLA, tra soát. KHÔNG dùng cho giao dịch cần xong trong 1 giây." },
            { badge: "T24 & Thẻ (CMS)", tone: "success", title: "Hai hệ thống lõi (SSOT)", desc: "• T24: CIF, TK CASA, Số dư, Hạch toán Nợ/Có, Limit.\n• CMS: Vòng đời thẻ, PAN/PIN (HSM), Khóa/Mở, Dư nợ sao kê." }
          ]
        },
        bankExample: "Khi khách bấm 'Khóa thẻ khẩn cấp': chỉ đi App → BFF → MCS → Thẻ (CMS) để xong trong < 0.5 giây. Không gọi T24 và không qua BPM! Còn khi khách 'Đăng ký mở thẻ tín dụng': cần đủ cả 5 hệ thống vì phải qua BPM thẩm định, T24 mở Limit rồi CMS mới phát hành thẻ.",
        poQuestions: [
          "Logic nghiệp vụ này đang đặt ở MCS để dùng chung cho cả Mobile & Web, hay bị viết lặp ở BFF?",
          "Bước nào cần người duyệt/SLA (đẩy BPM) và bước nào chạy tự động tức thì (giữ ở MCS)?"
        ]
      },
      {
        id: "s3-l2",
        title: "3.2 Sync vs Async (Kafka) & Nghệ thuật dùng Cache (Redis)",
        duration: "10 phút đọc",
        tags: ["Sync", "Async Kafka", "Redis Cache"],
        tldr: "Việc chính khách cần biết ngay thì chạy Sync (chờ trực tiếp); việc phụ như gửi SMS/Push thì đẩy Async (Kafka) để App phản hồi siêu nhanh.",
        analogy: {
          title: "Sync = Đứng chờ lấy ly cà phê · Async = Đặt bàn xong đi dạo, tới lượt sẽ nhắn tin",
          text: "Nếu khách chuyển tiền xong mà App phải đứng đợi nhà mạng gửi xong tin nhắn SMS, đợi hệ thống cộng điểm thưởng, đợi ghi log xong mới hiện chữ 'Thành công' → khách sẽ chờ 10 giây và tưởng App bị đơ! Đẩy các việc phụ sang Kafka giúp App báo Thành công ngay trong 0.8 giây."
        },
        visual: {
          type: "compare",
          title: "Phân loại việc Sync vs Async khi viết PRD",
          leftTitle: "⚡ Bắt buộc chạy Sync (Chờ kết quả ngay)",
          leftTone: "primary",
          leftItems: [
            "Trừ tiền tài khoản CASA trên T24.",
            "Gạch nợ & khôi phục hạn mức trên Hệ thống Thẻ.",
            "Khóa thẻ khẩn cấp khi khách báo mất ví.",
            "Xác thực SmartOTP / Sinh trắc học."
          ],
          rightTitle: "📨 Nên tách chạy Async (Qua Kafka)",
          rightTone: "accent",
          rightItems: [
            "Gửi Push Notification / SMS / Email biến động số dư.",
            "Cộng điểm Loyalty / gửi voucher khuyến mãi.",
            "Ghi Audit Log và đẩy dữ liệu sang kho Data / AI.",
            "Nếu gửi SMS lỗi → giao dịch chuyển tiền VẪN thành công!"
          ]
        },
        bankExample: "Với Redis Cache (bộ nhớ tạm siêu nhanh để đỡ phải hỏi T24 nhiều lần): nhớ nguyên tắc vàng **Cache Invalidation** — ngay khi khách khóa thẻ hoặc đổi hạn mức thành công, hệ thống PHẢI xóa cache cũ ngay lập tức kẻo màn hình chính vẫn hiện trạng thái cũ!",
        poQuestions: [
          "Các bước phụ (SMS/Push/Loyalty) đã tách chạy Async qua Kafka chưa để tránh kéo chậm giao dịch chính?",
          "Nếu dùng Redis Cache cho danh sách thẻ/số dư, thời gian hết hạn (TTL) là bao lâu và có xóa cache ngay khi khách thay đổi trạng thái không?"
        ]
      },
      {
        id: "s3-l3",
        title: "3.3 Chống mất tiền: Idempotency, ACID & Locking dễ hiểu",
        duration: "12 phút đọc",
        tags: ["Idempotency", "ACID", "Locking"],
        tldr: "3 chiếc 'khóa an toàn' bảo vệ ngân hàng khỏi 3 thảm họa: trừ tiền 2 lần, tiền biến mất giữa đường, và bị rút âm số dư.",
        analogy: {
          title: "3 chiếc khóa an toàn bằng ví dụ đời thường",
          text: "• Idempotency = Nút bấm thang máy: bấm 1 lần hay bấm 5 lần liên tục thì thang cũng chỉ đón ĐÚNG 1 LẦN.\n• ACID = Đổi tiền mặt trao tay: hoặc tiền rời tay A VÀ vào tay B cùng lúc, hoặc không có gì xảy ra — không bao giờ có chuyện A mất tiền mà B không nhận.\n• Locking = Khóa cửa phòng thử đồ: mỗi thời điểm chỉ 1 giao dịch được chạm vào số dư 1 tài khoản, tránh 2 điện thoại cùng rút sạch tiền 1 lúc."
        },
        visual: {
          type: "grid",
          title: "3 cơ chế bảo vệ tiền & Nơi cài đặt trong Bank",
          items: [
            { badge: "1. Idempotency", tone: "primary", title: "Chống trừ đúp (Mạng lag / Bấm 2 lần)", desc: "App gửi `Idempotency-Key` duy nhất → MCS kiểm tra trong Redis. Nếu thấy mã đã chạy → trả lại biên lai cũ." },
            { badge: "2. ACID Transaction", tone: "success", title: "Trọn vẹn Nợ / Có trong T24", desc: "Bút toán Nợ TK khách & Có GL trung gian nằm chung 1 transaction trong T24: lỗi nửa chừng là tự hủy sạch." },
            { badge: "3. Concurrency Lock", tone: "warning", title: "Chống âm số dư (Race Condition)", desc: "2 lệnh rút 10tr bắn vào cùng mili-giây trên tài khoản có 10tr → T24 khóa lần lượt: lệnh 1 thành công, lệnh 2 báo 422 không đủ tiền." }
          ]
        },
        bankExample: "Khi khách đứng trong thang máy sóng 4G chập chờn bấm 'Thanh toán 5 triệu', App gửi lệnh nhưng không nhận được phản hồi nên tự thử lại lần 2. Nhờ có `Idempotency-Key`, khách chỉ bị trừ đúng 5 triệu thay vì 10 triệu!",
        poQuestions: [
          "Khóa chống trùng `Idempotency-Key` được sinh ở App hay BFF, và lưu trong Redis bao lâu?",
          "Nếu khách bấm nút thanh toán trên 2 thiết bị cùng lúc, hệ thống có đảm bảo không bị âm số dư hay vượt hạn mức ngày không?"
        ]
      },
      {
        id: "s3-l4",
        title: "3.4 Giao dịch lỗi giữa chừng (Saga), 504 Timeout & Giờ COB T24",
        duration: "14 phút đọc",
        tags: ["Saga Reverse", "504 Timeout", "T24 COB"],
        tldr: "Khi tiền đi qua 2 hệ thống độc lập (T24 → Thẻ/NAPAS), PHẢI tách bạch 2 kịch bản: biết CHẮC CHẮN lỗi (hoàn tiền ngay) vs 504 Timeout (treo chờ đối soát, cấm hoàn tiền mù!).",
        analogy: {
          title: "Gửi hàng cho shipper nhưng mất sóng điện thoại",
          text: "• Nếu shipper gọi lại báo 'Khách không nhận hàng, em mang trả lại đây' (Lỗi rõ 422) → Bạn hoàn tiền cho khách ngay (Auto-Reverse).\n• Nếu shipper tắt máy không liên lạc được (504 Timeout) → Bạn KHÔNG BIẾT shipper đã giao hàng cho khách chưa! Nếu bạn vội hoàn tiền ngay thì có nguy cơ khách vừa nhận hàng vừa nhận lại tiền!"
        },
        visual: {
          type: "compare",
          title: "Cách xử lý khi T24 đã trừ 5tr nhưng gọi sang Thẻ (CMS) gặp sự cố",
          leftTitle: "↺ Trường hợp A: CMS báo lỗi rõ (422 Thẻ đã đóng)",
          leftTone: "warning",
          leftItems: [
            "Chắc chắn 100% CMS chưa gạch nợ cho khách.",
            "MCS lập tức chạy Saga gọi T24 Reverse (đảo bút toán) hoàn 5tr ngay.",
            "Báo rõ cho khách trên App: 'Thẻ không hợp lệ, tiền đã được hoàn về tài khoản'."
          ],
          rightTitle: "⏳ Trường hợp B: CMS bị 504 Timeout (Không phản hồi)",
          rightTone: "error",
          rightItems: [
            "KHÔNG BIẾT CMS đã gạch nợ hay chưa → CẤM tự hoàn tiền!",
            "MCS giữ trạng thái `PENDING_RECON`, chạy job Inquiry kiểm tra CMS.",
            "Nếu vẫn treo → đẩy BPM đối soát T+1; App báo 'Giao dịch đang xử lý' (không báo Thất bại để khách khỏi bấm trả lại lần 2!)."
          ]
        },
        bankExample: "Lưu ý thêm về **T24 COB (Close of Business)**: Cuối mỗi ngày (thường khoảng 22h–0h tùy ngân hàng), T24 chạy tiến trình khóa sổ & tính lãi. PO phải hỏi trước xem tính năng của mình chạy 24/7 bình thường hay phải xếp hàng chờ qua giờ COB!",
        poQuestions: [
          "Với lỗi 504 Timeout ở bước gọi T24/CMS/NAPAS, hệ thống đã có API Inquiry kiểm tra lại chưa?",
          "Tính năng này có bị ảnh hưởng khi T24 chạy COB cuối ngày không?"
        ]
      }
    ],
    doneCriteria: [
      "Nhìn 1 yêu cầu mới, phân chia đúng việc nào thuộc BFF, MCS, BPM, T24 hay Thẻ.",
      "Giải thích trôi chảy vì sao 422 được Auto-Reverse còn 504 Timeout phải treo PENDING.",
      "Nhớ kiểm tra 3 điểm hay sót: Kafka Async, Cache Invalidation và T24 COB."
    ],
    practice: "Sang tab [Kiến trúc & Flow], chọn kịch bản '2. Thanh toán Dư nợ Thẻ', gạt nút sang '⚠ Lỗi / Timeout' và chạy từng bước để thấy sơ đồ minh họa sống động!"
  },

  /* ========================================================================
     GIAI ĐOẠN 4: NGHIỆP VỤ SẢN PHẨM NGÂN HÀNG
     ======================================================================== */
  {
    id: "stage-4",
    number: 4,
    weeks: "Tuần 9 – 13",
    badge: "Nghiệp vụ Sản phẩm Bank",
    badgeClass: "badge-success",
    title: "Giai đoạn 4: Hiểu rõ Nghiệp vụ các Sản phẩm cốt lõi trong Bank",
    goal: "Nắm bản chất dòng tiền, quy định NHNN, hạch toán Nợ/Có và đối soát T+1 của 6 mảng sản phẩm lớn nhất ngân hàng.",
    lessons: [
      {
        id: "s4-l1",
        title: "4.1 Onboarding, CIF, eKYC & Xác thực Sinh trắc học",
        duration: "10 phút đọc",
        tags: ["CIF", "eKYC NFC", "Quy định NHNN"],
        tldr: "CIF là 'số căn cước' duy nhất của khách hàng trong ngân hàng. Mở được CIF sạch (không trùng, đã KYC) thì mới mở tiếp được tài khoản, thẻ hay khoản vay.",
        analogy: {
          title: "CIF giống như Mã số Công dân trong ngân hàng",
          text: "1 người có thể có 3 tài khoản thanh toán, 2 chiếc thẻ tín dụng và 1 khoản vay — nhưng tất cả đều phải gắn chung về ĐÚNG 1 MÃ CIF trên T24. Nếu tạo nhầm 2 CIF cho cùng 1 người, ngân hàng sẽ không biết tổng nợ thực tế của khách là bao nhiêu!"
        },
        visual: {
          type: "flow",
          title: "Hành trình Mở mới Khách hàng số (Digital Onboarding)",
          steps: [
            { label: "Quét NFC CCCD", sub: "Đọc chip + Chụp mặt", tone: "primary" },
            { label: "Check AML", sub: "Sàng lọc danh sách đen", tone: "warning" },
            { label: "Chống trùng CIF", sub: "Tra T24 theo CCCD", tone: "cyan" },
            { label: "BPM (Nếu nghi ngờ)", sub: "Hậu kiểm tay", tone: "accent" },
            { label: "Tạo CIF & CASA", sub: "Ghi gốc trên T24", tone: "success" }
          ]
        },
        bankExample: "Theo quy định xác thực của NHNN (như QĐ 2345), giao dịch chuyển tiền vượt ngưỡng đơn lẻ (VD: > 10 triệu) hoặc tổng ngày (> 20 triệu) bắt buộc phải đối chiếu khuôn mặt sinh trắc học đã lưu từ chip CCCD — PO phải gắn rule này ngay từ đầu cho mọi luồng chuyển tiền!",
        poQuestions: [
          "Khách cũ đã từng mở tài khoản tại quầy bằng CMND 9 số, nay đăng ký App bằng CCCD 12 số thì hệ thống chống trùng CIF xử lý thế nào?",
          "Nếu đứt mạng sau khi đã tạo CIF trên T24 nhưng chưa kịp tạo tài khoản đăng nhập App, khách quay lại có đi tiếp được không?"
        ]
      },
      {
        id: "s4-l2",
        title: "4.2 Tài khoản Thanh toán (CASA) & 3 đường Chuyển tiền",
        duration: "12 phút đọc",
        tags: ["CASA", "NAPAS 247", "VietQR", "CITAD"],
        tldr: "Đừng bao giờ nhầm 'Số dư thực' với 'Số dư khả dụng', và hãy nắm rõ 3 con đường chuyển tiền: Nội bộ (T24), Nhanh 24/7 (NAPAS/VietQR) và Thường (CITAD).",
        analogy: {
          title: "Số dư thực vs Số dư khả dụng như tiền trong ví",
          text: "Trong ví bạn có 10 triệu (Số dư thực – Ledger Balance), nhưng 2 triệu đã kẹp giấy ghi chú 'đặt cọc tiền nhà, không được tiêu' (Số tiền phong tỏa – Hold). Vậy tiền bạn thực sự mang đi mua đồ được chỉ là 8 triệu (Số dư khả dụng – Available Balance)!"
        },
        visual: {
          type: "grid",
          title: "So sánh 3 con đường Chuyển tiền tại Việt Nam",
          items: [
            { badge: "Nội bộ (Internal FT)", tone: "success", title: "Cùng 1 ngân hàng", desc: "Chạy gọn trong nội bộ T24 (Nợ TK A / Có TK B). Siêu nhanh, không qua đối tác ngoài, gần như không bao giờ lệch đối soát." },
            { badge: "NAPAS 247 / VietQR", tone: "primary", title: "Liên ngân hàng 24/7", desc: "Chuyển nhanh cả cuối tuần/lễ qua cổng chuyển mạch NAPAS (hạn mức dưới 500tr/lần). Cần GL trung gian & đối soát T+1." },
            { badge: "CITAD", tone: "warning", title: "Chuyển thường giá trị lớn", desc: "Chạy theo phiên giờ hành chính qua NHNN, phù hợp chuyển số tiền rất lớn (tỷ đồng) hoặc chuyển cho doanh nghiệp/kho bạc." }
          ]
        },
        bankExample: "Khi chuyển tiền NAPAS 247, T24 sẽ trừ tiền tài khoản khách hàng và đưa tạm vào một tài khoản kế toán nội bộ gọi là **GL Trung gian NAPAS**, rồi MCS mới bắn lệnh sang NAPAS để báo ngân hàng bên kia cộng tiền cho người nhận.",
        poQuestions: [
          "Màn hình chuyển tiền đã kiểm tra theo `available_balance` (số dư khả dụng) thay vì `ledger_balance` chưa?",
          "Đã chốt bảng hạn mức theo gói khách hàng (Standard / Priority) và khung giờ Cutoff cho chuyển tiền CITAD chưa?"
        ]
      },
      {
        id: "s4-l3",
        title: "4.3 Sản phẩm Thẻ: Hiểu thấu Hạn mức, 2 Pha Quẹt thẻ & Sao kê",
        duration: "14 phút đọc",
        tags: ["Debit vs Credit", "Auth vs Clearing", "Sao kê"],
        tldr: "Thẻ Ghi nợ (Debit) tiêu tiền thật ở T24; Thẻ Tín dụng (Credit) tiêu hạn mức vay ở CMS. Và mỗi cú quẹt thẻ luôn chạy qua 2 pha: Giữ tiền tạm (Auth) → Chốt tiền thật (Clearing).",
        analogy: {
          title: "2 pha quẹt thẻ giống như Nhận phòng & Trả phòng Khách sạn",
          text: "• Pha 1 — Authorization (Lúc quẹt thẻ): Khách sạn giữ tạm 2 triệu trong thẻ để đảm bảo bạn có tiền (Hold hạn mức tức thì qua ISO 8583).\n• Pha 2 — Clearing (1–3 ngày sau): Khi ngân hàng đối tác gửi file quyết toán thật, CMS mới ghi nợ chính thức lên sao kê. Nếu quẹt USD, tỷ giá giữa 2 ngày có thể hơi chênh nhau!"
        },
        visual: {
          type: "compare",
          title: "Thẻ Ghi nợ (Debit) vs Thẻ Tín dụng (Credit)",
          leftTitle: "💳 Thẻ Ghi nợ (Debit Card)",
          leftTone: "cyan",
          leftItems: [
            "Tiêu bao nhiêu trừ thẳng vào tài khoản thanh toán CASA trên T24.",
            "Không cần thẩm định tín dụng qua BPM.",
            "Không có sao kê dư nợ, không có lãi suất vay."
          ],
          rightTitle: "✨ Thẻ Tín dụng (Credit Card)",
          rightTone: "accent",
          rightItems: [
            "Ngân hàng cấp Hạn mức (Limit trên T24 + Hạn mức khả dụng OTB trên CMS).",
            "Có Ngày chốt sao kê, Ngày đến hạn, Miễn lãi 45–55 ngày, Thanh toán tối thiểu (2–5%).",
            "Thứ tự gạch nợ thường là: Phí → Lãi → Nợ quá hạn → Dư nợ gốc."
          ]
        },
        bankExample: "Khách rất hay gọi tổng đài hỏi: 'Tại sao anh vừa hủy đơn Shopee mà tiền vẫn chưa thấy cộng lại vào thẻ?' — Lý do là lệnh hủy (Void/Refund) đang nằm ở pha tạm giữ Authorization, cần chờ đối tác nhả Hold hoặc chốt Clearing!",
        poQuestions: [
          "Khi khách trả nợ thẻ từ CASA, hạn mức khả dụng (Open-to-Buy) có khôi phục ngay lập tức trên CMS hay chờ cuối ngày?",
          "Thứ tự ưu tiên gạch nợ (Phí → Lãi → Gốc) và quy tắc trả vượt dư nợ trên CMS đang cấu hình thế nào?"
        ]
      },
      {
        id: "s4-l4",
        title: "4.4 Tín dụng (Cho vay / LOS) & Tiền gửi Tiết kiệm (Deposits)",
        duration: "12 phút đọc",
        tags: ["LOS", "BPM", "CIC", "Deposits"],
        tldr: "Mảng Cho vay là 'sân khấu chính' của BPM (duyệt hồ sơ) + T24 (giải ngân & tính lãi); còn Tiết kiệm online chạy gọn trực tiếp giữa MCS và T24.",
        analogy: {
          title: "Cho vay = Xin giấy phép xây nhà (BPM) rồi mới nhận tiền giải ngân (T24)",
          text: "Ngân hàng không thể thấy ai bấm nút 'Vay 100 triệu' là chuyển tiền ngay. Hồ sơ phải đi qua BPM để hỏi lịch sử nợ xấu ở CIC, chấm điểm, qua 2 người kiểm duyệt (Maker – Checker) ký chốt, phong tỏa tài sản đảm bảo (nếu có) xong thì T24 mới mở hợp đồng vay và bơm tiền vào CASA."
        },
        visual: {
          type: "compare",
          title: "So sánh nhanh 2 sản phẩm chủ lực trên T24",
          leftTitle: "🏠 Tín dụng / Cho vay (Lending)",
          leftTone: "primary",
          leftItems: [
            "Luồng duyệt phức tạp trên BPM (tra CIC, Scorecard, Maker–Checker).",
            "Giải ngân, lịch trả gốc/lãi và thu nợ tự động (Auto-debit) chạy trên T24.",
            "Quá hạn sẽ tự động nhảy Nhóm nợ 1 → 5 (ảnh hưởng điểm CIC khách hàng)."
          ],
          rightTitle: "🏦 Tiết kiệm Online (Deposits)",
          rightTone: "success",
          rightItems: [
            "Mở sổ tức thì trên T24 (không cần BPM).",
            "3 chỉ thị đáo hạn: Tái tục gốc+lãi / Tái tục gốc, lãi về CASA / Tất toán hết.",
            "Cực chú ý: Sổ đang cầm cố/phong tỏa cho thẻ hoặc khoản vay → PHẢI chặn tất toán!"
          ]
        },
        bankExample: "Rất nhiều ngân hàng cho khách 'Mở thẻ tín dụng thế chấp bằng sổ tiết kiệm online': T24 sẽ đánh dấu phong tỏa (Pledge/Lien) sổ tiết kiệm đó. Nếu PO mảng Tiết kiệm quên kiểm tra cờ phong tỏa này, khách có thể rút mất sổ tiết kiệm trong khi vẫn đang nợ thẻ!",
        poQuestions: [
          "Hồ sơ vay đã duyệt trên BPM quá bao nhiêu ngày khách chưa ký hợp đồng thì tự động hết hạn (Expire)?",
          "Tính năng tất toán sổ tiết kiệm online đã chặn các sổ đang bị phong tỏa/cầm cố trên T24 chưa?"
        ]
      },
      {
        id: "s4-l5",
        title: "4.5 Kế toán Nợ/Có (GL) & Đối soát T+1 cho người không học Kế toán",
        duration: "12 phút đọc",
        tags: ["Debit/Credit", "GL Trung gian", "Đối soát T+1"],
        tldr: "Tiền trong ngân hàng KHÔNG BAO GIỜ tự sinh ra hay biến mất — mọi giao dịch đều có 1 đầu Nợ và 1 đầu Có bằng nhau, và cuối ngày phải khớp đối soát giữa các hệ thống.",
        analogy: {
          title: "Tài khoản GL trung gian giống như cái 'Khay tiền tạm' trên bàn thu ngân",
          text: "Khi khách trả 5 triệu nợ thẻ: T24 lấy 5 triệu từ túi khách (Nợ TK khách) đặt lên cái Khay tạm (Có GL trung gian thu nợ thẻ). Cuối ngày, kế toán mở file của Hệ thống Thẻ (CMS) ra đối chiếu: nếu CMS cũng nhận đúng 5 triệu → Khay tạm chốt về 0 (Khớp sạch!). Nếu Khay còn dư 5 triệu → phát hiện ngay 1 giao dịch bị lệch cần hoàn tiền cho khách!"
        },
        visual: {
          type: "grid",
          title: "3 loại lệch Đối soát T+1 mà Vận hành phải xử lý mỗi sáng",
          items: [
            { badge: "Lệch kiểu 1", tone: "error", title: "T24 có – CMS/NAPAS không", desc: "Khách đã bị trừ tiền ở T24 nhưng bên Thẻ/NAPAS không có giao dịch → Mở ticket BPM hoàn tiền cho khách." },
            { badge: "Lệch kiểu 2", tone: "warning", title: "CMS/NAPAS có – T24 không", desc: "Bên kia đã ghi nhận thành công nhưng T24 chưa trừ tiền → Kế toán kiểm tra hạch toán bù." },
            { badge: "Lệch kiểu 3", tone: "cyan", title: "Lệch giờ cắt ngày (Cut-off)", desc: "Giao dịch lúc 23:30 nằm ở ngày hôm nay của T24 nhưng sang ngày mai của CMS → Chờ khớp ở file ngày kế tiếp." }
          ]
        },
        bankExample: "Để Vận hành đối soát tự động 100.000 giao dịch/ngày mà không phải dò tay bằng Excel, yêu cầu kỹ thuật quan trọng nhất của PO là: **mọi hệ thống (MCS, T24, CMS, NAPAS) phải truyền và lưu chung ít nhất 1 mã tham chiếu duy nhất (`t24_ft_ref` hoặc `tx_id`)**!",
        poQuestions: [
          "Tài khoản GL trung gian thu tiền và tài khoản GL hạch toán phí/VAT của tính năng này đã được Kế toán cấp mã chưa?",
          "File đối soát T+1 giữa T24 – MCS – CMS đang khớp dựa trên mã tham chiếu chung nào?"
        ]
      }
    ],
    doneCriteria: [
      "Giải thích trôi chảy cho người mới hiểu: Số dư thực vs Số dư khả dụng, và Auth vs Clearing của thẻ.",
      "Nắm rõ sự khác biệt giữa nội bộ T24, NAPAS 247 và CITAD.",
      "Biết cách hỏi Kế toán & SA về GL trung gian và mã tham chiếu đối soát T+1."
    ],
    practice: "Mở tab [Sản phẩm Bank], chọn đúng 2 dòng sản phẩm gắn với công việc hiện tại của bạn và đọc kỹ mục '4. Top Edge-cases PO hay bị dính đạn'."
  },

  /* ========================================================================
     GIAI ĐOẠN 5: TECH PO THỜI ĐẠI AI
     ======================================================================== */
  {
    id: "stage-5",
    number: 5,
    weeks: "Tuần 14 – 16",
    badge: "AI-Native Tech PO",
    badgeClass: "badge-warning",
    title: "Giai đoạn 5: Nâng cấp thành Tech PO Ngân hàng thời đại AI",
    goal: "Biết khi nào nên dùng AI (và khi nào KHÔNG nên), cách ghép AI an toàn vào kiến trúc Bank và dùng AI tăng tốc công việc PO.",
    lessons: [
      {
        id: "s5-l1",
        title: "5.1 Chọn đúng công nghệ AI & Ghép AI Gateway vào Bank",
        duration: "10 phút đọc",
        tags: ["Rule vs ML vs GenAI", "AI Gateway", "RAG"],
        tldr: "Không phải bài toán nào cũng nhét ChatGPT/LLM vào! Hạch toán tiền dùng Rule-based (chính xác 100%); đọc hiểu tài liệu & hỗ trợ nhân viên mới dùng GenAI/RAG.",
        analogy: {
          title: "RAG giống như cho Nhân viên mới làm bài 'Thi mở sách'",
          text: "Nếu bắt AI tự nhớ biểu phí thẻ của ngân hàng từ trí nhớ → nó sẽ hay bịa chuyện (Ảo giác / Hallucination). Với **RAG**, mỗi khi có câu hỏi, hệ thống tự tìm đúng 3 trang quy định mới nhất trong kho nội bộ đưa cho AI đọc rồi tóm tắt trả lời kèm trích dẫn nguồn!"
        },
        visual: {
          type: "grid",
          title: "Chọn đúng công cụ cho đúng bài toán Ngân hàng",
          items: [
            { badge: "Rule-based", tone: "success", title: "Chính xác tuyệt đối 100%", desc: "Tính lãi suất, thu phí, kiểm tra hạn mức, hạch toán Nợ/Có trên T24. Cấm dùng GenAI làm toán tiền bạc!" },
            { badge: "Traditional ML", tone: "cyan", title: "Chấm điểm & Bắt gian lận", desc: "Chấm điểm tín dụng (Scorecard), phát hiện quẹt thẻ gian lận real-time qua luồng sự kiện Kafka." },
            { badge: "GenAI + RAG", tone: "primary", title: "Trợ lý đọc & Tra cứu", desc: "Trợ lý CSKH/RM tra quy trình, tóm tắt hồ sơ vay dài 50 trang trên BPM (con người vẫn là người ký duyệt)." },
            { badge: "AI Gateway (Bảo vệ)", tone: "error", title: "Chốt chặn bắt buộc", desc: "Nằm sau MCS: tự che dữ liệu cá nhân (PII Masking), kiểm tra phân quyền RBAC và lưu Audit Log mọi câu hỏi." }
          ]
        },
        bankExample: "Kiến trúc chuẩn trong ngân hàng: `App/Portal → BFF → MCS → AI Gateway (Che CCCD/Số thẻ + Check RBAC) → Private LLM + Vector DB`. Dữ liệu khách hàng tuyệt đối không được đẩy ra các công cụ AI công cộng bên ngoài!",
        poQuestions: [
          "Bài toán này có thực sự cần GenAI không, hay dùng Rule/ML truyền thống rẻ hơn và chính xác hơn?",
          "RAG nội bộ đã phân quyền RBAC chưa (nhân viên chi nhánh không được hỏi ra tài liệu mật của khối Quản trị rủi ro)?"
        ]
      },
      {
        id: "s5-l2",
        title: "5.2 Nghiệm thu sản phẩm AI bằng Eval & Guardrails",
        duration: "10 phút đọc",
        tags: ["Golden Dataset", "Eval", "Guardrails"],
        tldr: "Phần mềm thường test kiểu 'Đúng / Sai 100%'. Sản phẩm AI mang tính xác suất nên PO phải nghiệm thu bằng bộ đề thi chuẩn (Golden Dataset) và hàng rào an toàn (Guardrails).",
        analogy: {
          title: "Golden Dataset = Bộ đề thi tốt nghiệp · Guardrails = Lan can bảo vệ",
          text: "Trước khi cho trợ lý AI ra phục vụ thật, bạn lấy 100 câu hỏi hóc búa nhất từ đội CSKH/Nghiệp vụ (kèm đáp án chuẩn) cho AI thi thử — đạt >= 95% mới cho Go-live! Còn Guardrails là lan can chặn ngay nếu AI định trả lời bịa đặt hoặc tiết lộ thông tin nhạy cảm."
        },
        visual: {
          type: "compare",
          title: "Cách viết Acceptance Criteria (AC): Truyền thống vs Tính năng AI",
          leftTitle: "📋 AC Phần mềm Truyền thống",
          leftTone: "cyan",
          leftItems: [
            "Nhập số tiền 5tr → Trừ đúng 5tr, không sai 1 đồng.",
            "Bấm nút Khóa thẻ → Trạng thái đổi thành LOCKED trong < 1 giây.",
            "Test 10 lần đều ra đúng 1 kết quả giống hệt nhau."
          ],
          rightTitle: "🤖 AC cho Tính năng AI",
          rightTone: "accent",
          rightItems: [
            "Chạy trên Golden Dataset 100 câu: độ chính xác >= 95%, tỷ lệ ảo giác < 2%.",
            "Bắt buộc trích dẫn tên văn bản/mục quy định; không biết phải nói 'Chưa có thông tin' (cấm đoán bừa).",
            "Phản hồi chữ đầu tiên (Streaming) < 1.5s và có nút chuyển nhân viên thật (Fallback)."
          ]
        },
        bankExample: "Lộ trình triển khai AI thông minh nhất cho Tech PO ngân hàng: Bắt đầu từ **Internal Copilot** (phục vụ nhân viên nội bộ — rủi ro pháp lý thấp, dễ đo hiệu quả giảm thời gian xử lý) trước khi mở ra cho khách hàng cuối!",
        poQuestions: [
          "Đội nghiệp vụ đã chuẩn bị bộ Golden Dataset (50–100 câu hỏi thực tế + đáp án chuẩn) để nghiệm thu AI chưa?",
          "Tổng chi phí vận hành AI (token/GPU) mỗi tháng so với thời gian tiết kiệm được cho RM/CSKH có dương ROI không?"
        ]
      },
      {
        id: "s5-l3",
        title: "5.3 Dùng AI làm 'trợ lý riêng' tăng tốc công việc Tech PO",
        duration: "8 phút đọc",
        tags: ["PO Workflow", "Swagger", "Edge-case"],
        tldr: "Khi bạn đã nắm chắc nền tảng Giai đoạn 1–4, AI sẽ trở thành cánh tay phải giúp bạn đọc spec, vẽ sơ đồ và rà lỗi PRD nhanh gấp 3 lần.",
        analogy: {
          title: "AI là Trợ lý siêu nhanh, còn Bạn là Kiến trúc sư ra quyết định",
          text: "AI không hiểu nội tình T24 hay quy định nội bộ ngân hàng bạn bằng bạn, nhưng AI cực giỏi làm những việc tốn sức: đọc file Swagger dài 500 dòng, sinh nháp 15 test case Postman, vẽ khung Sequence Diagram và đóng vai SA phản biện PRD giúp bạn!"
        },
        visual: {
          type: "grid",
          title: "4 cách dùng AI hiệu quả ngay tuần này (nhớ ẩn danh dữ liệu mật!)",
          items: [
            { badge: "1. Đọc Swagger nhanh", tone: "primary", title: "Dịch API sang ngôn ngữ PO", desc: "Dán mẫu JSON/Swagger (đã xóa URL nội bộ) nhờ AI tóm tắt trường bắt buộc và liệt kê các ca lỗi cần test trên Postman." },
            { badge: "2. Vẽ sơ đồ thần tốc", tone: "cyan", title: "Tự sinh Mermaid Diagram", desc: "Mô tả luồng bằng tiếng Việt → nhờ AI xuất mã Mermaid Sequence Diagram & State Machine dán thẳng vào Confluence." },
            { badge: "3. Săn lỗ hổng PRD", tone: "warning", title: "Đóng vai SA & Risk phản biện", desc: "Nhờ AI kiểm tra bản nháp PRD xem đã xử lý đủ: Timeout 504, Idempotency, T24 COB, IDOR và Đối soát T+1 chưa." },
            { badge: "4. Dựng Prototype nhanh", tone: "success", title: "Chốt yêu cầu sớm với Business", desc: "Tạo nhanh giao diện mô phỏng bấm thử được để Business thấy rõ luồng Pending/Lỗi trước khi Dev bắt đầu code." }
          ]
        },
        bankExample: "Nguyên tắc bất di bất dịch khi dùng AI hỗ trợ công việc: **Tuyệt đối không dán dữ liệu khách hàng thật (CCCD, SĐT, số tài khoản), mã nguồn mật hay thông tin bảo mật nội bộ của ngân hàng lên các công cụ AI công cộng.**",
        poQuestions: [
          "Ngân hàng mình đã có công cụ AI nội bộ (Enterprise/Private AI) được InfoSec cấp phép sử dụng cho nhân viên chưa?",
          "Bạn đã sẵn sàng sang tab [Quiz & Sổ tay] để làm 10 câu kiểm tra thực chiến chưa?"
        ]
      }
    ],
    doneCriteria: [
      "Phân biệt được bài toán nào dùng Rule-based, ML truyền thống hay GenAI + RAG.",
      "Biết cách viết tiêu chí nghiệm thu AI bằng Golden Dataset, Guardrails và Fallback.",
      "Đạt từ 8/10 trở lên ở bài kiểm tra tình huống tại tab [Quiz & Sổ tay]."
    ],
    practice: "Sang ngay tab [Quiz & Sổ tay] hoàn thành 10 câu hỏi thực chiến và copy bảng Checklist 12 điểm Review SA/Dev về máy để dùng cho buổi họp tuần tới!"
  }
];
