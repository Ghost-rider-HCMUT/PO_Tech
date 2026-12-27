# BankTech PO Academy (PWA)

Website tĩnh hiện đại xây dựng bằng **Vite 6 + React 19 + Tailwind CSS v4 + Lucide Icons + PWA (Workbox Service Worker)**, triển khai tự động qua **GitHub Actions → GitHub Pages** và hỗ trợ **cài đặt icon App về điện thoại & máy tính (Offline-first)**.

## 5 Phân hệ chính
1. **Lộ trình 5 Giai đoạn (16 tuần):** API → Postman & SQL → Kiến trúc Bank (`BFF – MCS Tích hợp – BPM – T24 – Thẻ`) → Nghiệp vụ Sản phẩm → AI-Native PO. Tự lưu tiến độ & ghi chú vào `localStorage`, xuất/nhập file JSON.
2. **Mô phỏng Kiến trúc & Luồng chạy:** Sơ đồ SVG động cho 3 nghiệp vụ thật (*Mở thẻ tín dụng*, *Thanh toán dư nợ thẻ*, *Khóa/Mở thẻ*) ở cả **Happy Path** và **Lỗi / Timeout**.
3. **Phòng Lab Postman & API:** Chỉnh Header (`Authorization`, `Idempotency-Key`, `X-Simulate-Fault`), JSON Body và gửi request thử 5 API ngân hàng ngay trên trình duyệt.
4. **Bản đồ 6 Sản phẩm Ngân hàng:** Onboarding/eKYC, CASA & Payments, Thẻ (Debit/Credit), Tín dụng/LOS, Tiết kiệm, Kế toán GL & Đối soát T+1.
5. **Quiz & Sổ tay PO:** 10 câu hỏi tình huống, Checklist 12 điểm review SA/Dev (Copy Markdown 1 chạm) và Từ điển 24 thuật ngữ Bank-Tech.

## Chạy Local
```bash
npm install
npm run dev
```

## Deploy tự động bằng GitHub Actions (GitHub Pages)
1. Push mã nguồn lên nhánh `main` của repo `Ghost-rider-HCMUT/PO_Tech`:
   ```bash
   git add .
   git commit -m "feat: BankTech PO Academy PWA with GitHub Actions deploy"
   git push -u origin main
   ```
2. Vào **GitHub Repo → Settings → Pages → Build and deployment → Source** chọn **GitHub Actions**.
3. Chờ workflow `.github/workflows/deploy.yml` chạy xanh (~40 giây), website sẽ live tại:
   `https://ghost-rider-hcmut.github.io/PO_Tech/`

## Kéo Icon App về máy (Cài PWA)
- **iPhone / iPad (Safari):** Mở link GitHub Pages → bấm nút **Chia sẻ (Share)** → **Thêm vào Màn hình chính (Add to Home Screen)**.
- **Android (Chrome) & Windows/Mac (Chrome/Edge):** Bấm trực tiếp nút **Cài App về máy** trên thanh menu của web (hoặc biểu tượng cài đặt ngay bên phải thanh địa chỉ URL).
