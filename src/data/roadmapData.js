export { ROADMAP_STAGES } from "./roadmapStages.js";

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
