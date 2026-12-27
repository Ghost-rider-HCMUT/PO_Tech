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
  { id: "roadmap", label: "Lộ trình", icon: BookOpen },
  { id: "simulator", label: "Luồng hệ thống", short: "Luồng", icon: Zap },
  { id: "postman", label: "Lab Postman", short: "Postman", icon: FlaskConical },
  { id: "products", label: "Sản phẩm Bank", short: "Sản phẩm", icon: Landmark },
  { id: "hub", label: "Ôn tập & Sổ tay", short: "Sổ tay", icon: Target }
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
    if (metaTheme) metaTheme.setAttribute("content", store.theme === "dark" ? "#0a0e17" : "#f8fafc");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      /* ignore */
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
    const onOfflineReady = () => showToast("Đã lưu bản offline — mở học không cần mạng.");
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

    return { totalLessons, doneLessons, pct, quizCorrect };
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

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--fg)]">
      {/* Single Unified Top Navigation Bar (Eliminates Double Sidebar!) */}
      <header className="sticky top-0 z-30 h-15 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand */}
          <button
            onClick={() => { setView("roadmap"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <img src="./icons/favicon.svg" alt="BankTech PO" className="w-8 h-8 rounded-lg" />
            <span className="font-semibold text-[15px] tracking-tight">BankTech PO</span>
          </button>

          {/* Desktop Center Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => { setView(item.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className={`px-3.5 py-2 rounded-lg text-[13.5px] inline-flex items-center gap-2 transition cursor-pointer ${
                    active
                      ? "bg-[var(--surface-2)] text-[var(--fg)] font-semibold"
                      : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface-2)]/60 font-medium"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? "text-[var(--primary)]" : ""}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Compact Progress Indicator */}
            <div
              className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs"
              title={`Đã hoàn thành ${stats.doneLessons}/${stats.totalLessons} bài học`}
            >
              <div className="w-12 h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
                <div className="h-full bg-[var(--success)] rounded-full transition-all" style={{ width: `${stats.pct}%` }} />
              </div>
              <span className="font-semibold text-[var(--fg-secondary)] tabular-nums">{stats.pct}%</span>
            </div>

            <button
              onClick={() => setInstallModalOpen(true)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition cursor-pointer border ${
                isStandalone
                  ? "bg-[var(--success-soft)] text-[var(--success)] border-transparent"
                  : "bg-[var(--surface)] text-[var(--fg)] border-[var(--border)] hover:border-[var(--border-strong)]"
              }`}
              title="Kéo icon App về điện thoại hoặc máy tính"
            >
              {isStandalone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5 text-[var(--primary)]" />}
              <span className="hidden lg:inline">{isStandalone ? "Đã cài App" : "Cài về máy"}</span>
            </button>

            <button
              onClick={() => setStore((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))}
              className="p-2 rounded-lg text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-2)] border border-transparent hover:border-[var(--border)] cursor-pointer transition"
              title="Đổi chế độ Sáng / Tối"
              aria-label="Đổi chế độ Sáng / Tối"
            >
              {store.theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="relative">
              <button
                onClick={() => setDataMenuOpen((o) => !o)}
                className="p-2 rounded-lg text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-2)] border border-transparent hover:border-[var(--border)] cursor-pointer transition"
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

      {/* Spacious Full-Width Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 pb-24 md:pb-14">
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

      {/* Mobile Native Bottom Tab Bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md pb-safe">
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
                <span className="text-[11px] mt-0.5 leading-none">{item.short || item.label}</span>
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
        <div className="fixed bottom-20 md:bottom-6 right-5 z-50 px-4 py-2.5 rounded-xl bg-[var(--surface)] text-[var(--fg)] border border-[var(--border-strong)] text-xs font-medium shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
