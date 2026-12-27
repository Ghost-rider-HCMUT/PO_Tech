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
  { id: "roadmap", label: "Lộ trình học", short: "Lộ trình", desc: "5 giai đoạn · 19 bài", icon: BookOpen },
  { id: "simulator", label: "Kiến trúc & Flow", short: "Kiến trúc", desc: "BFF · MCS · BPM · T24 · Thẻ", icon: Zap },
  { id: "postman", label: "Lab Postman", short: "Postman", desc: "Thực hành 5 API Bank", icon: FlaskConical },
  { id: "products", label: "Sản phẩm Bank", short: "Sản phẩm", desc: "6 mảng nghiệp vụ lõi", icon: Landmark },
  { id: "hub", label: "Quiz & Sổ tay", short: "Sổ tay", desc: "Quiz · Checklist · Từ điển", icon: Target }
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
    if (metaTheme) metaTheme.setAttribute("content", store.theme === "dark" ? "#090e1a" : "#f6f8fc");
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
      showToast("Đã cài đặt BankTech PO về máy thành công!");
    };
    const onOfflineReady = () => showToast("App đã sẵn sàng hoạt động Offline!");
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
    showToast("Đã tải file sao lưu tiến độ JSON!");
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
        showToast("Đã khôi phục tiến độ thành công!");
      } catch {
        showToast("File JSON không hợp lệ!");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  const handleReset = () => {
    setDataMenuOpen(false);
    if (!window.confirm("Bạn có chắc muốn đặt lại toàn bộ tiến độ học tập và ghi chú?")) return;
    setStore((prev) => ({ ...defaultStore(), theme: prev.theme }));
    showToast("Đã đặt lại toàn bộ tiến độ.");
  };

  const activeNav = NAV_ITEMS.find((n) => n.id === view) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex bg-[var(--bg)] text-[var(--fg)]">
      {/* Desktop Left Sidebar (Native App Shell) */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 border-r border-[var(--border)] bg-[var(--surface)] z-30">
        {/* Brand */}
        <div className="px-5 h-16 flex items-center gap-3 border-b border-[var(--border)]">
          <img src="./icons/favicon.svg" alt="BankTech PO" className="w-9 h-9 rounded-xl shadow-sm shrink-0" />
          <div className="min-w-0">
            <div className="font-extrabold text-sm tracking-tight truncate">BankTech PO</div>
            <div className="text-[11px] text-[var(--fg-muted)] truncate">Academy · Banking Stack</div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--fg-muted)]">
            Không gian học tập
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => { setView(item.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-3 transition cursor-pointer ${
                  active
                    ? "bg-[var(--primary-soft)] text-[var(--primary)] font-bold"
                    : "text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm leading-tight truncate">{item.label}</div>
                  <div className="text-[11px] text-[var(--fg-muted)] font-normal truncate mt-0.5">{item.desc}</div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Compact Progress Card at Sidebar Bottom */}
        <div className="p-4 border-t border-[var(--border)] space-y-3 bg-[var(--surface-2)]/50">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--fg-secondary)]">Tiến độ tổng</span>
              <span className="font-extrabold text-[var(--primary)]">{stats.pct}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[var(--border)] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--success)] transition-all duration-300"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-[var(--fg-muted)]">
              <span>{stats.doneLessons}/{stats.totalLessons} bài học</span>
              <span>Quiz {stats.quizCorrect}/{PO_QUIZZES.length}</span>
            </div>
          </div>

          <button
            onClick={() => setInstallModalOpen(true)}
            className={`w-full py-2 px-3 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
              isStandalone
                ? "bg-[var(--success-soft)] text-[var(--success)] border border-[var(--success)]/30"
                : "bg-[var(--primary)] text-white hover:opacity-95"
            }`}
          >
            {isStandalone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
            {isStandalone ? "Đã cài App offline" : "Cài App về máy"}
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Slim Clean Top Header */}
        <header className="sticky top-0 z-20 h-16 border-b border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img src="./icons/favicon.svg" alt="PO" className="w-8 h-8 rounded-lg lg:hidden shrink-0" />
            <div className="min-w-0">
              <h1 className="font-extrabold text-base sm:text-lg tracking-tight leading-tight truncate">
                {activeNav.label}
              </h1>
              <p className="text-xs text-[var(--fg-muted)] truncate hidden sm:block">
                {activeNav.desc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Mobile compact progress pill */}
            <div className="lg:hidden px-2.5 py-1 rounded-full bg-[var(--primary-soft)] text-[var(--primary)] text-xs font-extrabold">
              {stats.pct}%
            </div>

            {/* Mobile Install button */}
            <button
              onClick={() => setInstallModalOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[var(--primary)] text-white cursor-pointer"
              title="Cài App về máy"
              aria-label="Cài App về máy"
            >
              <Smartphone className="w-4 h-4" />
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setStore((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))}
              className="p-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] cursor-pointer transition"
              title="Đổi chế độ Sáng / Tối"
              aria-label="Đổi chế độ Sáng / Tối"
            >
              {store.theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Progress Backup / Reset Dropdown */}
            <div className="relative">
              <button
                onClick={() => setDataMenuOpen((o) => !o)}
                className="p-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] cursor-pointer transition"
                title="Sao lưu / Khôi phục tiến độ"
                aria-label="Tùy chọn tiến độ"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
              {dataMenuOpen && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setDataMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border border-[var(--border)] bg-[var(--surface)] shadow-xl p-1.5 z-40 space-y-1 text-xs font-semibold">
                    <button onClick={handleExport} className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--surface-2)] flex items-center gap-2 cursor-pointer">
                      <Download className="w-3.5 h-3.5 text-[var(--primary)]" /> Sao lưu JSON
                    </button>
                    <button onClick={() => importRef.current?.click()} className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--surface-2)] flex items-center gap-2 cursor-pointer">
                      <Upload className="w-3.5 h-3.5 text-[var(--success)]" /> Khôi phục JSON
                    </button>
                    <button onClick={handleReset} className="w-full text-left px-3 py-2 rounded-lg hover:bg-[var(--error-soft)] text-[var(--error)] flex items-center gap-2 cursor-pointer">
                      <RotateCcw className="w-3.5 h-3.5" /> Đặt lại tiến độ
                    </button>
                  </div>
                </>
              )}
              <input ref={importRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
            </div>
          </div>
        </header>

        {/* SW Update Banner */}
        {updateBanner && (
          <div className="bg-[var(--primary)] text-white text-xs font-semibold py-2 px-4 flex items-center justify-center gap-3">
            <span>Đã có bản cập nhật mới!</span>
            <button
              onClick={() => updateBanner(true)}
              className="px-2.5 py-1 rounded-lg bg-white text-slate-900 font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Cập nhật
            </button>
          </div>
        )}

        {/* Focused Workspace Area — Zero giant hero bloat! */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-24 lg:pb-10">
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

      {/* Mobile Native-Style Bottom Tab Bar */}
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
                  active ? "text-[var(--primary)] font-bold" : "text-[var(--fg-muted)]"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[11px] mt-0.5 leading-none">{item.short}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* PWA Install Modal */}
      <PwaInstallModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onNativeInstall={handleNativeInstall}
        isStandalone={isStandalone}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-5 z-50 px-4 py-2.5 rounded-xl bg-[var(--fg)] text-[var(--bg)] text-xs sm:text-sm font-bold shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
