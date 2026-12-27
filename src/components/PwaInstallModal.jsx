import React from "react";
import { X, Download, Smartphone, Monitor, Share, PlusSquare, CheckCircle2, WifiOff } from "lucide-react";

export default function PwaInstallModal({ open, onClose, deferredPrompt, onNativeInstall, isStandalone }) {
  if (!open) return null;

  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[var(--border)] bg-[var(--surface-2)]">
          <div className="flex items-center gap-3">
            <img
              src="./icons/pwa-192x192.png"
              alt="BankTech PO Icon"
              className="w-11 h-11 rounded-xl shadow-md border border-[var(--border)]"
            />
            <div>
              <h3 className="font-extrabold text-base leading-tight">Cài đặt BankTech PO về máy</h3>
              <p className="text-xs text-[var(--fg-muted)] mt-0.5">
                PWA (Progressive Web App) · Icon ngoài màn hình · Học Offline 100%
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-[var(--border)] hover:border-[var(--primary)] cursor-pointer"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {isStandalone ? (
            <div className="rounded-xl p-4 border border-[var(--success)] bg-[var(--success-soft)] flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-bold text-[var(--success)]">App đã được cài đặt trên thiết bị này!</div>
                <p className="text-xs text-[var(--fg-secondary)] mt-1">
                  Bạn đang mở BankTech PO ở chế độ ứng dụng độc lập (Standalone App). Toàn bộ lộ trình, sơ đồ kiến trúc và Lab Postman đều dùng được kể cả khi mất mạng.
                </p>
              </div>
            </div>
          ) : deferredPrompt ? (
            <div className="rounded-xl p-4 border border-[var(--primary)] bg-[var(--primary-soft)] space-y-3">
              <div className="text-sm font-bold">Thiết bị của bạn hỗ trợ cài đặt 1 chạm!</div>
              <p className="text-xs text-[var(--fg-secondary)]">
                Bấm nút bên dưới để kéo icon <strong>BankTech PO</strong> thẳng ra màn hình chính (Desktop / Android) và mở full-screen như app native.
              </p>
              <button
                onClick={onNativeInstall}
                className="w-full py-2.5 px-4 rounded-xl bg-[var(--primary)] text-white font-bold text-sm flex items-center justify-center gap-2 hover:opacity-95 transition cursor-pointer shadow-lg"
              >
                <Download className="w-4 h-4" />
                Cài đặt BankTech PO ngay
              </button>
            </div>
          ) : null}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className={`rounded-xl p-3.5 border ${isIOS ? "border-[var(--primary)] bg-[var(--primary-soft)]" : "border-[var(--border)] bg-[var(--surface-2)]"}`}>
              <div className="flex items-center gap-2 font-bold text-sm mb-2">
                <Smartphone className="w-4 h-4 text-[var(--primary)]" />
                iPhone / iPad (Safari)
              </div>
              <ol className="text-xs text-[var(--fg-secondary)] space-y-1.5 list-decimal pl-4">
                <li>Mở link GitHub Pages bằng trình duyệt <strong>Safari</strong>.</li>
                <li>Bấm nút <Share className="inline w-3.5 h-3.5 mx-0.5 text-[var(--primary)]" /> <strong>Chia sẻ (Share)</strong> ở thanh dưới cùng.</li>
                <li>Chọn <PlusSquare className="inline w-3.5 h-3.5 mx-0.5 text-[var(--primary)]" /> <strong>Thêm vào MH chính (Add to Home Screen)</strong>.</li>
                <li>Bấm <strong>Thêm (Add)</strong> → Icon <strong>PO</strong> xuất hiện ngay ngoài màn hình!</li>
              </ol>
            </div>

            <div className="rounded-xl p-3.5 border border-[var(--border)] bg-[var(--surface-2)]">
              <div className="flex items-center gap-2 font-bold text-sm mb-2">
                <Monitor className="w-4 h-4 text-[var(--success)]" />
                Android &amp; PC (Chrome / Edge)
              </div>
              <ol className="text-xs text-[var(--fg-secondary)] space-y-1.5 list-decimal pl-4">
                <li><strong>Trên Android Chrome:</strong> Bấm dấu <strong>⋮</strong> góc phải → <strong>Cài đặt ứng dụng / Thêm vào màn hình chính</strong>.</li>
                <li><strong>Trên Windows / Mac:</strong> Bấm biểu tượng <strong>Cài đặt (⊕ / ⬇)</strong> ngay bên phải thanh địa chỉ URL của Chrome hoặc Edge.</li>
                <li>App sẽ có icon riêng trên Desktop/Taskbar và chạy độc lập không cần thanh trình duyệt.</li>
              </ol>
            </div>
          </div>

          <div className="rounded-xl p-3 border border-[var(--border)] bg-[var(--surface-2)] flex items-center gap-2.5 text-xs text-[var(--fg-secondary)]">
            <WifiOff className="w-4 h-4 text-[var(--cyan)] shrink-0" />
            <span>
              Service Worker tự động lưu bộ nhớ đệm (precache): sau lần mở đầu tiên qua HTTPS (GitHub Pages), bạn có thể mở icon học offline trên máy bay hoặc lúc không có Wi-Fi.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
