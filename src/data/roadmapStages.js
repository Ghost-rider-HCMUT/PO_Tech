/* ==========================================================================
   BankTech PO Academy — Product-Owner-First Curriculum (20 Lessons / 5 Stages)
   Written strictly from a Banking PO's perspective (Customer, PRD, Timeline, Risk)
   rather than a developer textbook:
   - poCore: Ý nghĩa trực tiếp với Sản phẩm / Khách hàng / Timeline
   - translate: Bảng "Khi IT nói X → PO hiểu là Y"
   - visual: Minh họa trực quan gọn gàng (flow / grid / compare / code)
   - prdActions: Việc cụ thể PO cần ghi vào PRD / User Story hoặc chốt khi họp
   ========================================================================== */

export const ROADMAP_STAGES = [
  /* ========================================================================
     GIAI ĐOẠN 1: HIỂU CÁCH HỆ THỐNG NÓI CHUYỆN (GÓC NHÌN PO)
     ======================================================================== */
  {
    id: "stage-1",
    number: 1,
    weeks: "Tuần 1 – 2",
    badge: "Hiểu IT bằng ngôn ngữ PO",
    badgeClass: "badge-primary",
    title: "Giai đoạn 1: Nghe IT nói là hiểu ngay — không bị ngợp thuật ngữ",
    goal: "Dịch các khái niệm IT cơ bản (API, kết nối, dữ liệu, bảo mật) sang đúng tác động lên trải nghiệm khách hàng, PRD và tiến độ dự án.",
    lessons: [
      {
        id: "s1-l1",
        title: "1.1 Một tính năng trên App chạy xuyên qua hệ thống như thế nào?",
        duration: "7 phút đọc",
        tags: ["Luồng sản phẩm", "BFF – MCS – Core", "Ước lượng công việc"],
        poCore: "Khi khách hàng bấm 1 nút trên App (như 'Xem số dư' hay 'Thanh toán thẻ'), yêu cầu sẽ đi qua từng lớp xử lý rồi mới trả kết quả lại màn hình. Hiểu đường đi này giúp PO biết tính năng của mình cần phối hợp những team nào, dễ bị nghẽn ở đâu và viết yêu cầu không bị sót bước.",
        translate: [
          { dev: "App / Frontend", po: "Phần màn hình khách nhìn thấy và bấm vào (iOS, Android, Web) — chịu trách nhiệm hiển thị đẹp và kiểm tra nhập liệu cơ bản." },
          { dev: "BFF & MCS (Backend)", po: "Phần xử lý logic phía sau: kiểm tra điều kiện nghiệp vụ, điều phối dữ liệu giữa App với các hệ thống lõi ngân hàng." },
          { dev: "Core (T24 / Thẻ / BPM)", po: "Nơi giữ dữ liệu gốc: số dư tài khoản (T24), thông tin thẻ (CMS) và luồng phê duyệt hồ sơ (BPM)." }
        ],
        visual: {
          type: "flow",
          title: "Hành trình của 1 thao tác khách hàng từ màn hình đến hệ thống gốc",
          steps: [
            { label: "1. Màn hình App", sub: "Khách nhập liệu & bấm nút", tone: "primary" },
            { label: "2. Lớp BFF", sub: "Gom dữ liệu vừa cho UI", tone: "cyan" },
            { label: "3. Lớp MCS", sub: "Kiểm tra luật & điều phối", tone: "accent" },
            { label: "4. T24 / Thẻ / BPM", sub: "Cập nhật tiền & hồ sơ gốc", tone: "success" }
          ]
        },
        prdActions: [
          "Với mỗi tính năng mới, luôn mô tả rõ đủ 3 chặng: Khách thao tác gì trên màn hình → Hệ thống kiểm tra luật gì → Kết quả cập nhật vào đâu và hiển thị lại gì cho khách.",
          "Khi nhận yêu cầu thay đổi chỉ ở giao diện (sửa chữ, đổi thứ tự hiển thị), biết ngay chỉ cần đội App/BFF làm nhanh mà không phải đụng xuống T24/Thẻ."
        ]
      },
      {
        id: "s1-l2",
        title: "1.2 App và hệ thống 'nhắn tin' cho nhau thế nào? (API & Mã lỗi)",
        duration: "10 phút đọc",
        tags: ["API", "Trải nghiệm lỗi", "UX"],
        poCore: "Mỗi thao tác của khách (xem số dư, chuyển tiền, khóa thẻ) thực chất là App gửi một 'phiếu yêu cầu' (API) về ngân hàng và nhận lại kết quả. Hiểu các nhóm mã kết quả giúp PO thiết kế đúng màn hình thông báo cho khách khi có sự cố.",
        translate: [
          { dev: "API trả 200 / 202", po: "200 là xong ngay (hiện biên lai); 202 là đã tiếp nhận hồ sơ chờ duyệt (hiện 'Đang xét duyệt', không quay vòng chờ)." },
          { dev: "Lỗi 4xx (400, 401, 403, 422)", po: "Lỗi do khách nhập sai, hết phiên đăng nhập, không đủ tiền hoặc vi phạm luật → Báo rõ lý do để khách sửa." },
          { dev: "Lỗi 504 Timeout", po: "Hệ thống chờ lâu quá không thấy hồi âm → Cực nhạy cảm: KHÔNG BIẾT tiền đã đi chưa! Tuyệt đối không báo 'Thất bại' bừa." }
        ],
        visual: {
          type: "grid",
          title: "3 tình huống kết quả PO cần thiết kế màn hình App tương ứng",
          items: [
            {
              badge: "Nhóm Xanh (2xx)",
              tone: "success",
              title: "Thành công / Đã nhận",
              desc: "Hiển thị kết quả rõ ràng kèm mã giao dịch (nếu xong ngay) hoặc thời gian dự kiến có kết quả (nếu gửi duyệt BPM)."
            },
            {
              badge: "Nhóm Vàng (4xx)",
              tone: "warning",
              title: "Khách nhập sai / Sai luật",
              desc: "Nói rõ cho khách biết cần làm gì tiếp: VD 'Số dư khả dụng không đủ', 'Phiên hết hạn, vui lòng đăng nhập lại'."
            },
            {
              badge: "Nhóm Đỏ (5xx / 504)",
              tone: "error",
              title: "Hệ thống bận / Treo",
              desc: "Với giao dịch tiền bị treo (504), hiện màn hình 'Giao dịch đang xử lý' để khách không bấm chuyển lại lần 2!"
            }
          ]
        },
        prdActions: [
          "Trong mọi PRD, luôn đính kèm 1 bảng 'Thông báo lỗi hiển thị cho khách' ứng với từng tình huống: sai dữ liệu, không đủ tiền, không đủ quyền, hệ thống bảo trì, và giao dịch treo.",
          "Không để Dev tự viết câu thông báo kiểu kỹ thuật ('Error 500 Internal Server Error') hiện thẳng lên mặt khách hàng!"
        ]
      },
      {
        id: "s1-l3",
        title: "1.3 Cách PO đọc bảng mô tả dữ liệu IT gửi (Swagger / JSON)",
        duration: "8 phút đọc",
        tags: ["Swagger", "Nghiệm thu dữ liệu", "PRD"],
        poCore: "Trước khi code, IT thường gửi cho PO một bản 'hợp đồng dữ liệu' (Swagger/JSON) liệt kê những thông tin sẽ gửi đi và nhận về. PO chỉ cần kiểm tra đúng 4 thứ để chắc chắn không bị thiếu thông tin cho màn hình App.",
        translate: [
          { dev: "Field `required`", po: "Thông tin bắt buộc phải có — nếu trên màn hình App không có ô nhập thì phải chốt lại ngay!" },
          { dev: "Kiểu `enum`", po: "Danh sách các trạng thái cố định (VD: thẻ chỉ có 3 trạng thái Hoạt động / Tạm khóa / Đã đóng) → kiểm tra xem có thiếu trạng thái nào của nghiệp vụ không." },
          { dev: "Format ngày / số tiền", po: "Tiền Việt là số nguyên hay ngoại tệ có số lẻ; ngày giờ có đúng giờ Việt Nam không để tránh lệch ngày sao kê." }
        ],
        visual: {
          type: "code",
          title: "Đọc thử 1 gói dữ liệu thanh toán thẻ theo góc nhìn PO",
          code: `{
  "card_id": "CRD-7721",        // Đủ để biết trả nợ cho chiếc thẻ nào
  "amount": 5000000,            // Số tiền khách trả (chốt rõ không có dấu phẩy)
  "restore_realtime": true,     // Hạn mức có mở lại ngay lập tức không? (Có!)
  "status": "SUCCESS"           // Trạng thái trả về để App chọn màn hình hiển thị
}`,
          notes: [
            "PO không cần nhớ cú pháp code — chỉ cần rà xem: màn hình thiết kế của mình cần hiện 8 thông tin thì gói dữ liệu IT trả về đã đủ cả 8 thông tin chưa?",
            "Nếu màn hình cần hiện 'Ngày đến hạn thanh toán' mà trong Swagger không có trường đó → phát hiện sớm ngay từ lúc review, khỏi đợi đến lúc UAT mới vỡ lở!"
          ]
        },
        prdActions: [
          "So sánh 1–1 giữa bản thiết kế Figma (các trường hiển thị trên màn hình) với bản Swagger của IT trước khi vào Sprint.",
          "Chốt rõ với IT danh sách tất cả các giá trị trạng thái (`enum`) có thể trả về để UI không bị trắng màn hình khi gặp trạng thái lạ."
        ]
      },
      {
        id: "s1-l4",
        title: "1.4 Các chốt kiểm tra an toàn sản phẩm PO cần có khi UAT",
        duration: "8 phút đọc",
        tags: ["Test UAT", "Phân quyền", "Xác thực giao dịch"],
        poCore: "Với sản phẩm ngân hàng, ngoài việc chạy đúng luồng chính, PO cần kiểm soát 3 điểm an toàn sát sườn với trải nghiệm khách hàng: hết phiên đăng nhập thì sao, khách A có xem nhầm tài khoản khách B không, và giao dịch nào bắt buộc xác thực OTP/Sinh trắc học.",
        translate: [
          { dev: "Token hết hạn (401)", po: "Khách để App lâu không thao tác → App tự mời đăng nhập lại, tránh để người khác cầm điện thoại thao tác tiếp." },
          { dev: "Lỗi quyền truy cập (403 / IDOR)", po: "Tài khoản hoặc thẻ đang gọi không đúng của người đang đăng nhập → Hệ thống phải chặn và báo lỗi, không trả dữ liệu." },
          { dev: "Che số thẻ (Masking)", po: "Mọi màn hình lịch sử, biên lai chỉ hiện dạng `4111-****-****-8899`, không bao giờ lộ đủ 16 số thẻ và mã CVV." }
        ],
        visual: {
          type: "compare",
          title: "Checklist test an toàn sản phẩm trước khi Go-live",
          leftTitle: "❌ Sơ hở dễ lọt khi chỉ test giao diện",
          leftTone: "error",
          leftItems: [
            "Chỉ ẩn nút trên màn hình App nhưng khi gọi thẳng API vẫn thao tác được.",
            "Quên áp ngưỡng bắt buộc sinh trắc học cho giao dịch giá trị cao.",
            "Cho mở khóa thẻ chỉ bằng 1 chạm mà không xác thực OTP."
          ],
          rightTitle: "✅ Tiêu chuẩn PO ghi rõ vào User Story & Test UAT",
          rightTone: "success",
          rightItems: [
            "Thử lấy tài khoản test A gọi vào ID tài khoản/thẻ của B trên Postman → phải bị chặn 403.",
            "Che số thẻ & thông tin nhạy cảm trên mọi màn hình và biên lai gửi khách.",
            "Phân rõ bước xác thực: Khóa thẻ cần nhanh (1 chạm); Mở thẻ / Chuyển tiền cần SmartOTP hoặc Sinh trắc học."
          ]
        },
        prdActions: [
          "Ghi rõ ngay trong Acceptance Criteria của từng tính năng: ngưỡng tiền nào dùng SmartOTP, ngưỡng nào bắt buộc Sinh trắc học.",
          "Khi UAT bằng Postman, luôn test thêm 1 ca đổi `card_id` / `account_no` sang tài khoản test khác để chắc chắn hệ thống chặn đúng."
        ]
      }
    ],
    doneCriteria: [
      "Nhìn một tính năng trên App, chỉ ra được nó đi qua những lớp nào (App → BFF → MCS → T24 / Thẻ / BPM).",
      "Biết đối chiếu màn hình Figma với bảng dữ liệu API (Swagger) để phát hiện sớm trường bị thiếu hoặc sai định dạng.",
      "Biết thiết kế đủ màn hình thông báo lỗi (4xx / 504) và các ca test an toàn cơ bản khi UAT."
    ],
    practice: "Sang tab [Lab Postman], chọn API số 2 (Tra cứu số dư) và bấm thử nút '✗ Xem trộm TK người khác (403)' để thấy hệ thống chặn bảo vệ khách hàng như thế nào."
  },

  /* ========================================================================
     GIAI ĐOẠN 2: TỰ KIỂM CHỨNG SẢN PHẨM (POSTMAN, SOI DỮ LIỆU & VẼ LUỒNG)
     ======================================================================== */
  {
    id: "stage-2",
    number: 2,
    weeks: "Tuần 3 – 4",
    badge: "Đồ nghề thực chiến của PO",
    badgeClass: "badge-cyan",
    title: "Giai đoạn 2: Chủ động test sớm, soi dữ liệu & vẽ luồng rõ ý",
    goal: "Không phải ngồi chờ đến sát ngày go-live mới thấy sản phẩm: tự test được nghiệp vụ sớm, báo lỗi chuẩn và vẽ luồng ai nhìn cũng hiểu.",
    lessons: [
      {
        id: "s2-l1",
        title: "2.1 Tự bấm thử nghiệp vụ bằng Postman trước khi có màn hình App",
        duration: "8 phút đọc",
        tags: ["Postman", "Nghiệm thu sớm", "UAT"],
        poCore: "Thường đội Backend làm xong trước đội Mobile 1–2 tuần. Biết dùng Postman giúp PO kiểm tra xem nghiệp vụ tính tiền, kiểm tra hạn mức, trả lỗi đã chạy đúng chưa ngay khi Backend xong — giảm hẳn cảnh dồn bug vào ngày cuối UAT!",
        translate: [
          { dev: "Postman Collection", po: "Một thư mục gom sẵn các bước thao tác theo đúng thứ tự (Đăng nhập → Xem số dư → Thanh toán)." },
          { dev: "Môi trường SIT / UAT", po: "SIT là sân tập nội bộ của IT; UAT là sân tổng duyệt giống thật nhất để PO & Business ký nghiệm thu." },
          { dev: "Biến `{{token}}`", po: "Chìa khóa đăng nhập lưu sẵn để bấm test 10 bước liên tiếp mà không phải gõ lại mật khẩu." }
        ],
        visual: {
          type: "flow",
          title: "Cách PO nghiệm thu sớm bằng Postman chỉ trong 4 bước",
          steps: [
            { label: "1. Xin bộ API", sub: "Nhờ Dev gửi file Collection", tone: "primary" },
            { label: "2. Chọn sân SIT", sub: "Bật đúng môi trường test", tone: "cyan" },
            { label: "3. Đăng nhập", sub: "Bấm lấy phiên test", tone: "accent" },
            { label: "4. Chạy kịch bản", sub: "Kiểm tra đúng nghiệp vụ", tone: "success" }
          ]
        },
        prdActions: [
          "Đặt lịch với Tech Lead: ngay khi Backend xong trên SIT, xin file Postman Collection + 2 tài khoản test để PO tự bấm nghiệm thu logic trước.",
          "Dùng chính bộ test đó để kiểm tra lại mỗi khi có bản sửa lỗi mới."
        ]
      },
      {
        id: "s2-l2",
        title: "2.2 Cách test 'phá' để bắt lỗi tiền bạc & báo bug cho IT sửa trong 5 phút",
        duration: "10 phút đọc",
        tags: ["Test nghiệp vụ", "Báo bug chuẩn", "Trace ID"],
        poCore: "Khách hàng ngoài đời không bao giờ bấm đẹp như trong kịch bản mẫu: họ bấm lúc mất sóng, bấm 2 lần liên tiếp, nhập số tiền lạ. PO giỏi sẽ chủ động thử các tình huống oái oăm này trước khi phát hành.",
        translate: [
          { dev: "Negative Test Cases", po: "Cố tình làm sai (nhập 0 đồng, vượt hạn mức, thẻ đang khóa) xem hệ thống có chặn đứng được không." },
          { dev: "Gửi kèm `X-Trace-Id`", po: "Mã vận đơn của giao dịch — gửi kèm mã này khi báo lỗi giúp IT tra ra nguyên nhân trong 5 phút thay vì mò cả buổi." },
          { dev: "Idempotency test", po: "Bấm thanh toán 2 lần liên tiếp với cùng 1 mã yêu cầu xem có bị trừ tiền 2 lần không." }
        ],
        visual: {
          type: "grid",
          title: "4 tình huống PO nên thử đầu tiên khi UAT tính năng tài chính",
          items: [
            { badge: "1. Nhập số lạ", tone: "warning", title: "0 đồng / Số âm / Quá số dư", desc: "Đảm bảo hệ thống chặn gọn và báo đúng lý do, không lọt lệnh xuống T24." },
            { badge: "2. Bấm đúp 2 lần", tone: "primary", title: "Giả lập khách bấm liên tục", desc: "Gửi lặp lại cùng 1 lệnh thanh toán → chỉ được trừ tiền ĐÚNG 1 LẦN." },
            { badge: "3. Đổi chủ tài khoản", tone: "error", title: "Thử xem/khóa thẻ người khác", desc: "Xác nhận hệ thống bảo vệ khách hàng hoạt động thật, không chỉ ẩn nút trên giao diện." },
            { badge: "4. Báo lỗi chuyên nghiệp", tone: "success", title: "Gửi đủ 3 thông tin cho IT", desc: "1) Bạn vừa làm bước gì · 2) Thời điểm bấm · 3) Mã `X-Trace-Id` + ảnh chụp kết quả." }
          ]
        },
        prdActions: [
          "Tạo sẵn danh sách 5–8 tình huống lỗi thực tế ngay trong phần Acceptance Criteria của User Story để cả QC và Dev cùng test từ đầu.",
          "Khi UAT gặp lỗi, luôn chụp kèm mã giao dịch hoặc `X-Trace-Id` vào phiếu bug Jira."
        ]
      },
      {
        id: "s2-l3",
        title: "2.3 Tự tra cứu dữ liệu giao dịch nhanh như lọc Excel (SQL cơ bản)",
        duration: "8 phút đọc",
        tags: ["Soi dữ liệu", "Đối soát", "Excel mindset"],
        poCore: "Bạn KHÔNG cần học lập trình cơ sở dữ liệu. Chỉ cần biết vài câu lọc dữ liệu đọc-only (giống hệt nút Filter trong Excel) để tự trả lời câu hỏi: 'Hôm nay có bao nhiêu hồ sơ đang kẹt?', 'Giao dịch này đang ở trạng thái nào?'.",
        translate: [
          { dev: "Table (Bảng DB)", po: "Giống hệt 1 sheet Excel lưu danh sách giao dịch hoặc danh sách hồ sơ khách hàng." },
          { dev: "Lệnh `SELECT ... WHERE`", po: "Chọn mấy cột cần xem + bật bộ lọc Filter đúng 1 khách hàng hoặc đúng ngày hôm nay." },
          { dev: "Quyền Read-only", po: "Chỉ được xem, không thể sửa hay xóa nhầm dữ liệu → cực kỳ an toàn cho PO." }
        ],
        visual: {
          type: "code",
          title: "Câu lọc mẫu: Xem 10 giao dịch đang treo của 1 khách hàng",
          code: `SELECT tx_id, status, amount, t24_ft_ref, created_at
FROM   payment_transactions       -- Mở bảng lịch sử giao dịch
WHERE  cif = '10293847'           -- Lọc đúng khách hàng cần kiểm tra
  AND  status = 'PENDING_RECON'   -- Chỉ xem các lệnh đang bị treo
ORDER BY created_at DESC          -- Mới nhất hiện lên trên cùng
LIMIT  10;                        -- Xem 10 dòng đầu thôi cho nhanh`,
          notes: [
            "Nếu không có quyền chạy trực tiếp, bạn vẫn hiểu được dữ liệu đang lưu những cột nào để yêu cầu IT xuất báo cáo vận hành đúng ý.",
            "Luôn kiểm tra trong bảng giao dịch có lưu đủ mã tham chiếu của cả T24 và Thẻ hay chưa — thiếu cột này sau này Vận hành đối soát sẽ rất khổ!"
          ]
        },
        prdActions: [
          "Yêu cầu báo cáo vận hành / Dashboard theo dõi ngay trong PRD (VD: số lượng giao dịch thành công, thất bại, đang treo theo ngày).",
          "Đảm bảo dữ liệu lưu lại có đủ dấu vết để CSKH tra cứu khi khách gọi lên tổng đài."
        ]
      },
      {
        id: "s2-l4",
        title: "2.4 Vẽ sơ đồ luồng & trạng thái để Business và IT hiểu chung 1 ý",
        duration: "8 phút đọc",
        tags: ["Vẽ luồng", "Trạng thái GD", "PRD rõ ràng"],
        poCore: "90% tranh cãi lúc UAT ('Sao màn hình hiện thế này?', 'Chỗ này phải hoàn tiền chứ!') đến từ việc PRD viết toàn chữ dài. Chỉ cần vẽ 2 sơ đồ đơn giản, cả Business, Thiết kế, Dev và QC sẽ nhìn chung 1 bức tranh ngay từ đầu.",
        translate: [
          { dev: "Sequence Diagram", po: "Sơ đồ 'ai gọi ai theo thứ tự 1 → 2 → 3' — nhìn phát biết tính năng đi qua mấy hệ thống và có thể đứt ở bước nào." },
          { dev: "State Machine (Vòng đời trạng thái)", po: "Liệt kê đủ mọi trạng thái của 1 giao dịch/hồ sơ và quy định trạng thái nào hiện câu chữ gì trên App." }
        ],
        visual: {
          type: "compare",
          title: "2 sơ đồ giúp PRD của bạn sắc nét hơn hẳn",
          leftTitle: "🗺️ Sơ đồ Luồng (Ai làm bước nào)",
          leftTone: "primary",
          leftItems: [
            "Cho Business thấy tại sao quy trình phải đi qua nhiều bước.",
            "Giúp PO nhìn ra ngay bước nào có nguy cơ chậm hoặc Timeout.",
            "Rõ ràng bước nào khách phải chờ, bước nào chạy ngầm sau."
          ],
          rightTitle: "🚦 Bảng Trạng thái (Khách thấy gì)",
          rightTone: "success",
          rightItems: [
            "Mỗi trạng thái gắn 1 câu hiển thị rõ ràng trên App & 1 hành động tiếp theo.",
            "Không bao giờ bỏ sót trạng thái 'Đang xử lý' hay 'Chờ bổ sung hồ sơ'.",
            "Giúp đội CSKH nhìn mã trạng thái là biết cách trả lời khách."
          ]
        },
        prdActions: [
          "Trước khi gửi PRD đi review, tự kiểm tra: đã có đủ danh sách trạng thái của hồ sơ/giao dịch và quy tắc chuyển giữa chúng chưa?",
          "Có thể dùng AI (ChatGPT/Gemini) mô tả luồng bằng lời rồi nhờ vẽ nháp sơ đồ, sau đó chỉnh lại cho đúng nghiệp vụ."
        ]
      }
    ],
    doneCriteria: [
      "Biết cách dùng Postman thử kịch bản đúng và kịch bản sai trước khi có màn hình App.",
      "Nhớ gửi kèm mã giao dịch / `X-Trace-Id` mỗi khi báo lỗi cho IT.",
      "Quen thói quen chốt đủ bảng trạng thái giao dịch (kể cả trạng thái Đang xử lý) trong PRD."
    ],
    practice: "Sang tab [Lab Postman], chọn API số 3 (Thanh toán dư nợ thẻ) và bấm thử nút 'Gửi Request' 2 lần liên tiếp để xem cách hệ thống chặn trừ tiền đúp."
  },

  /* ========================================================================
     GIAI ĐOẠN 3: LÀM CHỦ 5 HỆ THỐNG TRONG BANK (BFF - MCS - BPM - T24 - THẺ)
     ======================================================================== */
  {
    id: "stage-3",
    number: 3,
    weeks: "Tuần 5 – 8",
    badge: "Hiểu 5 hệ thống trong Bank",
    badgeClass: "badge-accent",
    title: "Giai đoạn 3: Làm chủ bức tranh BFF – MCS – BPM – T24 – Thẻ",
    goal: "Biết chính xác yêu cầu nghiệp vụ của mình ảnh hưởng đến hệ thống nào, team nào cần phối hợp, và những rủi ro tiền bạc nào bắt buộc phải chốt trước.",
    lessons: [
      {
        id: "s3-l1",
        title: "3.1 Phân vai 5 hệ thống: Yêu cầu mới sẽ đụng tới team nào?",
        duration: "10 phút đọc",
        tags: ["BFF", "MCS", "BPM", "T24", "Thẻ"],
        poCore: "Là PO, điều quan trọng nhất khi nhận yêu cầu từ Business là biết ngay: việc này cần gọi bao nhiêu team IT ngồi họp cùng nhau, và đặt nghiệp vụ ở đâu để không bị làm lại tốn thời gian.",
        translate: [
          { dev: "Làm ở BFF", po: "Chỉ chỉnh cách hiển thị riêng cho App hoặc Web (nhanh, ít rủi ro đụng Core)." },
          { dev: "Làm ở MCS Tích hợp", po: "Nơi nối các hệ thống lại với nhau — hầu hết tính năng kênh số của PO đều có mặt team MCS." },
          { dev: "Đụng BPM / T24 / Thẻ", po: "Đụng vào quy trình phê duyệt (BPM) hoặc hệ thống lõi (T24/Thẻ) → cần đặt lịch phối hợp sớm vì liên quan nhiều phòng ban!" }
        ],
        visual: {
          type: "grid",
          title: "Nhớ nhanh vai trò 5 hệ thống để gọi đúng team vào họp",
          items: [
            { badge: "BFF", tone: "cyan", title: "Phục vụ màn hình App / Web", desc: "Gom dữ liệu cho gọn đẹp theo từng giao diện. Không giữ nghiệp vụ lõi." },
            { badge: "MCS Tích hợp", tone: "primary", title: "Nhạc trưởng điều phối", desc: "Kết nối App với các hệ thống bên trong, chống trừ đúp, xử lý hoàn tiền và bắn thông báo." },
            { badge: "BPM", tone: "accent", title: "Quy trình có duyệt & SLA", desc: "Dùng cho mở thẻ, vay vốn, tra soát — nơi cần chấm điểm, người thẩm định duyệt và đo thời gian xử lý." },
            { badge: "T24 & Thẻ (CMS)", tone: "success", title: "2 kho dữ liệu tiền gốc", desc: "• T24: Hồ sơ khách (CIF), TK thanh toán, Tiết kiệm, Vay, Hạn mức.\n• Thẻ (CMS): Phát hành thẻ, Khóa/Mở, Dư nợ sao kê, Quẹt thẻ." }
          ]
        },
        prdActions: [
          "Đầu mỗi dự án, lập 1 bảng nhỏ 'Hệ thống bị tác động' (Tích chọn trong 5 hệ thống: BFF / MCS / BPM / T24 / Thẻ) để không bỏ sót team nào lúc kickoff.",
          "Tránh ép các tính năng cần phản hồi dưới 1 giây (như khóa thẻ khẩn cấp) đi vòng qua BPM hay T24."
        ]
      },
      {
        id: "s3-l2",
        title: "3.2 Làm sao để App phản hồi nhanh & không bị hiện trạng thái cũ?",
        duration: "8 phút đọc",
        tags: ["Tốc độ App", "Chạy ngầm", "Dữ liệu cũ"],
        poCore: "Khách hàng rất ghét bấm nút mà App quay vòng 5–10 giây, hoặc vừa khóa thẻ xong quay ra màn hình chính vẫn thấy thẻ 'Đang hoạt động'. PO chỉ cần chốt đúng 2 quyết định sản phẩm là giải quyết triệt để.",
        translate: [
          { dev: "Tách chạy Async qua Kafka", po: "Việc chính (trừ tiền/khóa thẻ) xong là báo khách ngay; còn gửi SMS, cộng điểm thưởng cho chạy ngầm phía sau để App siêu mượt." },
          { dev: "Đọc từ Redis Cache", po: "Dùng bản sao lưu tạm cho App mở trang chủ thật nhanh, đỡ phải gọi nhiều vào T24." },
          { dev: "Quên Cache Invalidation", po: "Quên cập nhật lại bản sao lưu tạm sau khi khách thao tác → gây lỗi hiển thị số cũ/trạng thái cũ trên App!" }
        ],
        visual: {
          type: "compare",
          title: "Quyết định trải nghiệm PO cần chốt rõ trong PRD",
          leftTitle: "⚡ Việc chính (Bắt buộc xong mới báo khách)",
          leftTone: "primary",
          leftItems: [
            "Trừ tiền tài khoản, gạch nợ thẻ.",
            "Khóa/Mở khóa thẻ tức thì.",
            "Xác thực OTP / Sinh trắc học.",
            "Cập nhật ngay trạng thái mới trên màn hình sau khi bấm xong."
          ],
          rightTitle: "📨 Việc phụ (Cho chạy ngầm để App nhanh)",
          rightTone: "accent",
          rightItems: [
            "Gửi tin nhắn SMS / Push Notification / Email biên lai.",
            "Cộng điểm thưởng Loyalty / Gửi mã ưu đãi.",
            "Ghi log phục vụ báo cáo / dữ liệu AI.",
            "Nếu SMS gửi chậm/lỗi → giao dịch chính VẪN thành công!"
          ]
        },
        prdActions: [
          "Ghi rõ trong AC: 'Ngay khi khách khóa thẻ / thanh toán xong quay về Trang chủ, trạng thái thẻ và số dư phải cập nhật mới ngay lập tức (không hiện dữ liệu cũ).'",
          "Không bắt giao dịch tài chính bị hủy chỉ vì lỗi gửi SMS/Email thông báo."
        ]
      },
      {
        id: "s3-l3",
        title: "3.3 Bảo vệ tiền của khách: Chống trừ đúp, mất tiền & âm số dư",
        duration: "10 phút đọc",
        tags: ["An toàn tiền", "Chống trừ đúp", "Rủi ro"],
        poCore: "Sự cố nghiêm trọng nhất của sản phẩm ngân hàng là trừ tiền khách 2 lần hoặc để khách rút vượt số tiền đang có. PO không cần code cơ chế này, nhưng PHẢI đưa nó thành tiêu chuẩn bắt buộc để kiểm tra khi nghiệm thu.",
        translate: [
          { dev: "Idempotency (Chống lặp)", po: "Khách bấm nút chuyển tiền 2 lần lúc sóng yếu trong thang máy → chỉ trừ tiền ĐÚNG 1 LẦN." },
          { dev: "ACID Transaction", po: "Trừ tiền tài khoản A và cộng tiền tài khoản B phải đi đôi trọn vẹn — không bao giờ có chuyện A bị trừ mà B không nhận." },
          { dev: "Locking (Chống tranh chấp)", po: "Khách cầm 2 điện thoại cùng bấm rút sạch 10 triệu ở đúng 1 giây → chỉ 1 lệnh thành công, lệnh còn lại bị chặn." }
        ],
        visual: {
          type: "grid",
          title: "3 cam kết an toàn tài chính PO bắt buộc hỏi SA/Dev",
          items: [
            { badge: "Cam kết 1", tone: "primary", title: "Chống bấm đúp / Lag mạng", desc: "Trên UI khóa nút ngay sau khi bấm; phía dưới có mã chống lặp để dù App gửi lại 2 lần cũng chỉ trừ tiền 1 lần." },
            { badge: "Cam kết 2", tone: "success", title: "Không mất tiền giữa đường", desc: "Bút toán Nợ và Có trên T24 luôn trọn vẹn 1 cặp — lỗi nửa chừng là hủy sạch như chưa bấm." },
            { badge: "Cam kết 3", tone: "warning", title: "Chống rút âm số dư", desc: "Dù 2 giao dịch chạy cùng lúc vẫn khóa theo thứ tự, không bao giờ vượt số dư khả dụng hay hạn mức ngày." }
          ]
        },
        prdActions: [
          "Thêm tiêu chí bắt buộc cho mọi tính năng liên quan đến tiền: 'Nút Xác nhận phải khóa sau lần chạm đầu tiên, và hệ thống phải đảm bảo không trừ tiền lặp khi mạng chập chờn.'",
          "Đưa tình huống 'bấm đúp' vào kịch bản UAT bắt buộc trước khi ký Go-live."
        ]
      },
      {
        id: "s3-l4",
        title: "3.4 Tiền đã trừ ở T24 nhưng Thẻ/NAPAS bị lỗi — Xử lý sao cho chuẩn?",
        duration: "12 phút đọc",
        tags: ["Hoàn tiền", "Giao dịch treo", "T24 COB"],
        poCore: "Đây là bài học 'đáng tiền' nhất của PO ngân hàng: Khi 1 giao dịch đi qua 2 hệ thống độc lập (VD: T24 trừ tiền → Thẻ gạch nợ) mà hệ thống thứ 2 gặp sự cố, cách bạn thiết kế màn hình và quy trình hoàn tiền quyết định khách có gọi tổng đài mắng hay không!",
        translate: [
          { dev: "Auto-Reverse (Saga)", po: "Biết CHẮC CHẮN bên Thẻ/NAPAS từ chối (chưa nhận tiền) → Hệ thống tự hoàn tiền ngay về tài khoản khách." },
          { dev: "Treo `PENDING` + Đối soát T+1", po: "Bên Thẻ/NAPAS bị treo mất tín hiệu (Timeout) → Không biết đã cộng chưa → Cấm hoàn tiền mù! Giữ trạng thái 'Đang xử lý' để kiểm tra lại hoặc đối soát hôm sau." },
          { dev: "Khung giờ T24 COB", po: "Cuối ngày (khoảng 22h–0h) T24 chạy khóa sổ tính lãi — một số dịch vụ có thể chậm hoặc tạm ngưng ngắn, PO cần hỏi trước để báo khách." }
        ],
        visual: {
          type: "compare",
          title: "2 kịch bản xử lý sự cố PO BẮT BUỘC phân tách trong PRD",
          leftTitle: "↺ Bên nhận báo từ chối rõ ràng (VD: Thẻ đã đóng)",
          leftTone: "warning",
          leftItems: [
            "Chắc chắn 100% bên kia chưa nhận tiền.",
            "Hệ thống tự động hoàn tiền ngay lập tức cho khách.",
            "App báo rõ: 'Giao dịch không thành công, tiền đã được hoàn về tài khoản'."
          ],
          rightTitle: "⏳ Bên nhận bị mất phản hồi (Timeout)",
          rightTone: "error",
          rightItems: [
            "KHÔNG BIẾT bên kia đã ghi nhận chưa → CẤM tự hoàn tiền ngay!",
            "App hiện màn hình riêng: 'Giao dịch đang được xử lý' kèm mã giao dịch (tuyệt đối không báo Thất bại để khách khỏi trả lại lần 2!).",
            "Hệ thống tự tra soát lại hoặc đẩy sang BPM để Vận hành xử lý trong ngày làm việc kế tiếp."
          ]
        },
        prdActions: [
          "Luôn thiết kế đủ 3 màn hình kết quả cho mọi giao dịch liên hệ thống: Thành công · Thất bại (đã hoàn tiền) · Đang xử lý (chờ đối soát).",
          "Hỏi rõ SA & Vận hành: giao dịch của mình có hoạt động bình thường trong giờ khóa sổ cuối ngày (T24 COB) không?"
        ]
      }
    ],
    doneCriteria: [
      "Biết lập danh sách hệ thống tác động (trong 5 hệ thống BFF–MCS–BPM–T24–Thẻ) khi có yêu cầu mới.",
      "Phân biệt rõ khi nào được hoàn tiền tự động và khi nào phải hiển thị 'Đang xử lý' chờ đối soát.",
      "Nhớ kiểm tra 3 điểm trải nghiệm: tốc độ phản hồi, cập nhật trạng thái mới ngay, và giờ khóa sổ T24 COB."
    ],
    practice: "Sang tab [Kiến trúc & Flow], chọn luồng '2. Thanh toán Dư nợ Thẻ', gạt sang '⚠ Lỗi / Timeout' để nhìn trực quan đường đi của dòng tiền khi gặp sự cố."
  },

  /* ========================================================================
     GIAI ĐOẠN 4: NGHIỆP VỤ CÁC SẢN PHẨM TRONG NGÂN HÀNG
     ======================================================================== */
  {
    id: "stage-4",
    number: 4,
    weeks: "Tuần 9 – 13",
    badge: "Nghiệp vụ Sản phẩm Bank",
    badgeClass: "badge-success",
    title: "Giai đoạn 4: Nắm chắc nghiệp vụ 6 dòng sản phẩm cốt lõi của Bank",
    goal: "Hiểu bản chất sản phẩm, quy định NHNN, cách dòng tiền chảy và những góc khuất nghiệp vụ hay khiến PO bị 'dính đạn' khi ra mắt.",
    lessons: [
      {
        id: "s4-l1",
        title: "4.1 Mở mới khách hàng (eKYC), chống trùng hồ sơ & sinh trắc học",
        duration: "8 phút đọc",
        tags: ["Onboarding", "CIF", "Quy định NHNN"],
        poCore: "Mọi sản phẩm số (tài khoản, thẻ, vay) đều bắt đầu từ việc định danh đúng khách hàng. Nắm rõ luồng định danh giúp PO giảm tỷ lệ khách bỏ dở giữa chừng mà vẫn tuân thủ chặt quy định NHNN.",
        translate: [
          { dev: "Mã CIF trên T24", po: "Mã định danh duy nhất của khách hàng trong toàn ngân hàng — 1 người chỉ được có ĐÚNG 1 mã CIF." },
          { dev: "Deduplication (Chống trùng)", po: "Kiểm tra xem khách này trước đây đã từng mở tài khoản tại quầy chưa (kể cả bằng CMND cũ 9 số) để tránh tạo trùng 2 hồ sơ." },
          { dev: "Đẩy hậu kiểm BPM", po: "Nếu ảnh chụp mờ/độ khớp khuôn mặt ở vùng nghi ngờ → không từ chối oan, đẩy sang BPM cho nhân viên kiểm tra duyệt tay." }
        ],
        visual: {
          type: "flow",
          title: "Hành trình Mở mới Khách hàng số chuẩn quy định",
          steps: [
            { label: "Quét CCCD & Mặt", sub: "Đọc chip NFC + Liveness", tone: "primary" },
            { label: "Sàng lọc rủi ro", sub: "Kiểm tra AML / Blacklist", tone: "warning" },
            { label: "Check trùng CIF", sub: "Đối chiếu hồ sơ cũ T24", tone: "cyan" },
            { label: "Mở TK / Hậu kiểm", sub: "Tự động hoặc qua BPM", tone: "success" }
          ]
        },
        prdActions: [
          "Thiết kế cho phép khách quay lại làm tiếp (Resume) nếu bị rớt mạng giữa chừng — đừng bắt khách chụp lại CCCD từ đầu.",
          "Kiểm tra quy định xác thực sinh trắc học (QĐ 2345 NHNN) cho ngưỡng giao dịch đơn lẻ và tổng giao dịch trong ngày."
        ]
      },
      {
        id: "s4-l2",
        title: "4.2 Tài khoản thanh toán (CASA) & 3 con đường chuyển tiền",
        duration: "10 phút đọc",
        tags: ["CASA", "NAPAS 247", "VietQR", "CITAD"],
        poCore: "Chuyển tiền và thanh toán là tính năng khách dùng mỗi ngày. PO cần nắm rõ 2 loại số dư (để không báo sai tiền khách được tiêu) và đặc thù của 3 kênh chuyển tiền phổ biến tại Việt Nam.",
        translate: [
          { dev: "Ledger vs Available Balance", po: "Số dư thực (tổng tiền trên sổ) vs Số dư khả dụng (tiền thực sự được mang đi tiêu sau khi trừ phần đang bị phong tỏa/tạm giữ)." },
          { dev: "NAPAS 247 / VietQR", po: "Chuyển nhanh liên ngân hàng 24/7 (kể cả cuối tuần), hạn mức dưới 500 triệu/lần." },
          { dev: "Chuyển thường CITAD", po: "Chạy theo phiên giờ hành chính, dùng cho khoản tiền rất lớn (tỷ đồng) hoặc chuyển cho doanh nghiệp/kho bạc." }
        ],
        visual: {
          type: "grid",
          title: "Phân biệt nhanh 3 kênh chuyển tiền khi thiết kế sản phẩm",
          items: [
            { badge: "Nội bộ (T24)", tone: "success", title: "Cùng ngân hàng", desc: "Xong tức thì trong T24, không qua bên thứ 3, miễn phí và hầu như không bị treo giao dịch." },
            { badge: "NAPAS 247 / QR", tone: "primary", title: "Liên ngân hàng 24/7", desc: "Phổ biến nhất trên App. Có rủi ro ngân hàng nhận bảo trì hoặc Timeout cần đối soát T+1." },
            { badge: "CITAD", tone: "warning", title: "Giá trị lớn / Giờ hành chính", desc: "Chú ý giờ cắt phiên (Cut-off time): khách chuyển sau giờ hành chính thì sáng ngày làm việc sau tiền mới đi." }
          ]
        },
        prdActions: [
          "Trên màn hình chuyển tiền, luôn hiển thị và kiểm tra điều kiện dựa trên **Số dư khả dụng** (và giải thích rõ nếu khách có tiền đang bị phong tỏa).",
          "Quy định rõ thông báo khi khách chuyển CITAD ngoài giờ hành chính hoặc khi ngân hàng thụ hưởng đang bảo trì trên NAPAS."
        ]
      },
      {
        id: "s4-l3",
        title: "4.3 Nghiệp vụ Thẻ: Hạn mức, 2 pha quẹt thẻ, Sao kê & Khiếu nại",
        duration: "12 phút đọc",
        tags: ["Thẻ tín dụng", "Sao kê", "Trả góp", "Tra soát"],
        poCore: "Sản phẩm Thẻ có rất nhiều câu hỏi từ khách hàng vì tiền quẹt thẻ không chốt ngay trong 1 bước như chuyển khoản, và thẻ tín dụng có nhiều khái niệm riêng về hạn mức, sao kê và thứ tự trả nợ.",
        translate: [
          { dev: "Open-to-Buy (OTB)", po: "Hạn mức còn lại thực tế khách được quẹt ngay lúc này (tổng hạn mức trừ đi các khoản đã chi tiêu & đang tạm giữ)." },
          { dev: "Authorization vs Clearing", po: "Quẹt thẻ có 2 pha: Pha 1 tạm giữ hạn mức ngay lúc quẹt; Pha 2 (1–3 ngày sau) mới chốt số tiền thật lên sao kê (nếu quẹt ngoại tệ, tỷ giá 2 ngày có thể lệch nhẹ!)." },
          { dev: "Chargeback (Tra soát)", po: "Quy trình khiếu nại đòi lại tiền qua Visa/Master/NAPAS khi khách bị trừ tiền oan hoặc gian lận thẻ (chạy qua BPM)." }
        ],
        visual: {
          type: "compare",
          title: "Khác biệt cốt lõi giữa Thẻ Ghi nợ & Thẻ Tín dụng",
          leftTitle: "💳 Thẻ Ghi nợ (Debit)",
          leftTone: "cyan",
          leftItems: [
            "Gắn thẳng vào tài khoản thanh toán CASA trên T24.",
            "Trong tài khoản có bao nhiêu tiêu tối đa bấy nhiêu.",
            "Không có sao kê hàng tháng, không tính lãi vay."
          ],
          rightTitle: "✨ Thẻ Tín dụng (Credit)",
          rightTone: "accent",
          rightItems: [
            "Tiêu trước trả sau theo Hạn mức được duyệt (T24 + Hệ thống Thẻ).",
            "Có Ngày chốt sao kê, Ngày đến hạn, Miễn lãi 45–55 ngày, Thanh toán tối thiểu (2–5%).",
            "Có tính năng Chuyển đổi trả góp và Thứ tự gạch nợ (Phí → Lãi → Gốc)."
          ]
        },
        prdActions: [
          "Trên lịch sử giao dịch thẻ, tách nhãn rõ 'Đang chờ xử lý' (Auth) và 'Đã lên sao kê' (Cleared) để khách hiểu tại sao giao dịch hủy/hoàn tiền chưa cộng lại ngay.",
          "Chốt rõ bảng quy tắc khóa thẻ: loại khóa nào khách tự mở được trên App (khóa tạm), loại nào phải gọi tổng đài (khóa gian lận/quá hạn)."
        ]
      },
      {
        id: "s4-l4",
        title: "4.4 Cho vay (Duyệt qua BPM) & Tiết kiệm Online (Trên T24)",
        duration: "10 phút đọc",
        tags: ["Cho vay LOS", "Tiết kiệm", "Phong tỏa sổ"],
        poCore: "Hai sản phẩm tạo doanh thu và huy động vốn cốt lõi của ngân hàng. Với Cho vay, trọng tâm của PO là giảm thời gian chờ duyệt mà vẫn chặt rủi ro; với Tiết kiệm, trọng tâm là tính lãi & đáo hạn không sai sót.",
        translate: [
          { dev: "Maker – Checker trên BPM", po: "Nguyên tắc 2 mắt: 1 người lập/thẩm định hồ sơ, 1 cấp cao hơn phê duyệt — tránh gian lận nội bộ." },
          { dev: "Tra cứu CIC", po: "Hỏi trung tâm thông tin tín dụng quốc gia xem khách có đang nợ xấu ở ngân hàng khác không." },
          { dev: "Phong tỏa sổ (Pledge / Lien)", po: "Sổ tiết kiệm đang dùng làm tài sản đảm bảo cho khoản vay hoặc thẻ tín dụng → CẤM cho khách rút trước hạn!" }
        ],
        visual: {
          type: "compare",
          title: "Điểm PO cần chú ý ở 2 sản phẩm này",
          leftTitle: "🏠 Sản phẩm Cho vay (BPM + T24)",
          leftTone: "primary",
          leftItems: [
            "Cần công cụ ước tính số tiền trả hàng tháng minh bạch trước khi khách nộp hồ sơ.",
            "Hồ sơ đã duyệt quá thời hạn hiệu lực (VD: 30 ngày chưa ký) phải tự hết hạn.",
            "Gắn lịch nhắc trả nợ trước hạn để khách không bị nhảy nhóm nợ xấu."
          ],
          rightTitle: "🏦 Tiết kiệm Online (MCS + T24)",
          rightTone: "success",
          rightItems: [
            "Hiển thị rõ 3 lựa chọn đáo hạn (Tái tục gốc+lãi / Gốc tái tục, lãi về TK / Tất toán hết).",
            "Cảnh báo rõ nếu tất toán trước hạn chỉ hưởng lãi không kỳ hạn.",
            "BẮT BUỘC chặn tất toán các sổ đang bị phong tỏa/cầm cố trên T24!"
          ]
        },
        prdActions: [
          "Với mọi tính năng rút/tất toán tiết kiệm online, luôn đưa điều kiện kiểm tra sổ đang cầm cố vào dòng đầu tiên của Acceptance Criteria.",
          "Chốt rõ quy tắc xử lý khi ngày đáo hạn sổ tiết kiệm hoặc ngày trả nợ vay rơi vào Thứ 7 / Chủ nhật / Ngày lễ."
        ]
      },
      {
        id: "s4-l5",
        title: "4.5 Tiền đi đâu về đâu? Kế toán Nợ/Có & Đối soát cuối ngày cho PO",
        duration: "10 phút đọc",
        tags: ["Kế toán GL", "Đối soát T+1", "Vận hành"],
        poCore: "Nhiều tính năng làm xong đẹp long lanh nhưng bị Kế toán và Vận hành chặn không cho lên Production vì... thiếu thiết kế hạch toán và file đối soát! Hiểu nguyên tắc cơ bản giúp bạn chốt êm với Kế toán ngay từ đầu.",
        translate: [
          { dev: "Tài khoản GL trung gian", po: "Cái 'khay tiền tạm' nằm giữa T24 và Hệ thống Thẻ/NAPAS. Cuối ngày đối soát khớp hết thì số dư khay tạm phải về đúng 0 đồng." },
          { dev: "Đối soát T+1", po: "Sáng hôm sau hệ thống tự so file giao dịch hôm qua giữa T24 – MCS – Thẻ/NAPAS để tìm ra giao dịch bị lệch." },
          { dev: "Lệch Cut-off time", po: "Giao dịch lúc 23:30 nằm ở ngày hôm nay của T24 nhưng sang ngày mai của Thẻ → không phải mất tiền, sẽ khớp vào file ngày kế tiếp." }
        ],
        visual: {
          type: "grid",
          title: "3 tình huống lệch đối soát Vận hành phải xử lý mỗi sáng",
          items: [
            { badge: "Khách thiệt", tone: "error", title: "T24 đã trừ – Thẻ/NAPAS chưa có", desc: "Ưu tiên xử lý nhanh nhất: đẩy sang BPM hoàn tiền lại cho khách đúng cam kết SLA." },
            { badge: "Ngân hàng thiệt", tone: "warning", title: "Thẻ/NAPAS đã cộng – T24 chưa trừ", desc: "Kế toán & Vận hành kiểm tra trích nợ bù hoặc hạch toán điều chỉnh." },
            { badge: "Lệch giờ cắt ngày", tone: "cyan", title: "Giao dịch sát nửa đêm", desc: "Hệ thống tự giữ treo chờ khớp ở phiên đối soát hôm sau, tránh hoàn tiền nhầm." }
          ]
        },
        prdActions: [
          "Mời đại diện **Kế toán** và **Vận hành (Ops)** vào review sớm mọi tính năng có dòng tiền để chốt: tài khoản GL hạch toán, phí/VAT, và mẫu file đối soát T+1.",
          "Yêu cầu các hệ thống truyền chung 1 mã tham chiếu duy nhất để Vận hành đối soát tự động được thay vì dò tay bằng Excel."
        ]
      }
    ],
    doneCriteria: [
      "Phân biệt rành mạch Số dư thực vs Số dư khả dụng, và 2 pha quẹt thẻ (Auth vs Clearing).",
      "Nắm rõ quy định chặn tất toán sổ tiết kiệm đang cầm cố & xác thực sinh trắc học NHNN.",
      "Nhớ mời Kế toán & Vận hành chốt hạch toán GL + đối soát T+1 trước khi phát triển."
    ],
    practice: "Sang tab [Sản phẩm Bank] đọc chi tiết đúng 2 dòng sản phẩm gắn với dự án bạn đang làm để bỏ túi bộ Edge-cases thực tế."
  },

  /* ========================================================================
     GIAI ĐOẠN 5: PO NGÂN HÀNG THỜI ĐẠI AI
     ======================================================================== */
  {
    id: "stage-5",
    number: 5,
    weeks: "Tuần 14 – 16",
    badge: "PO Ngân hàng thời đại AI",
    badgeClass: "badge-warning",
    title: "Giai đoạn 5: Ứng dụng AI đúng chỗ, an toàn & tăng tốc làm PO",
    goal: "Biết chọn bài toán AI tạo ra giá trị thật (tránh làm theo phong trào), kiểm soát rủi ro dữ liệu khách hàng và tận dụng AI hỗ trợ công việc hằng ngày.",
    lessons: [
      {
        id: "s5-l1",
        title: "5.1 Chọn đúng việc cho AI — và việc nào CẤM giao cho AI?",
        duration: "8 phút đọc",
        tags: ["Chiến lược AI", "RAG", "An toàn dữ liệu"],
        poCore: "AI không phải chiếc đũa thần cho mọi bài toán. Giá trị của PO thời AI là biết đặt AI vào đúng chỗ tạo ROI cao (đọc hồ sơ, tra cứu quy trình, hỗ trợ CSKH/RM) và tuyệt đối giữ các phép tính tiền bạc ở hệ thống quy tắc chính xác 100%.",
        translate: [
          { dev: "RAG (Tìm tài liệu nội bộ)", po: "Cho AI 'thi mở sách' bằng chính văn bản quy định mới nhất của ngân hàng để trả lời có trích dẫn nguồn, hạn chế bịa chuyện." },
          { dev: "PII Masking & AI Gateway", po: "Lớp lọc tự động che tên, CCCD, số thẻ của khách hàng trước khi gửi sang AI để không lộ bí mật ngân hàng." },
          { dev: "Phân quyền RBAC trong AI", po: "Nhân viên chi nhánh chỉ hỏi được tài liệu chi nhánh, không thể hỏi AI moi ra tài liệu mật của khối Quản trị rủi ro." }
        ],
        visual: {
          type: "compare",
          title: "Phân ranh giới rõ: NÊN dùng AI vs KHÔNG NÊN dùng AI",
          leftTitle: "✅ Rất nên dùng GenAI / RAG",
          leftTone: "success",
          leftItems: [
            "Trợ lý nội bộ cho CSKH / RM tra cứu nhanh biểu phí, ưu đãi thẻ, quy trình.",
            "Tóm tắt bộ hồ sơ vay dài 50 trang trên BPM để thẩm định viên đọc nhanh hơn.",
            "Soạn sẵn câu trả lời gợi ý cho tổng đài viên (con người kiểm tra trước khi gửi)."
          ],
          rightTitle: "❌ Tuyệt đối KHÔNG giao cho GenAI",
          rightTone: "error",
          rightItems: [
            "Tính lãi suất, tính phí phạt, hạch toán Nợ/Có (phải dùng luật cứng chính xác 100%).",
            "Tự ý duyệt vay hoặc khóa tài khoản khách hàng mà không có kiểm soát.",
            "Đẩy dữ liệu khách hàng thật (CCCD, số dư) lên các trang AI công cộng!"
          ]
        },
        prdActions: [
          "Ưu tiên triển khai theo lộ trình an toàn: Trợ lý nội bộ (Internal Copilot) → Hỗ trợ có người duyệt (BPM) → Mở ra cho khách hàng cuối.",
          "Kéo Risk / Legal / InfoSec vào ngay từ bước lên ý tưởng AI để chốt vùng lưu trữ dữ liệu và phân quyền tài liệu."
        ]
      },
      {
        id: "s5-l2",
        title: "5.2 Làm sao nghiệm thu tính năng AI khi nó không chính xác 100%?",
        duration: "8 phút đọc",
        tags: ["Nghiệm thu AI", "Chất lượng", "ROI"],
        poCore: "Với tính năng chuyển tiền, sai 1 đồng là không đạt. Nhưng với trợ lý AI, câu trả lời có thể diễn đạt khác nhau mỗi lần. PO cần một cách nghiệm thu mới: chấm điểm bằng bộ câu hỏi thật và đặt sẵn 'lan can an toàn'.",
        translate: [
          { dev: "Golden Dataset (Bộ Eval)", po: "Bộ 50–100 câu hỏi hóc búa nhất lấy từ thực tế CSKH/nghiệp vụ kèm đáp án chuẩn — cho AI 'thi thử' đạt >= 95% mới cho ra mắt!" },
          { dev: "Guardrails (Lan can)", po: "Cơ chế chặn tự động khi AI định bịa thông tin, trả lời ngoài phạm vi ngân hàng hoặc làm lộ dữ liệu nhạy cảm." },
          { dev: "Fallback an toàn", po: "Khi AI không chắc chắn, phải nói 'Tôi chưa có đủ thông tin' và chuyển ngay sang nhân viên thật (cấm đoán bừa!)." }
        ],
        visual: {
          type: "grid",
          title: "4 tiêu chí PO cần ghi vào Acceptance Criteria của tính năng AI",
          items: [
            { badge: "1. Độ chính xác", tone: "success", title: "Chấm trên bộ đề thật", desc: "Đạt >= 95% câu trả lời đúng trên bộ 100 câu hỏi nghiệp vụ; tỷ lệ bịa đặt < 2%." },
            { badge: "2. Có trích nguồn", tone: "primary", title: "Kiểm chứng được ngay", desc: "Mỗi câu trả lời phải đính kèm tên văn bản / mục quy định gốc để nhân viên đối chiếu." },
            { badge: "3. Tốc độ & Thoát hiểm", tone: "cyan", title: "Chữ chạy mượt + Handoff", desc: "Chữ đầu tiên hiện trong < 1.5 giây; luôn có nút chuyển sang chuyên viên khi không chắc." },
            { badge: "4. Hiệu quả (ROI)", tone: "warning", title: "Tính rõ chi phí vận hành", desc: "So sánh chi phí chạy AI mỗi tháng với số phút tiết kiệm được cho đội CSKH / Thẩm định." }
          ]
        },
        prdActions: [
          "Đừng nghiệm thu AI bằng cách hỏi thử 3 câu cảm tính — hãy phối hợp với CSKH/Nghiệp vụ tạo sẵn 50–100 câu hỏi chuẩn ngay từ đầu dự án.",
          "Yêu cầu lưu đầy đủ lịch sử hỏi – đáp của AI (Audit Trail) phục vụ kiểm toán và cải tiến chất lượng sau Go-live."
        ]
      },
      {
        id: "s5-l3",
        title: "5.3 Dùng AI làm trợ lý giúp PO làm việc nhanh & sắc hơn gấp 3",
        duration: "6 phút đọc",
        tags: ["Năng suất PO", "Viết PRD", "Review"],
        poCore: "Bạn không cần phải giỏi code mới trở thành Technical PO xuất sắc. Khi đã nắm chắc tư duy hệ thống và nghiệp vụ ngân hàng, AI sẽ giúp bạn gánh phần nặng nhọc: đọc tài liệu kỹ thuật, dựng sơ đồ và rà lỗi PRD.",
        translate: [
          { dev: "Dịch tài liệu kỹ thuật", po: "Đưa bảng dữ liệu (đã xóa thông tin mật) nhờ AI giải thích bằng tiếng Việt dễ hiểu xem thiếu trường nào." },
          { dev: "Phản biện PRD tự động", po: "Nhờ AI đóng vai Solution Architect & Kiểm toán nội bộ soi xem PRD của bạn còn sót trường hợp lỗi hay đối soát nào không." }
        ],
        visual: {
          type: "grid",
          title: "4 việc PO có thể dùng AI hỗ trợ ngay ngày mai",
          items: [
            { badge: "Việc 1", tone: "primary", title: "Soi lỗ hổng PRD", desc: "Nhờ AI rà xem PRD đã đủ kịch bản: bấm đúp, không đủ tiền, 504 Timeout, giờ COB T24 và đối soát T+1 chưa." },
            { badge: "Việc 2", tone: "cyan", title: "Sinh bộ kịch bản UAT", desc: "Từ mô tả tính năng, nhờ AI liệt kê 15 tình huống biên để đưa vào Acceptance Criteria và test Postman." },
            { badge: "Việc 3", tone: "accent", title: "Vẽ nháp sơ đồ luồng", desc: "Kể luồng nghiệp vụ bằng tiếng Việt → nhờ AI vẽ sơ đồ luồng và vòng đời trạng thái để mang đi họp." },
            { badge: "Việc 4", tone: "error", title: "Nguyên tắc đỏ về bảo mật", desc: "TUYỆT ĐỐI không dán dữ liệu khách hàng thật, tên hệ thống nội bộ nhạy cảm hay tài liệu mật lên AI công cộng!" }
          ]
        },
        prdActions: [
          "Kiểm tra xem ngân hàng mình đã cấp công cụ AI nội bộ (Enterprise AI) nào được phép dùng cho tài liệu công việc chưa.",
          "Dùng tab [Quiz & Sổ tay] ngay trên app này để kiểm tra lại toàn bộ kiến thức qua 10 tình huống thực chiến!"
        ]
      }
    ],
    doneCriteria: [
      "Biết chọn bài toán AI phù hợp (RAG nội bộ / tóm tắt hồ sơ) và tránh giao phép tính tiền bạc cho GenAI.",
      "Biết đặt tiêu chí nghiệm thu AI bằng bộ câu hỏi chuẩn (Golden Dataset), trích dẫn nguồn và Fallback.",
      "Hoàn thành 10 câu Quiz thực chiến tại tab [Quiz & Sổ tay] đạt từ 8/10 trở lên."
    ],
    practice: "Sang tab [Quiz & Sổ tay], làm thử 10 câu hỏi tình huống thực chiến và copy bảng Checklist 12 điểm Review SA/Dev để dùng ngay cho buổi họp sắp tới!"
  }
];
