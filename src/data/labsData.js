/* ==========================================================================
   BankTech PO Academy — Architecture Flow Simulator & Postman API Lab Data
   ========================================================================== */

export const SIM_SYSTEM_NODES = {
  app: {
    short: "App",
    name: "Mobile App / Web Banking (Client)",
    role: "Giao diện tương tác trực tiếp với khách hàng: nhập liệu, chụp eKYC, xác thực sinh trắc học/SmartOTP, hiển thị trạng thái giao dịch.",
    owns: "UI State tạm thời, JWT Access Token (lưu an toàn trong Keystore/Keychain), Device Fingerprint.",
    protocols: "HTTPS (TLS 1.3), REST/JSON, Push Notification (FCM/APNs).",
    poTip: "Luôn yêu cầu App sinh `Idempotency-Key` cho mỗi lần khách bấm nút tạo giao dịch tiền, đồng thời khóa nút (disable button) chống bấm đúp."
  },
  bff: {
    short: "BFF",
    name: "BFF — Backend for Frontend",
    role: "Lớp mặt tiền phục vụ riêng cho từng kênh (Mobile BFF, Web BFF). Xác thực JWT/Session, rate-limit, gom dữ liệu từ nhiều MCS rồi cắt gọt JSON cho gọn màn hình App.",
    owns: "Session/Token mapping, UI-friendly response cache ngắn hạn. Không chứa nghiệp vụ lõi phức tạp và không gọi thẳng T24/Thẻ.",
    protocols: "Đón HTTPS từ App → gọi REST/gRPC nội bộ sang MCS Tích hợp.",
    poTip: "Đừng nhồi logic hạch toán hay gọi thẳng T24 vào BFF. Khi đổi giao diện màn hình App, sửa ở BFF để không làm ảnh hưởng MCS dùng chung."
  },
  mcs: {
    short: "MCS",
    name: "MCS Tích hợp (Microservices / Integration Layer)",
    role: "Bộ não điều phối (Orchestrator) & chuyển đổi giao thức (Adapter). Nối BFF với BPM, T24, Thẻ; quản lý Idempotency, Saga/Reverse, bắn sự kiện bất đồng bộ qua Kafka.",
    owns: "Digital Transaction DB (lịch sử & trạng thái giao dịch), Redis (cache, khóa chống trùng), Kafka Topics (thông báo, audit log, đẩy dữ liệu AI).",
    protocols: "REST/JSON, Kafka Events, gọi T24 (IRIS/OFS/SOAP), gọi CMS (REST/ISO 8583), gọi BPM (REST/Webhook).",
    poTip: "Đây là nơi Tech PO làm việc sát nhất! Luôn định nghĩa rõ State Machine, kịch bản Timeout từng hệ thống con và cơ chế bù trừ (Saga/Inquiry)."
  },
  bpm: {
    short: "BPM",
    name: "BPM — Business Process Management",
    role: "Động cơ chạy quy trình nghiệp vụ nhiều bước, kéo dài (Long-running workflow): chấm điểm tự động, duyệt nhiều cấp (Maker-Checker), giao việc cho thẩm định/vận hành (Human Task), quản lý SLA & tra soát.",
    owns: "Hồ sơ quy trình (Process Instance), lịch sử phê duyệt (Audit Trail), danh sách Task tồn đọng, SLA.",
    protocols: "REST API khởi tạo/truy vấn hồ sơ; Webhook hoặc Kafka Event báo ngược kết quả duyệt về MCS.",
    poTip: "Không đẩy giao dịch chuyển tiền tức thì (< 2s) qua BPM. Chỉ dùng BPM khi có phê duyệt, rẽ nhánh phức tạp, cần người xử lý ngoại lệ hoặc có SLA theo giờ/ngày."
  },
  t24: {
    short: "T24",
    name: "T24 — Temenos Core Banking",
    role: "Hệ thống sổ cái lõi (System of Record): quản lý CIF, tài khoản thanh toán/tiết kiệm (CASA/Deposits), số dư thực, hạch toán Nợ/Có chuẩn ACID, khoản vay và hạn mức tín dụng (Limit/AA).",
    owns: "Dữ liệu gốc về Khách hàng (CIF), Tài khoản, Số dư, Bút toán hạch toán (FT), Hạn mức tín dụng.",
    protocols: "Temenos IRIS (REST), OFS (Open Financial Services), SOAP/XML qua lớp MCS Adapter.",
    poTip: "T24 có giới hạn chịu tải và có tiến trình COB cuối ngày. Hạn chế query thừa vào T24; luôn kiểm tra tính năng có chạy ổn trong khung giờ COB không."
  },
  card: {
    short: "Thẻ (CMS)",
    name: "Hệ thống Thẻ (Card Management System)",
    role: "Quản lý toàn bộ vòng đời thẻ: phát hành thẻ ảo & vật lý, quản lý PAN/CVV/PIN (HSM), khóa/mở thẻ, theo dõi dư nợ & hạn mức khả dụng (Open-to-Buy), sao kê và kết nối chuyển mạch NAPAS/Visa/Mastercard.",
    owns: "Card Contract, Card Status & Block Reason, Hạn mức khả dụng thẻ, Dư nợ sao kê, Giao dịch thẻ.",
    protocols: "CMS REST/SOAP API (nội bộ qua MCS), ISO 8583 (real-time với chuyển mạch), Batch file (đối soát Clearing).",
    poTip: "Phân biệt rõ 'Số dư CASA ở T24' và 'Hạn mức khả dụng/Dư nợ ở CMS'. Mọi dữ liệu PAN/CVV phải tuân thủ PCI-DSS (masking, cấm ghi log dạng rõ)."
  }
};

export const SIM_SCENARIOS = [
  {
    id: "credit-card",
    label: "1. Mở Thẻ Tín Dụng (5 hệ thống)",
    happy: [
      {
        title: "Khách nộp hồ sơ & eKYC trên App",
        from: "app", to: "bff", edge: "edge-app-bff",
        type: "sync", badge: "Sync HTTPS", edgeLabel: "POST /cards/apply",
        state: "DRAFT", stateColor: "neutral",
        business: "Khách chọn dòng thẻ tín dụng, xác thực CCCD/khuôn mặt (eKYC), nhập thu nhập và bấm 'Đăng ký mở thẻ'.",
        endpoint: "POST /bff/v1/credit-cards/applications",
        db: "App sinh `idempotency_key` duy nhất cho lần bấm nút này.",
        payload: `{\n  "idempotency_key": "apply-8821-uuid",\n  "product_code": "VISA_PLATINUM",\n  "ekyc_session_id": "ekyc_99201",\n  "declared_income": 35000000\n}`,
        poChecks: [
          "Chốt rõ field bắt buộc và validate định dạng ngay trên App.",
          "Cho phép lưu nháp (Draft) nếu khách mất mạng giữa chừng để quay lại điền tiếp."
        ]
      },
      {
        title: "BFF xác thực JWT & chuyển tiếp sang MCS",
        from: "bff", to: "mcs", edge: "edge-bff-mcs",
        type: "sync", badge: "Sync REST", edgeLabel: "Forward + CIF",
        state: "RECEIVED", stateColor: "primary",
        business: "BFF kiểm tra JWT hợp lệ, giải mã ra `cif` của user đang đăng nhập (không tin `cif` từ App gửi lên) rồi chuyển sang MCS Tích hợp.",
        endpoint: "POST /mcs/card-origination/v1/applications",
        db: "BFF đọc phiên từ Redis; sinh `X-Trace-Id` gắn xuyên suốt chuỗi gọi.",
        payload: `{\n  "trace_id": "trc-7741a",\n  "cif": "10293847",\n  "channel": "MOBILE_APP",\n  "product_code": "VISA_PLATINUM"\n}`,
        poChecks: [
          "`cif` bắt buộc lấy từ JWT tại BFF để ngăn giả mạo chủ tài khoản.",
          "Gắn `trace_id` xuyên suốt từ BFF → MCS → BPM/T24/Thẻ để tra log nhanh."
        ]
      },
      {
        title: "MCS truy vấn T24 lấy hồ sơ tín dụng (Pre-check)",
        from: "mcs", to: "t24", edge: "edge-mcs-t24",
        type: "sync", badge: "Sync T24 IRIS", edgeLabel: "GET CIF & CASA",
        state: "PRE_CHECKING", stateColor: "primary",
        business: "MCS gọi T24 lấy thông tin định danh gốc (CIF), nhóm nợ hiện tại và số dư CASA bình quân để sàng lọc sớm điều kiện mở thẻ.",
        endpoint: "GET /t24-iris/v1/customers/10293847/credit-profile",
        db: "Read-only từ T24 (ưu tiên Read-Replica/Cache nếu có).",
        payload: `// Response từ T24\n{\n  "cif": "10293847",\n  "kyc_status": "VERIFIED",\n  "debt_group": 1,\n  "avg_casa_6m": 82000000\n}`,
        poChecks: [
          "Định nghĩa Knock-out rules (VD: nhóm nợ >= 2 từ chối ngay, không đẩy sang BPM tốn tải thẩm định).",
          "Hỏi SA: API này có bị gián đoạn khi T24 chạy COB không?"
        ]
      },
      {
        title: "MCS lưu DB & khởi tạo luồng thẩm định trên BPM",
        from: "mcs", to: "bpm", edge: "edge-mcs-bpm",
        type: "sync", badge: "Sync REST → BPM", edgeLabel: "Start Workflow",
        state: "UNDER_REVIEW", stateColor: "warning",
        business: "MCS lưu hồ sơ vào DB kênh số (`UNDER_REVIEW`), gọi BPM khởi tạo Process Instance rồi trả ngay cho App màn hình 'Đang xét duyệt'.",
        endpoint: "POST /bpm/v1/processes/credit-card-approval/start",
        db: "MCS ghi bảng `card_applications (status = UNDER_REVIEW, bpm_case_id = CASE-5021)`.",
        payload: `{\n  "application_id": "APP-2026-0091",\n  "cif": "10293847",\n  "credit_profile": { "debt_group": 1, "avg_casa_6m": 82000000 }\n}`,
        poChecks: [
          "Chặn nộp trùng: nếu khách đã có hồ sơ `UNDER_REVIEW` cùng dòng thẻ thì không cho tạo hồ sơ mới.",
          "Hiển thị rõ SLA cam kết thời gian duyệt cho khách trên App."
        ]
      },
      {
        title: "BPM chấm điểm / duyệt & bắn Webhook về MCS",
        from: "bpm", to: "mcs", edge: "edge-bpm-mcs",
        type: "async", badge: "Async Webhook", edgeLabel: "APPROVED (50tr)",
        state: "APPROVED", stateColor: "success",
        business: "BPM chạy Scorecard tự động (hoặc giao Human Task cho thẩm định viên). Khi duyệt xong hạn mức 50 triệu, BPM gọi bất đồng bộ Webhook/Kafka trả kết quả về MCS.",
        endpoint: "POST /mcs/card-origination/v1/callbacks/bpm-decision",
        db: "BPM lưu Audit Trail; MCS cập nhật `status = APPROVED, approved_limit = 50000000`.",
        payload: `{\n  "bpm_case_id": "CASE-5021",\n  "decision": "APPROVED",\n  "approved_limit": 50000000,\n  "approver_id": "AUTO_SCORE_V2"\n}`,
        poChecks: [
          "Bao phủ đủ mọi nhánh kết quả BPM: `APPROVED`, `REJECTED` (có lý do), `NEED_MORE_DOCS`.",
          "Webhook phải có xác thực chữ ký & cơ chế retry nếu MCS tạm thời bận."
        ]
      },
      {
        title: "MCS gọi T24 mở Hạn mức tín dụng (Limit)",
        from: "mcs", to: "t24", edge: "edge-mcs-t24",
        type: "sync", badge: "Sync T24 IRIS", edgeLabel: "Create Limit 50tr",
        state: "LIMIT_CREATED", stateColor: "primary",
        business: "MCS gọi T24 tạo bản ghi Hạn mức tín dụng 50 triệu gắn với CIF khách hàng để kiểm soát rủi ro tập trung trên Core Banking.",
        endpoint: "POST /t24-iris/v1/limits/credit-card",
        db: "T24 tạo Limit chuẩn ACID; MCS lưu `t24_limit_ref` để đồng bộ sang CMS hoặc hủy bù trừ nếu lỗi.",
        payload: `{\n  "cif": "10293847",\n  "limit_product": "CC_UNSECURED",\n  "currency": "VND",\n  "amount": 50000000\n}`,
        poChecks: [
          "Mở Limit T24 trước để lấy `t24_limit_ref` truyền sang Hệ thống Thẻ (CMS).",
          "Lưu `t24_limit_ref` trong DB MCS để đối chiếu & xử lý ngoại lệ."
        ]
      },
      {
        title: "MCS gọi Hệ thống Thẻ (CMS) phát hành thẻ ảo",
        from: "mcs", to: "card", edge: "edge-mcs-card",
        type: "sync", badge: "Sync CMS API", edgeLabel: "Issue Virtual Card",
        state: "CARD_ISSUED", stateColor: "success",
        business: "MCS gọi CMS khởi tạo hợp đồng thẻ kèm `t24_limit_ref`, phát hành thẻ ảo dùng ngay và đẩy lệnh in thẻ vật lý.",
        endpoint: "POST /cms/v1/cards/issue",
        db: "CMS tạo Card Contract & PAN/CVV mã hóa trong HSM; MCS chỉ lưu `card_id` và `masked_pan`.",
        payload: `{\n  "cif": "10293847",\n  "t24_limit_ref": "LIM.10293847.01",\n  "credit_limit": 50000000,\n  "issue_virtual": true\n}`,
        poChecks: [
          "PCI-DSS: MCS tuyệt đối không lưu PAN đầy đủ hay CVV dạng chữ thường vào DB hoặc Log.",
          "Chốt trạng thái mặc định của thẻ ảo (dùng ngay hay cần khách bấm kích hoạt + đặt PIN)."
        ]
      },
      {
        title: "MCS bắn Kafka Push Notification & đồng bộ App",
        from: "mcs", to: "bff", edge: "edge-mcs-bff",
        type: "async", badge: "Async Kafka + Push", edgeLabel: "Notify & Sync UI",
        state: "COMPLETED", stateColor: "success",
        business: "MCS chốt hồ sơ `COMPLETED`, đẩy sự kiện vào Kafka để gửi Push/SMS chúc mừng. Khách mở App thấy ngay thẻ ảo mới mở.",
        endpoint: "Kafka Topic: card.origination.completed → Push Notification",
        db: "MCS chốt `status = COMPLETED`; đẩy dữ liệu sang kho báo cáo/AI.",
        payload: `{\n  "event": "CARD_ISSUED_SUCCESS",\n  "cif": "10293847",\n  "masked_pan": "4111-****-****-8899",\n  "limit": 50000000\n}`,
        poChecks: [
          "Tách riêng Async: nếu gửi Push/SMS lỗi, kết quả phát hành thẻ vẫn là THÀNH CÔNG."
        ]
      }
    ],
    error: [
      {
        title: "T24 đã mở Limit 50tr thành công, chuẩn bị sang CMS",
        from: "mcs", to: "t24", edge: "edge-mcs-t24",
        type: "sync", badge: "T24 Limit Active", edgeLabel: "Limit 50tr OK",
        state: "LIMIT_CREATED", stateColor: "primary",
        business: "BPM đã duyệt và T24 đã tạo thành công Limit 50 triệu (`LIM.10293847.01`). Bây giờ MCS gọi bước cuối sang Hệ thống Thẻ (CMS).",
        endpoint: "T24 Limit Ref: LIM.10293847.01 (Active)",
        db: "MCS ghi nhận `status = LIMIT_CREATED`.",
        payload: `{\n  "application_id": "APP-2026-0091",\n  "t24_limit_ref": "LIM.10293847.01",\n  "status": "LIMIT_CREATED"\n}`,
        poChecks: [
          "Đây là ranh giới giao dịch phân tán nhạy cảm nhất giữa 2 hệ thống lõi T24 và CMS."
        ]
      },
      {
        title: "LỖI: MCS gọi Hệ thống Thẻ (CMS) bị 504 Timeout!",
        from: "mcs", to: "card", edge: "edge-mcs-card",
        type: "error", badge: "504 Gateway Timeout", edgeLabel: "CMS Timeout (30s)",
        state: "PENDING_ISSUE", stateColor: "error",
        business: "Quá 30 giây không thấy CMS phản hồi. MCS KHÔNG BIẾT thẻ đã được CMS tạo thành công hay chưa!",
        endpoint: "POST /cms/v1/cards/issue → 504 TIMEOUT",
        db: "MCS chuyển `status = PENDING_CARD_ISSUE` (tuyệt đối không đánh FAILED hay retry mù).",
        payload: `{\n  "error": "READ_TIMEOUT",\n  "upstream": "CMS_CORE",\n  "t24_limit_ref": "LIM.10293847.01",\n  "warning": "Unknown card state on CMS"\n}`,
        poChecks: [
          "Cấm tự Retry mù nếu CMS chưa hỗ trợ Idempotency — rất dễ phát hành đúp 2 thẻ!",
          "App hiển thị: 'Hồ sơ đã được duyệt, hệ thống đang hoàn tất khởi tạo thẻ'."
        ]
      },
      {
        title: "MCS chạy Background Job Inquiry kiểm tra CMS",
        from: "mcs", to: "card", edge: "edge-card-mcs",
        type: "async", badge: "Retry Inquiry Job", edgeLabel: "GET /cards/inquiry",
        state: "RECONCILING", stateColor: "warning",
        business: "Job của MCS gọi API truy vấn (Inquiry) sang CMS theo `application_id` để xác minh thẻ đã tồn tại hay chưa.",
        endpoint: "GET /cms/v1/cards/inquiry?external_ref=APP-2026-0091",
        db: "Ghi nhận số lần Inquiry (`retry_count = 3`).",
        payload: `{\n  "external_ref": "APP-2026-0091",\n  "cms_status": "UNREACHABLE"\n}`,
        poChecks: [
          "Luôn yêu cầu SA thiết kế API Inquiry song song với API khởi tạo.",
          "Chốt số lần retry (VD: 1p → 5p → 15p) trước khi chuyển sang người xử lý."
        ]
      },
      {
        title: "Đẩy Task ngoại lệ về BPM cho Vận hành xử lý",
        from: "mcs", to: "bpm", edge: "edge-mcs-bpm",
        type: "async", badge: "Exception → BPM", edgeLabel: "Create Ops Ticket",
        state: "MANUAL_OPS", stateColor: "warning",
        business: "Vì T24 có Limit nhưng CMS chưa có thẻ, MCS tự mở 1 Task ngoại lệ trên BPM cho Vận hành chọn: 'Tái phát hành CMS' hoặc 'Hủy Limit T24'.",
        endpoint: "POST /bpm/v1/tasks/exception-card-issuance",
        db: "MCS đổi `status = MANUAL_OPS`; BPM gán SLA 2 giờ cho Vận hành Thẻ.",
        payload: `{\n  "exception_type": "T24_OK_CMS_TIMEOUT",\n  "t24_limit_ref": "LIM.10293847.01",\n  "actions": ["RETRY_CMS_ISSUE", "CANCEL_T24_LIMIT"]\n}`,
        poChecks: [
          "Luôn thiết kế đường thoát (Exception Handling) cho Vận hành để hồ sơ không bao giờ bị chết treo trong DB."
        ]
      }
    ]
  },
  {
    id: "card-payment",
    label: "2. Thanh toán Dư nợ Thẻ (ACID & Hoàn tiền)",
    happy: [
      {
        title: "Khách xác nhận trả 5tr từ TK CASA (SmartOTP)",
        from: "app", to: "bff", edge: "edge-app-bff",
        type: "sync", badge: "Sync + SmartOTP", edgeLabel: "POST /card-payments",
        state: "INIT", stateColor: "neutral",
        business: "Khách chọn thẻ tín dụng, nhập 5.000.000đ, chọn tài khoản nguồn CASA và ký xác thực giao dịch bằng SmartOTP / Sinh trắc học.",
        endpoint: "POST /bff/v1/card-payments/execute",
        db: "App gắn `idempotency_key` duy nhất cho phiên xác nhận giao dịch này.",
        payload: `{\n  "idempotency_key": "pay-20261227-991",\n  "source_account": "001100456789",\n  "card_id": "CRD-7721",\n  "amount": 5000000,\n  "otp_signature": "sig_8a9f..."\n}`,
        poChecks: [
          "Áp dụng đúng ngưỡng xác thực SmartOTP / Sinh trắc học theo quy định NHNN.",
          "Chốt rule: có cho phép khách trả vượt dư nợ hiện tại hay không?"
        ]
      },
      {
        title: "BFF verify OTP & chuyển sang MCS",
        from: "bff", to: "mcs", edge: "edge-bff-mcs",
        type: "sync", badge: "Sync REST", edgeLabel: "Verified Request",
        state: "VALIDATED", stateColor: "primary",
        business: "BFF kiểm tra JWT và chữ ký SmartOTP khớp đúng số tiền + mã thẻ (chống chỉnh sửa gói tin) rồi gọi MCS.",
        endpoint: "POST /mcs/payments/v1/credit-card-repayment",
        db: "Đánh dấu mã OTP đã sử dụng (chống Replay Attack).",
        payload: `{\n  "idempotency_key": "pay-20261227-991",\n  "cif": "10293847",\n  "source_account": "001100456789",\n  "card_id": "CRD-7721",\n  "amount": 5000000\n}`,
        poChecks: [
          "OTP phải gắn chặt (transaction-bound) với chính số tiền và thẻ đích."
        ]
      },
      {
        title: "MCS khóa chống trùng (Redis) & ghi DB giao dịch",
        from: "mcs", to: "mcs", edge: "edge-mcs-self",
        type: "async", badge: "Redis Lock + DB", edgeLabel: "Check Idempotency",
        state: "PROCESSING", stateColor: "primary",
        business: "MCS kiểm tra `idempotency_key` trong Redis: nếu đã chạy rồi thì trả kết quả cũ. Nếu mới, MCS khóa key và tạo bản ghi giao dịch `PROCESSING`.",
        endpoint: "Internal: Redis SETNX + Insert payment_transactions",
        db: "DB MCS ghi `tx_id = TX-9001, status = PROCESSING, t24_status = PENDING, cms_status = PENDING`.",
        payload: `{\n  "tx_id": "TX-9001",\n  "idempotency_key": "pay-20261227-991",\n  "redis_lock_ttl": "300s",\n  "status": "PROCESSING"\n}`,
        poChecks: [
          "Chốt chặn sống còn chống trừ tiền 2 lần khi mạng 4G chập chờn."
        ]
      },
      {
        title: "MCS gọi T24 trừ tiền tài khoản CASA (ACID)",
        from: "mcs", to: "t24", edge: "edge-mcs-t24",
        type: "sync", badge: "Sync T24 FT", edgeLabel: "Debit CASA 5tr",
        state: "DEBITED_T24", stateColor: "primary",
        business: "MCS gọi T24 hạch toán Funds Transfer: Nợ 5.000.000đ TK khách → Có TK GL trung gian thu nợ thẻ. T24 đảm bảo đủ số dư và khóa chống âm tiền.",
        endpoint: "POST /t24-iris/v1/funds-transfers",
        db: "T24 commit bút toán ACID và trả `FT2636100421`. MCS lưu ngay `t24_ft_ref`.",
        payload: `{\n  "ft_ref": "FT2636100421",\n  "debit_account": "001100456789",\n  "credit_gl": "VND140010001",\n  "amount": 5000000,\n  "status": "SUCCESS"\n}`,
        poChecks: [
          "Chốt rõ GL trung gian thu nợ thẻ với bộ phận Kế toán.",
          "Nếu số dư không đủ / TK phong tỏa, T24 trả lỗi ngay để dừng luồng."
        ]
      },
      {
        title: "MCS gọi CMS gạch nợ & khôi phục hạn mức tức thì",
        from: "mcs", to: "card", edge: "edge-mcs-card",
        type: "sync", badge: "Sync CMS Payment", edgeLabel: "Credit Card 5tr",
        state: "CREDITED_CMS", stateColor: "success",
        business: "MCS gọi Hệ thống Thẻ ghi nhận thanh toán 5.000.000đ kèm `FT2636100421` để giảm dư nợ và cộng ngay 5 triệu vào hạn mức khả dụng (Open-to-Buy).",
        endpoint: "POST /cms/v1/cards/CRD-7721/repayments",
        db: "CMS cập nhật dư nợ/OTB và trả `cms_auth_code`.",
        payload: `{\n  "card_id": "CRD-7721",\n  "amount": 5000000,\n  "core_ft_ref": "FT2636100421",\n  "restore_limit_realtime": true\n}`,
        poChecks: [
          "Truyền `core_ft_ref` sang CMS là bắt buộc để đối soát tự động 2 đầu T24 ↔ CMS cuối ngày."
        ]
      },
      {
        title: "MCS chốt SUCCESS & trả biên lai về App",
        from: "mcs", to: "bff", edge: "edge-mcs-bff",
        type: "sync", badge: "200 OK + Kafka", edgeLabel: "Biên lai giao dịch",
        state: "SUCCESS", stateColor: "success",
        business: "MCS chốt `status = SUCCESS`, đẩy event Kafka gửi biến động số dư và trả biên lai giao dịch về App.",
        endpoint: "HTTP 200 OK → BFF → Mobile App",
        db: "Lưu snapshot kết quả gắn với `idempotency_key`.",
        payload: `{\n  "tx_id": "TX-9001",\n  "status": "SUCCESS",\n  "t24_ft_ref": "FT2636100421",\n  "new_available_limit": 42000000\n}`,
        poChecks: [
          "Hiển thị rõ mã `tx_id` / `t24_ft_ref` trên biên lai để khách dễ tra soát khi gọi tổng đài."
        ]
      }
    ],
    error: [
      {
        title: "T24 đã trừ 5.000.000đ thành công (FT2636100421)",
        from: "mcs", to: "t24", edge: "edge-mcs-t24",
        type: "sync", badge: "T24 Debited", edgeLabel: "Đã trừ 5tr ở T24",
        state: "DEBITED_T24", stateColor: "primary",
        business: "Tiền đã rời khỏi tài khoản CASA của khách trên T24 và khách có thể đã nhận tin nhắn biến động số dư '-5.000.000đ'.",
        endpoint: "T24 FT Ref: FT2636100421 (COMMITTED)",
        db: "DB MCS ghi `t24_status = SUCCESS`.",
        payload: `{\n  "tx_id": "TX-9001",\n  "t24_ft_ref": "FT2636100421",\n  "t24_status": "SUCCESS"\n}`,
        poChecks: [
          "Từ điểm này trở đi mọi lỗi đều nhạy cảm vì tiền đã trừ trên Core Banking."
        ]
      },
      {
        title: "LỖI: Gọi sang Hệ thống Thẻ (CMS) gặp lỗi / Timeout!",
        from: "mcs", to: "card", edge: "edge-mcs-card",
        type: "error", badge: "422 hoặc 504 Timeout", edgeLabel: "CMS Lỗi / Timeout!",
        state: "CMS_UNKNOWN", stateColor: "error",
        business: "Phải phân tách rõ 2 trường hợp:\n(A) CMS từ chối rõ ràng (422 Thẻ đã đóng) → chắc chắn chưa gạch nợ.\n(B) CMS bị 504 Timeout → KHÔNG RÕ đã gạch nợ hay chưa!",
        endpoint: "POST /cms/v1/cards/CRD-7721/repayments → ERROR / TIMEOUT",
        db: "MCS giữ nguyên giao dịch, ghi rõ mã lỗi để chọn nhánh Saga hay Pending.",
        payload: `{\n  "case_A": "422 CARD_CLOSED (Chắc chắn chưa nhận)",\n  "case_B": "504 TIMEOUT (Không rõ trạng thái)"\n}`,
        poChecks: [
          "Nguyên tắc vàng: Chỉ Auto-Reverse ở Case A. Cấm hoàn tiền mù ở Case B!"
        ]
      },
      {
        title: "Nhánh A (Lỗi rõ ràng): MCS gọi T24 Reverse hoàn tiền ngay",
        from: "mcs", to: "t24", edge: "edge-t24-mcs",
        type: "async", badge: "Saga Compensate", edgeLabel: "Reverse FT2636100421",
        state: "REVERSED", stateColor: "warning",
        business: "Vì biết chắc chắn CMS chưa gạch nợ, MCS chạy Saga gọi T24 đảo bút toán `FT2636100421` trả lại ngay 5 triệu cho khách.",
        endpoint: "POST /t24-iris/v1/funds-transfers/FT2636100421/reverse",
        db: "T24 ghi Có hoàn 5tr; MCS cập nhật `status = FAILED_REVERSED`.",
        payload: `{\n  "action": "AUTO_REVERSE",\n  "original_ft": "FT2636100421",\n  "reason": "CMS_REJECTED_CARD_CLOSED"\n}`,
        poChecks: [
          "Quy định luôn kịch bản nếu lệnh Reverse cũng lỗi → đẩy sang BPM/Vận hành ngay."
        ]
      },
      {
        title: "Nhánh B (Timeout): Treo PENDING → Inquiry & BPM Đối soát T+1",
        from: "mcs", to: "bpm", edge: "edge-mcs-bpm",
        type: "async", badge: "Pending → BPM Ops", edgeLabel: "Treo Đối soát T+1",
        state: "PENDING_RECON", stateColor: "error",
        business: "MCS giữ trạng thái `PENDING_RECON`, trả thông báo trên App 'Giao dịch đang chờ xử lý', đồng thời đẩy hồ sơ sang BPM để khớp file đối soát T24 ↔ CMS.",
        endpoint: "POST /bpm/v1/processes/payment-reconciliation",
        db: "Khớp file đối soát cuối ngày theo `FT2636100421`.",
        payload: `{\n  "tx_id": "TX-9001",\n  "t24_ft_ref": "FT2636100421",\n  "status": "PENDING_RECON"\n}`,
        poChecks: [
          "UI App bắt buộc có màn hình riêng cho `PENDING` — tuyệt đối không báo 'Thất bại' khiến khách bấm thanh toán lại lần 2!"
        ]
      }
    ]
  },
  {
    id: "card-lock",
    label: "3. Khóa / Mở Thẻ Khẩn Cấp (Sync vs Async)",
    happy: [
      {
        title: "Khách rơi ví, bấm 'Khóa thẻ tạm thời' trên App",
        from: "app", to: "bff", edge: "edge-app-bff",
        type: "sync", badge: "Sync HTTPS", edgeLabel: "PATCH /cards/lock",
        state: "REQUESTED", stateColor: "neutral",
        business: "Khách phát hiện mất ví, bấm gạt nút 'Khóa thẻ ngay' để chặn mọi giao dịch POS/Online.",
        endpoint: "PATCH /bff/v1/cards/CRD-7721/status",
        db: "Chưa thay đổi DB.",
        payload: `{\n  "action": "LOCK",\n  "reason": "USER_TEMP_LOCK"\n}`,
        poChecks: [
          "Khóa thẻ cần thao tác nhanh nhất có thể; ngược lại MỞ khóa thẻ cần xác thực chặt (OTP/Sinh trắc học)."
        ]
      },
      {
        title: "BFF & MCS kiểm tra quyền sở hữu thẻ (Chống IDOR)",
        from: "bff", to: "mcs", edge: "edge-bff-mcs",
        type: "sync", badge: "AuthZ Check", edgeLabel: "Verify Owner",
        state: "AUTHORIZED", stateColor: "primary",
        business: "BFF lấy `cif` từ JWT chuyển sang MCS. MCS kiểm tra `CRD-7721` có đúng thuộc `cif` này không để chặn tấn công đổi ID thẻ người khác.",
        endpoint: "PATCH /mcs/cards/v1/CRD-7721/lock",
        db: "Đối chiếu `cif ↔ card_id` từ DB/Cache.",
        payload: `{\n  "cif": "10293847",\n  "card_id": "CRD-7721",\n  "requested_status": "USER_BLOCKED"\n}`,
        poChecks: [
          "Luôn ghi rõ tiêu chí chống IDOR vào AC cho mọi API thao tác theo ID tài khoản/thẻ."
        ]
      },
      {
        title: "MCS gọi thẳng CMS — Bỏ qua T24 & BPM để đạt < 500ms!",
        from: "mcs", to: "card", edge: "edge-mcs-card",
        type: "sync", badge: "Fast Sync (<500ms)", edgeLabel: "Block Card Instant",
        state: "LOCKED", stateColor: "success",
        business: "MCS gọi thẳng Hệ thống Thẻ đổi status thành `USER_BLOCKED`. Chuyển mạch POS/Online/NAPAS chặn thẻ ngay lập tức mà không cần đi vòng qua T24 hay BPM.",
        endpoint: "POST /cms/v1/cards/CRD-7721/block",
        db: "CMS cập nhật `card_status = BLOCKED, block_code = USER_TEMP_LOCK`.",
        payload: `{\n  "card_id": "CRD-7721",\n  "block_code": "USER_TEMP_LOCK",\n  "effective": "IMMEDIATE"\n}`,
        poChecks: [
          "Phân biệt Khóa tạm thời (tự mở lại được) vs Báo mất/Khóa vĩnh viễn (phải phát hành lại thẻ mới).",
          "Chốt rõ giao dịch định kỳ (Recurring) và thẻ phụ có bị khóa cùng không."
        ]
      },
      {
        title: "MCS xóa Cache & đẩy Async Kafka (SMS/Audit Log)",
        from: "mcs", to: "mcs", edge: "edge-mcs-self",
        type: "async", badge: "Cache Invalidate + Kafka", edgeLabel: "Evict Cache + Event",
        state: "LOCKED", stateColor: "success",
        business: "MCS lập tức xóa Cache danh sách thẻ trên Redis để UI không hiện trạng thái cũ, đồng thời bắn sự kiện Async qua Kafka để gửi SMS/Email cảnh báo & ghi Audit Log.",
        endpoint: "Redis DEL cards:10293847 + Kafka card.status.changed",
        db: "Đảm bảo Cache đồng bộ tức thì với CMS.",
        payload: `{\n  "event": "CARD_LOCKED",\n  "card_id": "CRD-7721",\n  "cache_evicted": true\n}`,
        poChecks: [
          "Lỗi cực hay gặp: Quên xóa Redis cache khiến khách quay về Trang chủ vẫn thấy thẻ 'Đang hoạt động'!"
        ]
      },
      {
        title: "Trả kết quả về App trong chưa đầy 1 giây",
        from: "mcs", to: "bff", edge: "edge-mcs-bff",
        type: "sync", badge: "200 OK", edgeLabel: "Status: LOCKED",
        state: "LOCKED", stateColor: "success",
        business: "App nhận trạng thái mới cùng cờ `can_self_unlock: true` để cập nhật giao diện ổ khóa.",
        endpoint: "HTTP 200 OK → BFF → Mobile App",
        db: "Hoàn tất đồng bộ trạng thái.",
        payload: `{\n  "card_id": "CRD-7721",\n  "status": "LOCKED",\n  "can_self_unlock": true\n}`,
        poChecks: [
          "Để Backend trả cờ `can_self_unlock`, không hardcode quy tắc nghiệp vụ trên Mobile App."
        ]
      }
    ],
    error: [
      {
        title: "Khách bấm 'Mở khóa thẻ' nhưng thẻ đang bị khóa do Gian lận",
        from: "app", to: "bff", edge: "edge-app-bff",
        type: "sync", badge: "Unlock Request", edgeLabel: "PATCH /cards/unlock",
        state: "UNLOCK_REQ", stateColor: "neutral",
        business: "Khách thấy thẻ bị khóa nên bấm 'Mở khóa', nhưng thực tế đội Fraud/Risk đã khóa thẻ này vì phát hiện giao dịch bất thường.",
        endpoint: "PATCH /bff/v1/cards/CRD-7721/unlock",
        db: "Gửi kèm xác thực OTP.",
        payload: `{\n  "action": "UNLOCK",\n  "card_id": "CRD-7721"\n}`,
        poChecks: [
          "PO cần bảng Mapping Matrix giữa mọi mã `block_code` từ CMS với quyền mở khóa trên App."
        ]
      },
      {
        title: "CMS từ chối mở khóa vì `block_code = FRAUD_LOCK`",
        from: "mcs", to: "card", edge: "edge-mcs-card",
        type: "error", badge: "403 Business Rule", edgeLabel: "Denied: FRAUD_LOCK",
        state: "BLOCKED_RISK", stateColor: "error",
        business: "CMS kiểm tra mã lý do khóa là `FRAUD_LOCK` (không phải `USER_TEMP_LOCK`) nên trả 403 cấm tự mở qua kênh số.",
        endpoint: "POST /cms/v1/cards/CRD-7721/unblock → 403 FORBIDDEN",
        db: "CMS giữ nguyên khóa bảo vệ tài khoản khách.",
        payload: `{\n  "error_code": "CMS_ERR_4031",\n  "block_code": "FRAUD_LOCK",\n  "message": "Self-unblock not allowed for risk block"\n}`,
        poChecks: [
          "Tách rõ lỗi nghiệp vụ (403/422) khỏi lỗi hệ thống (500) để hiển thị đúng hướng dẫn cho khách."
        ]
      },
      {
        title: "MCS mở Ticket sang BPM & hiển thị nút gọi Tổng đài 24/7",
        from: "mcs", to: "bpm", edge: "edge-mcs-bpm",
        type: "async", badge: "Escalate → BPM", edgeLabel: "Log Fraud Ticket",
        state: "ESCALATED", stateColor: "warning",
        business: "MCS ghi nhận sự việc, đẩy ticket sang BPM cho đội Chống gian lận/CSKH gọi lại xác minh, đồng thời App hiện hộp thoại giải thích rõ ràng kèm nút gọi Hotline.",
        endpoint: "POST /bpm/v1/tickets/fraud-verification",
        db: "BPM tạo hồ sơ gọi lại xác minh chủ thẻ.",
        payload: `{\n  "cif": "10293847",\n  "card_id": "CRD-7721",\n  "ticket_type": "FRAUD_UNLOCK_CALLBACK",\n  "ui_action": "SHOW_HOTLINE_MODAL"\n}`,
        poChecks: [
          "Biến mã lỗi kỹ thuật khô khan thành trải nghiệm chăm sóc khách hàng liền mạch giữa App và BPM."
        ]
      }
    ]
  }
];

/* ==========================================================================
   INTERACTIVE POSTMAN API SANDBOX
   ========================================================================== */
export const POSTMAN_ENDPOINTS = [
  {
    id: "auth-login",
    method: "POST",
    name: "1. Đăng nhập lấy JWT Token",
    path: "https://sit-api.bank.vn/bff/v1/auth/token",
    layer: "App → BFF",
    desc: "Bước đầu tiên trong mọi Postman Collection: lấy `access_token` để gắn vào Header `Authorization` cho các API phía sau.",
    defaultHeaders: {
      "Authorization": "(Không cần cho API Login)",
      "Idempotency-Key": "",
      "X-Simulate-Fault": "NONE"
    },
    defaultBody: `{\n  "username": "0901234567",\n  "pin_hash": "sha256_valid_pin",\n  "device_id": "iphone-16-pro-991"\n}`,
    presets: [
      { label: "✓ Login chuẩn", headers: { "Authorization": "", "X-Simulate-Fault": "NONE" }, body: `{\n  "username": "0901234567",\n  "pin_hash": "sha256_valid_pin",\n  "device_id": "iphone-16-pro-991"\n}` },
      { label: "✗ Sai mã PIN (401)", headers: { "Authorization": "", "X-Simulate-Fault": "NONE" }, body: `{\n  "username": "0901234567",\n  "pin_hash": "wrong_pin",\n  "device_id": "iphone-16-pro-991"\n}` }
    ],
    simulate(req) {
      let body;
      try { body = JSON.parse(req.body || "{}"); } catch (e) {
        return { status: 400, statusText: "Bad Request", latency: 32, data: { error_code: "INVALID_JSON", message: "Body không đúng cú pháp JSON. Hãy kiểm tra dấu ngoặc hoặc dấu phẩy!" }, poNote: "Lỗi 400 xảy ra ngay tại BFF/API Gateway trước khi đi vào nghiệp vụ vì payload gửi sai định dạng JSON." };
      }
      if (!body.username || body.pin_hash !== "sha256_valid_pin") {
        return { status: 401, statusText: "Unauthorized", latency: 118, data: { error_code: "AUTH_INVALID_CREDENTIALS", message: "Thông tin đăng nhập không chính xác.", remaining_attempts: 4 }, poNote: "401 Unauthorized: Sai thông tin xác thực. Lưu ý PO cần chốt quy tắc khóa tài khoản tạm thời sau 5 lần nhập sai liên tiếp (lưu bộ đếm trên Redis)." };
      }
      return {
        status: 200, statusText: "OK", latency: 145,
        data: {
          access_token: "eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid",
          token_type: "Bearer",
          expires_in: 900,
          cif: "10293847",
          kyc_level: "BIOMETRIC_VERIFIED"
        },
        poNote: "Thành công 200 OK! Trong Postman thật, bạn copy `access_token` này (hoặc dùng script lưu tự động vào biến `{{token}}`) để dán vào Header `Authorization: Bearer ...` cho các API bên dưới."
      };
    }
  },
  {
    id: "t24-balance",
    method: "GET",
    name: "2. Tra cứu số dư CASA (T24)",
    path: "https://sit-api.bank.vn/bff/v1/accounts/001100456789/balance",
    layer: "App → BFF → MCS → T24",
    desc: "API đọc (GET) giúp PO hiểu sự khác biệt giữa Số dư thực (`ledger_balance`), Số dư khả dụng (`available_balance`), và cơ chế bảo vệ IDOR / Token.",
    defaultHeaders: {
      "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid",
      "Idempotency-Key": "",
      "X-Simulate-Fault": "NONE"
    },
    defaultBody: "",
    presets: [
      { label: "✓ Happy Path (200)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "X-Simulate-Fault": "NONE" }, body: "" },
      { label: "✗ Token hết hạn (401)", headers: { "Authorization": "Bearer expired_token_xyz", "X-Simulate-Fault": "NONE" }, body: "" },
      { label: "✗ Xem trộm TK người khác (403 IDOR)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "X-Simulate-Fault": "IDOR" }, body: "" },
      { label: "⚠ T24 đang COB (503)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "X-Simulate-Fault": "T24_COB" }, body: "" }
    ],
    simulate(req) {
      if (!req.headers["Authorization"] || !req.headers["Authorization"].includes("cif_10293847_valid")) {
        return { status: 401, statusText: "Unauthorized", latency: 42, data: { error_code: "TOKEN_EXPIRED", message: "Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại." }, poNote: "401 ở BFF: App phải tự động gọi Refresh Token hoặc điều hướng về màn hình Login." };
      }
      if (req.headers["X-Simulate-Fault"] === "IDOR") {
        return { status: 403, statusText: "Forbidden", latency: 64, data: { error_code: "ACCESS_DENIED_OWNER_MISMATCH", message: "Tài khoản không thuộc quyền sở hữu của khách hàng đang đăng nhập." }, poNote: "Tuyệt vời! MCS đã chặn thành công lỗ hổng IDOR bằng cách đối chiếu `cif` lấy từ JWT với chủ tài khoản trên T24." };
      }
      if (req.headers["X-Simulate-Fault"] === "T24_COB") {
        return { status: 503, statusText: "Service Unavailable", latency: 310, data: { error_code: "CORE_COB_IN_PROGRESS", message: "Hệ thống lõi đang khóa sổ cuối ngày. Dữ liệu hiển thị từ bản sao gần nhất.", fallback_cache_available: true }, poNote: "503 Service Unavailable: Khi T24 chạy COB, tech PO cần chốt xem nên hiển thị số dư từ Cache (kèm nhãn 'Cập nhật lúc 23:00') hay báo bảo trì." };
      }
      return {
        status: 200, statusText: "OK", latency: 182,
        data: {
          account_no: "001100456789",
          currency: "VND",
          ledger_balance: 25000000,
          locked_amount: 3500000,
          available_balance: 21500000,
          source: "T24_REALTIME",
          as_of: new Date().toISOString()
        },
        poNote: "Chú ý 3 trường quan trọng nhất của CASA: Số dư thực 25tr − Tiền đang phong tỏa/hold 3.5tr = Số dư khả dụng 21.5tr. Khi chuyển tiền, hệ thống PHẢI kiểm tra theo `available_balance`!"
      };
    }
  },
  {
    id: "card-payment",
    method: "POST",
    name: "3. Thanh toán dư nợ thẻ (T24 → CMS)",
    path: "https://sit-api.bank.vn/bff/v1/card-payments/execute",
    layer: "App → BFF → MCS → T24 → Thẻ",
    desc: "Bài lab đắt giá nhất! Thử bấm Send 2 lần với cùng `Idempotency-Key`, thử nhập số tiền vượt 21.5tr, hoặc giả lập CMS Timeout 504.",
    defaultHeaders: {
      "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid",
      "Idempotency-Key": "pay-demo-001",
      "X-Simulate-Fault": "NONE"
    },
    defaultBody: `{\n  "source_account": "001100456789",\n  "card_id": "CRD-7721",\n  "amount": 5000000,\n  "currency": "VND"\n}`,
    presets: [
      { label: "✓ Trả 5tr thành công (200)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "Idempotency-Key": "pay-demo-001", "X-Simulate-Fault": "NONE" }, body: `{\n  "source_account": "001100456789",\n  "card_id": "CRD-7721",\n  "amount": 5000000,\n  "currency": "VND"\n}` },
      { label: "✗ Không đủ số dư (422)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "Idempotency-Key": "pay-over-002", "X-Simulate-Fault": "NONE" }, body: `{\n  "source_account": "001100456789",\n  "card_id": "CRD-7721",\n  "amount": 50000000,\n  "currency": "VND"\n}` },
      { label: "⚠ T24 OK nhưng CMS Timeout (504)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "Idempotency-Key": "pay-timeout-003", "X-Simulate-Fault": "CMS_TIMEOUT" }, body: `{\n  "source_account": "001100456789",\n  "card_id": "CRD-7721",\n  "amount": 5000000,\n  "currency": "VND"\n}` },
      { label: "↺ T24 OK, CMS từ chối → Auto Reverse", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "Idempotency-Key": "pay-reverse-004", "X-Simulate-Fault": "CMS_REJECT" }, body: `{\n  "source_account": "001100456789",\n  "card_id": "CRD-7721",\n  "amount": 5000000,\n  "currency": "VND"\n}` }
    ],
    simulate(req, memory) {
      if (!req.headers["Authorization"] || !req.headers["Authorization"].includes("cif_10293847_valid")) {
        return { status: 401, statusText: "Unauthorized", latency: 40, data: { error_code: "UNAUTHORIZED", message: "Thiếu hoặc sai JWT Token." }, poNote: "Mọi API tài chính đều bị chặn ngay ở BFF nếu thiếu JWT hợp lệ." };
      }
      const idemKey = (req.headers["Idempotency-Key"] || "").trim();
      if (!idemKey) {
        return { status: 400, statusText: "Bad Request", latency: 35, data: { error_code: "MISSING_IDEMPOTENCY_KEY", message: "Bắt buộc gửi Header Idempotency-Key cho giao dịch tài chính." }, poNote: "Đây là chuẩn bắt buộc Tech PO phải ghi trong API Contract để chống trừ tiền đúp!" };
      }
      let body;
      try { body = JSON.parse(req.body || "{}"); } catch (e) {
        return { status: 400, statusText: "Bad Request", latency: 28, data: { error_code: "INVALID_JSON", message: "JSON body không hợp lệ." }, poNote: "Lỗi cú pháp JSON từ Client." };
      }
      if (typeof body.amount !== "number" || body.amount <= 0) {
        return { status: 400, statusText: "Bad Request", latency: 38, data: { error_code: "INVALID_AMOUNT", message: "Số tiền thanh toán phải lớn hơn 0." }, poNote: "Luôn test Negative Case với `amount = 0` hoặc `amount = -100000` trong Postman!" };
      }
      if (memory.usedKeys[idemKey]) {
        const prev = memory.usedKeys[idemKey];
        return {
          status: 200, statusText: "OK (Idempotent Replay)", latency: 46,
          data: { ...prev, idempotent_replay: true, note: "Trả lại kết quả cũ từ Redis/DB — KHÔNG trừ tiền lần 2!" },
          poNote: "CHÍNH XÁC! Bạn vừa bấm Send lặp lại cùng `Idempotency-Key: " + idemKey + "`. MCS nhận ra khóa trùng trong Redis nên trả kết quả giao dịch cũ thay vì gọi T24 trừ tiền lần 2. Muốn chạy giao dịch mới, hãy đổi `Idempotency-Key`!"
        };
      }
      if (body.amount > 21500000) {
        return { status: 422, statusText: "Unprocessable Entity", latency: 215, data: { error_code: "T24_INSUFFICIENT_FUNDS", message: "Số dư khả dụng (21.500.000 VND) không đủ để thực hiện giao dịch.", available_balance: 21500000 }, poNote: "422 Business Rule Violation: Dữ liệu JSON đúng chuẩn nhưng vi phạm luật nghiệp vụ (không đủ tiền trên T24). Luồng dừng ngay, chưa gọi sang CMS." };
      }
      if (req.headers["X-Simulate-Fault"] === "CMS_TIMEOUT") {
        const res = { tx_id: "TX-" + Math.floor(10000 + Math.random() * 89999), status: "PENDING_RECON", t24_ft_ref: "FT2636100991", cms_status: "TIMEOUT_UNKNOWN", message: "Giao dịch đang được hệ thống xử lý và đối soát." };
        memory.usedKeys[idemKey] = res;
        return { status: 202, statusText: "Accepted (Pending Reconciliation)", latency: 3004, data: res, poNote: "Tình huống thực tế cực hay: MCS gặp 504 Timeout từ CMS sau khi T24 đã trừ tiền (`FT2636100991`). MCS trả về `202 Accepted` kèm `status: PENDING_RECON` để App hiện màn hình 'Đang xử lý' và kích hoạt Inquiry/Đối soát T+1 (tuyệt đối không tự hoàn tiền mù!)." };
      }
      if (req.headers["X-Simulate-Fault"] === "CMS_REJECT") {
        return { status: 422, statusText: "Unprocessable Entity (Auto-Reversed)", latency: 680, data: { tx_id: "TX-REV-882", status: "FAILED_REVERSED", t24_ft_ref: "FT2636100882", t24_reverse_ref: "FT2636100882-REV", reason: "CMS_CARD_CLOSED", message: "Thẻ đích đã đóng. Tiền đã được hoàn ngay về tài khoản nguồn." }, poNote: "Saga Compensating Transaction hoạt động hoàn hảo! Vì CMS từ chối rõ ràng (thẻ đã đóng → chắc chắn chưa gạch nợ), MCS tự gọi T24 Reverse hoàn tiền ngay lập tức." };
      }
      const successData = {
        tx_id: "TX-" + Math.floor(10000 + Math.random() * 89999),
        status: "SUCCESS",
        t24_ft_ref: "FT26361" + Math.floor(10000 + Math.random() * 89999),
        cms_auth_code: "AUTH" + Math.floor(1000 + Math.random() * 8999),
        amount: body.amount,
        new_available_limit: 37000000 + body.amount
      };
      memory.usedKeys[idemKey] = successData;
      return {
        status: 200, statusText: "OK", latency: 412,
        data: successData,
        poNote: "Giao dịch hoàn tất xuyên suốt BFF → MCS → T24 (trừ CASA) → CMS (gạch nợ & hoàn hạn mức)! Mẹo: Hãy thử bấm 'Gửi Request' THÊM LẦN NỮA mà không đổi `Idempotency-Key` để trải nghiệm cơ chế chống trừ tiền đúp!"
      };
    }
  },
  {
    id: "card-lock",
    method: "PATCH",
    name: "4. Khóa / Mở khóa thẻ tức thì (CMS)",
    path: "https://sit-api.bank.vn/bff/v1/cards/CRD-7721/status",
    layer: "App → BFF → MCS → Thẻ (CMS)",
    desc: "Dùng method `PATCH` cập nhật 1 phần trạng thái thẻ trực tiếp trên CMS (< 500ms), bỏ qua T24 & BPM, và kiểm tra rule chặn mở khóa với thẻ bị `FRAUD_LOCK`.",
    defaultHeaders: {
      "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid",
      "Idempotency-Key": "",
      "X-Simulate-Fault": "NONE"
    },
    defaultBody: `{\n  "action": "LOCK",\n  "reason": "USER_TEMP_LOCK"\n}`,
    presets: [
      { label: "✓ Khóa thẻ tạm thời (200)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "X-Simulate-Fault": "NONE" }, body: `{\n  "action": "LOCK",\n  "reason": "USER_TEMP_LOCK"\n}` },
      { label: "✗ Mở thẻ đang FRAUD_LOCK (403)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "X-Simulate-Fault": "FRAUD_LOCK" }, body: `{\n  "action": "UNLOCK",\n  "reason": "USER_REQUEST"\n}` }
    ],
    simulate(req) {
      if (!req.headers["Authorization"] || !req.headers["Authorization"].includes("cif_10293847_valid")) {
        return { status: 401, statusText: "Unauthorized", latency: 35, data: { error_code: "UNAUTHORIZED", message: "JWT không hợp lệ." }, poNote: "Cần Token hợp lệ." };
      }
      let body;
      try { body = JSON.parse(req.body || "{}"); } catch (e) {
        return { status: 400, statusText: "Bad Request", latency: 29, data: { error_code: "INVALID_JSON", message: "Sai cú pháp JSON." }, poNote: "Lỗi JSON." };
      }
      if (body.action === "UNLOCK" && req.headers["X-Simulate-Fault"] === "FRAUD_LOCK") {
        return {
          status: 403, statusText: "Forbidden", latency: 195,
          data: {
            error_code: "CMS_SELF_UNLOCK_DENIED",
            block_code: "FRAUD_LOCK",
            bpm_ticket_id: "TCK-FRD-2091",
            message: "Thẻ đang khóa do cảnh báo bảo mật. Vui lòng liên hệ Hotline 1900-xxxx để xác minh."
          },
          poNote: "403 Business Rule: Không cho phép khách tự mở khóa thẻ đang dính `FRAUD_LOCK`, đồng thời MCS tạo sẵn `bpm_ticket_id` để đội CSKH hỗ trợ ngay."
        };
      }
      return {
        status: 200, statusText: "OK", latency: 224,
        data: {
          card_id: "CRD-7721",
          masked_pan: "4111-****-****-8899",
          status: body.action === "UNLOCK" ? "ACTIVE" : "LOCKED",
          can_self_unlock: true,
          cache_evicted: true,
          async_notification_queued: true
        },
        poNote: "Nhìn tốc độ phản hồi (224ms) và 2 trường `cache_evicted: true` + `async_notification_queued: true`: đây là thiết kế chuẩn mực vừa nhanh, vừa không bị hiển thị sai trạng thái cũ, vừa gửi SMS ngầm qua Kafka."
      };
    }
  },
  {
    id: "bpm-apply",
    method: "POST",
    name: "5. Khởi tạo hồ sơ mở thẻ trên BPM",
    path: "https://sit-api.bank.vn/bff/v1/credit-cards/applications",
    layer: "App → BFF → MCS → T24 → BPM",
    desc: "Ví dụ chuẩn cho API trả `202 Accepted` (đã tiếp nhận xử lý quy trình dài hơi trên BPM, không bắt App treo màn hình chờ 2 tiếng).",
    defaultHeaders: {
      "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid",
      "Idempotency-Key": "apply-card-001",
      "X-Simulate-Fault": "NONE"
    },
    defaultBody: `{\n  "product_code": "VISA_PLATINUM",\n  "declared_income": 35000000,\n  "ekyc_session_id": "ekyc_99201"\n}`,
    presets: [
      { label: "✓ Tiếp nhận vào BPM (202)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "Idempotency-Key": "apply-card-001", "X-Simulate-Fault": "NONE" }, body: `{\n  "product_code": "VISA_PLATINUM",\n  "declared_income": 35000000,\n  "ekyc_session_id": "ekyc_99201"\n}` },
      { label: "✗ Đã có hồ sơ đang duyệt (409)", headers: { "Authorization": "Bearer eyJhbGciOiJSUzI1NiJ9.cif_10293847_valid", "Idempotency-Key": "apply-card-002", "X-Simulate-Fault": "DUPLICATE_APP" }, body: `{\n  "product_code": "VISA_PLATINUM",\n  "declared_income": 35000000,\n  "ekyc_session_id": "ekyc_99201"\n}` }
    ],
    simulate(req) {
      if (!req.headers["Authorization"] || !req.headers["Authorization"].includes("cif_10293847_valid")) {
        return { status: 401, statusText: "Unauthorized", latency: 36, data: { error_code: "UNAUTHORIZED", message: "JWT không hợp lệ." }, poNote: "Cần Token hợp lệ." };
      }
      if (req.headers["X-Simulate-Fault"] === "DUPLICATE_APP") {
        return {
          status: 409, statusText: "Conflict", latency: 132,
          data: {
            error_code: "APPLICATION_ALREADY_IN_PROGRESS",
            existing_application_id: "APP-2026-0091",
            bpm_case_id: "CASE-5021",
            message: "Bạn đã có một hồ sơ mở thẻ VISA_PLATINUM đang chờ xét duyệt."
          },
          poNote: "409 Conflict: Cực kỳ hữu ích cho luồng khởi tạo hồ sơ BPM — chặn tạo hồ sơ rác trùng lặp và dẫn khách xem lại tiến độ `APP-2026-0091`."
        };
      }
      return {
        status: 202, statusText: "Accepted", latency: 358,
        data: {
          application_id: "APP-2026-0091",
          bpm_case_id: "CASE-5021",
          status: "UNDER_REVIEW",
          sla_estimated: "Trong vòng 15 phút (tự động) hoặc 4 giờ làm việc",
          next_step: "BPM sẽ gửi Webhook về MCS và Push Notification khi có kết quả."
        },
        poNote: "202 Accepted nghĩa là yêu cầu đã hợp lệ và được đưa vào động cơ BPM xử lý bất đồng bộ. App hiển thị màn hình theo dõi tiến độ thay vì quay vòng chờ."
      };
    }
  }
];
