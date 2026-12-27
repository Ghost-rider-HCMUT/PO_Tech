import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  BookOpen,
  Zap,
  FlaskConical,
  Landmark,
  Target,
  Sun,
  Moon,
  Download,
  Upload,
  RotateCcw,
  Smartphone,
  RefreshCw,
  CheckCircle2,
  MoreHorizontal
} from "lucide-react";
import { ROADMAP_STAGES, PO_QUIZZES } from "./data/roadmapData";
import RoadmapView from "./components/RoadmapView";
import SimulatorView from "./components/SimulatorView";
import PostmanLabView from "./components/PostmanLabView";
import ProductsView from "./components/ProductsView";
import HubView from "./components/HubView";
import PwaInstallModal from "./components/PwaInstallModal";

const STORAGE_KEY = "banktech_po_academy_v2";

const defaultStore = () => ({
  theme: "dark",
  completedLessons: {},
  completedCriteria: {},
  saChecks: {},
  notes: {},
  quizAnswers: {}
});

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("banktech_po_academy_v1");
    if (!raw) return defaultStore();
    return { ...defaultStore(), ...JSON.parse(raw) };
  } catch {
    return defaultStore();
  }
}

const NAV_ITEMS = [
  { id: "roadmap", label: "Lộ trình học", short: "Lộ trình", desc: "5 phần · 20 bài đọc nhanh", icon: BookOpen },
  { id: "simulator", label: "Luồng hệ thống", short: "Luồng chạy", desc: "BFF · MCS · BPM · T24 · Thẻ", icon: Zap },
  { id: "postman", label: "Thực hành Postman", short: "Postman", desc: "Bấm thử 5 API ngân hàng", icon: FlaskConical },
  { id: "products", label: "Sản phẩm Bank", short: "Sản phẩm", desc: "6 mảng nghiệp vụ chính", icon: Landmark },
  { id: "hub", label: "Ôn tập & Sổ tay", short: "Sổ tay", desc: "Quiz · Checklist · Từ điển", icon: Target }
];

export default function App() {
  const [store, setStore] = useState(loadStore);
  const [view, setView] = useState("roadmap");
  const [toast, setToast] = useState("");
  const [installModalOpen, setInstallModalOpen] = useState(false);
  const [dataMenuOpen, setDataMenuOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(false);
  const [updateBanner, setUpdateBanner] = useState(null);

  const importRef = useRef(null);
  const toastTimer = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", store.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", store.theme === "dark" ? "#0b0f19" : "#f8fafc");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      /* ignore quota */
    }
  }, [store]);

  useEffect(() => {
    const standaloneCheck =
      window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
    setIsStandalone(standaloneCheck);

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
      setInstallModalOpen(false);
      showToast("Đã cài App về máy thành công!");
    };
    const onOfflineReady = () => showToast("Đã lưu bản offline — bạn có thể mở học không cần mạng.");
    const onUpdateAvailable = (e) => setUpdateBanner(() => e.detail.updateSW);

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener("pwa-offline-ready", onOfflineReady);
    window.addEventListener("pwa-update-available", onUpdateAvailable);

    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener("pwa-offline-ready", onOfflineReady);
      window.removeEventListener("pwa-update-available", onUpdateAvailable);
    };
  }, []);

  const handleNativeInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
      setInstallModalOpen(false);
    }
  };

  const stats = useMemo(() => {
    let totalLessons = 0, doneLessons = 0;
    let totalCriteria = 0, doneCriteria = 0;
    ROADMAP_STAGES.forEach((st) => {
      st.lessons.forEach((l) => {
        totalLessons++;
        if (store.completedLessons[l.id]) doneLessons++;
      });
      st.doneCriteria.forEach((_, i) => {
        totalCriteria++;
        if (store.completedCriteria[`${st.id}-c${i}`]) doneCriteria++;
      });
    });
    const total = totalLessons + totalCriteria;
    const done = doneLessons + doneCriteria;
    const pct = total ? Math.round((done / total) * 100) : 0;

    let quizCorrect = 0;
    PO_QUIZZES.forEach((q, idx) => {
      if (store.quizAnswers[idx] === q.answer) quizCorrect++;
    });

    return { totalLessons, doneLessons, totalCriteria, doneCriteria, pct, quizCorrect };
  }, [store]);

  const handleExport = () => {
    setDataMenuOpen(false);
    const blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "banktech-po-progress.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã tải file sao lưu tiến độ.");
  };

  const handleImport = (e) => {
    setDataMenuOpen(false);
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        setStore({ ...defaultStore(), ...parsed });
        showToast("Đã khôi phục tiến độ.");
      } catch {
        showToast("File JSON không hợp lệ.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    setDataMenuOpen(false);
    if (!window.confirm("Bạn có chắc muốn đặt lại toàn bộ tiến độ và ghi chú?")) return;
    setStore((prev) => ({ ...defaultStore(), theme: prev.theme }));
    showToast("Đã đặt lại tiến độ.");
  };

  const activeNav = NAV_ITEMS.find((n) => n.id === view) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex bg-[var(--bg)] text-[var(--fg)]">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-60 lg:fixed lg:inset-y-0 border-r border-[var(--border)] bg-[var(--surface)] z-30">
        <div className="px-5 h-15 flex items-center gap-3 border-b border-[var(--border)]">
          <img src="./icons/favicon.svg" alt="BankTech PO" className="w-8 h-8 rounded-lg shrink-0" />
          <div className="min-w-0">
            <div className="font-semibold text-sm tracking-tight truncate">BankTech PO</div>
            <div className="text-[11px] text-[var(--fg-muted)] truncate">Sổ tay tự học PO Bank</div>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setView(item.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition cursor-pointer ${
                  active
                    ? "bg-[var(--primary-soft)] text-[var(--primary)] font-semibold"
                    : "text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)] font-medium"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="text-[13.5px] truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--border)] space-y-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[var(--fg-muted)] font-medium">Đã học</span>
              <span className="font-semibold text-[var(--fg)]">{stats.doneLessons}/{stats.totalLessons} bài · {stats.pct}%</span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--primary)] transition-all duration-300"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
          </div>

          <button
            onClick={() => setInstallModalOpen(true)}
            className={`w-full py-2 px-3 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer border ${
              isStandalone
                ? "bg-[var(--success-soft)] text-[var(--success)] border-transparent"
                : "bg-[var(--surface-2)] text-[var(--fg)] border-[var(--border)] hover:border-[var(--border-strong)]"
            }`}
          >
            {isStandalone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
            {isStandalone ? "Đang mở dạng App" : "Kéo icon về máy"}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-60 flex flex-col min-w-0">
        <header className="sticky top-0 z-20 h-15 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src="./icons/favicon.svg" alt="PO" className="w-7 h-7 rounded-lg lg:hidden shrink-0" />
            <div className="min-w-0 flex items-baseline gap-2.5">
              <h1 className="font-semibold text-base tracking-tight truncate">{activeNav.label}</h1>
              <span className="text-xs text-[var(--fg-muted)] truncate hidden sm:inline">{activeNav.desc}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="lg:hidden px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--fg-secondary)] text-xs font-semibold">
              {stats.pct}%
            </span>

            <button
              onClick={() => setInstallModalOpen(true)}
              className="lg:hidden p-2 rounded-lg text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] cursor-pointer"
              title="Kéo icon về máy"
              aria-label="Kéo icon về máy"
            >
              <Smartphone className="w-4 h-4" />
            </button>

            <button
              onClick={() => setStore((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))}
              className="p-2 rounded-lg text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] cursor-pointer transition"
              title="Đổi chế độ Sáng / Tối"
              aria-label="Đổi chế độ Sáng / Tối"
            >
              {store.theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setDataMenuOpen((o) => !o)}
                className="p-2 rounded-lg text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] cursor-pointer transition"
                title="Sao lưu tiến độ"
                aria-label="Tùy chọn tiến độ"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
              {dataMenuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setDataMenuOpen(false)} />
                  <div className="absolute right-0 mt-1.5 w-44 rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xl p-1 z-40 text-xs font-medium">
                    <button onClick={handleExport} className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--surface-2)] flex items-center gap-2 cursor-pointer">
                      <Download className="w-3.5 h-3.5 text-[var(--fg-muted)]" /> Lưu tiến độ
                    </button>
                    <button onClick={() => importRef.current?.click()} className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--surface-2)] flex items-center gap-2 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[var(--fg-muted)]" /> Mở file đã lưu
                    </button>
                    <button onClick={handleReset} className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--error-soft)] text-[var(--error)] flex items-center gap-2 cursor-pointer">
                      <RotateCcw className="w-3.5 h-3.5" /> Học lại từ đầu
                    </button>
                  </div>
                </>
              )}
              <input ref={importRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
            </div>
          </div>
        </header>

        {updateBanner && (
          <div className="bg-[var(--surface-2)] border-b border-[var(--border)] text-xs font-medium py-2 px-4 flex items-center justify-center gap-3">
            <span>Đã có bản cập nhật mới.</span>
            <button
              onClick={() => updateBanner(true)}
              className="px-2.5 py-1 rounded-md bg-[var(--primary)] text-white font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Tải lại
            </button>
          </div>
        )}

        <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-8 py-6 pb-24 lg:pb-12">
          {view === "roadmap" && (
            <RoadmapView
              store={store}
              onToggleLesson={(id, val) =>
                setStore((s) => ({ ...s, completedLessons: { ...s.completedLessons, [id]: val } }))
              }
              onToggleCriteria={(key, val) =>
                setStore((s) => ({ ...s, completedCriteria: { ...s.completedCriteria, [key]: val } }))
              }
              onChangeNote={(stageId, val) =>
                setStore((s) => ({ ...s, notes: { ...s.notes, [stageId]: val } }))
              }
              onNavigate={(targetView) => { setView(targetView); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            />
          )}
          {view === "simulator" && <SimulatorView />}
          {view === "postman" && <PostmanLabView onToast={showToast} />}
          {view === "products" && <ProductsView />}
          {view === "hub" && (
            <HubView
              store={store}
              onAnswerQuiz={(idx, opt) =>
                setStore((s) => ({ ...s, quizAnswers: { ...s.quizAnswers, [idx]: opt } }))
              }
              onResetQuiz={() => setStore((s) => ({ ...s, quizAnswers: {} }))}
              onToggleSaCheck={(idx, val) =>
                setStore((s) => ({ ...s, saChecks: { ...s.saChecks, [idx]: val } }))
              }
              onToast={showToast}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md pb-safe">
        <div className="grid grid-cols-5 px-1 pt-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setView(item.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition cursor-pointer ${
                  active ? "text-[var(--primary)] font-semibold" : "text-[var(--fg-muted)]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] mt-0.5 leading-none">{item.short}</span>
              </button>
            );
          })}
        </div>
      </nav>

      <PwaInstallModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onNativeInstall={handleNativeInstall}
        isStandalone={isStandalone}
      />

      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-5 z-50 px-4 py-2.5 rounded-xl bg-[var(--fg)] text-[var(--bg)] text-xs font-semibold shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
