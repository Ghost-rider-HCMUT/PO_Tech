import React, { useState, useEffect, useRef, useMemo } from "react";
import {
  Map,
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
  CheckCircle2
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
  { id: "roadmap", label: "Lộ trình 5 GĐ", icon: Map },
  { id: "simulator", label: "Kiến trúc & Flow", icon: Zap },
  { id: "postman", label: "Lab Postman", icon: FlaskConical },
  { id: "products", label: "Sản phẩm Bank", icon: Landmark },
  { id: "hub", label: "Quiz & Sổ tay", icon: Target }
];

export default function App() {
  const [store, setStore] = useState(loadStore);
  const [view, setView] = useState("roadmap");
  const [toast, setToast] = useState("");
  const [installModalOpen, setInstallModalOpen] = useState(false);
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

  // Sync theme & persist store
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", store.theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", store.theme === "dark" ? "#0b1120" : "#f4f6fb");
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch {
      /* ignore quota */
    }
  }, [store]);

  // Listen for native PWA install prompt & SW lifecycle events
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

  // Overall progress metrics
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
    if (!window.confirm("Bạn có chắc muốn đặt lại toàn bộ tiến độ học tập và ghi chú?")) return;
    setStore((prev) => ({ ...defaultStore(), theme: prev.theme }));
    showToast("Đã đặt lại toàn bộ tiến độ.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Topbar */}
      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--surface)]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 min-h-16 py-2 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 shrink-0">
            <img
              src="./icons/favicon.svg"
              alt="BankTech PO"
              className="w-9 h-9 rounded-xl shadow-md"
            />
            <div>
              <div className="font-extrabold text-sm tracking-tight leading-tight">BankTech PO Academy</div>
              <div className="text-[11px] text-[var(--fg-muted)] hidden sm:block leading-tight">
                API · Postman · BFF · MCS · BPM · T24 · Thẻ · AI
              </div>
            </div>
          </div>

          <nav className="flex items-center gap-1 overflow-x-auto no-scrollbar">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 border transition cursor-pointer ${
                    active
                      ? "bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary)]/30"
                      : "border-transparent text-[var(--fg-secondary)] hover:bg-[var(--surface-2)] hover:text-[var(--fg)]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setInstallModalOpen(true)}
              className={`px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer ${
                isStandalone
                  ? "bg-[var(--success-soft)] text-[var(--success)] border border-[var(--success)]/30"
                  : "bg-[var(--primary)] text-white hover:opacity-95 shadow-sm"
              }`}
              title="Kéo icon App về điện thoại hoặc máy tính (PWA)"
            >
              {isStandalone ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
              <span className="hidden md:inline">{isStandalone ? "Đã cài App" : "Cài App về máy"}</span>
            </button>

            <button
              onClick={() => setStore((s) => ({ ...s, theme: s.theme === "dark" ? "light" : "dark" }))}
              className="p-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] cursor-pointer transition"
              title="Đổi chế độ Sáng / Tối"
              aria-label="Đổi chế độ Sáng / Tối"
            >
              {store.theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* SW Update Notification Banner */}
      {updateBanner && (
        <div className="bg-[var(--primary)] text-white text-xs font-semibold py-2 px-4 flex items-center justify-center gap-3">
          <span>Đã có phiên bản nội dung mới!</span>
          <button
            onClick={() => updateBanner(true)}
            className="px-2.5 py-1 rounded-lg bg-white text-slate-900 font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" /> Cập nhật ngay
          </button>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl w-full mx-auto px-4 py-5 flex-1 space-y-6">
        {/* Hero Dashboard */}
        <section className="hero-bg rounded-3xl border border-[var(--border)] p-5 sm:p-7 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-[var(--primary-soft)] text-[var(--primary)]">
              🚀 PWA Static Web · Deploy tự động bằng GitHub Actions
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              Lộ trình Technical PO Ngân hàng từ API, Postman đến Kiến trúc &amp; Nghiệp vụ
            </h1>
            <p className="text-xs sm:text-sm text-[var(--fg-secondary)] max-w-2xl leading-relaxed">
              Thiết kế thực chiến cho hệ sinh thái <strong>App → BFF → MCS Tích hợp → BPM / T24 / Hệ thống Thẻ (CMS)</strong>.
              Hỗ trợ <strong>kéo icon về màn hình điện thoại &amp; PC</strong> để học mọi lúc kể cả khi offline.
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {["REST & Swagger", "Postman & SQL", "BFF & MCS", "BPM Workflow", "Temenos T24", "Thẻ (CMS)", "Đối soát & AI"].map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[var(--surface-2)] border border-[var(--border)] text-[var(--fg-secondary)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[var(--surface-2)] border border-[var(--border)] p-4 sm:p-5 space-y-3.5">
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <div className="font-extrabold text-sm">Tiến độ học tập của bạn</div>
                <div className="text-xs text-[var(--fg-muted)]">Tự động lưu trên thiết bị (Offline-first)</div>
              </div>
              <div className="text-3xl font-extrabold text-[var(--primary)] tracking-tight leading-none">{stats.pct}%</div>
            </div>

            <div className="w-full h-2.5 rounded-full bg-[var(--border)] overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[var(--primary)] to-[var(--success)] transition-all duration-300"
                style={{ width: `${stats.pct}%` }}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2.5">
                <div className="font-extrabold text-base leading-tight">{stats.doneLessons}/{stats.totalLessons}</div>
                <div className="text-[11px] text-[var(--fg-muted)]">Bài học</div>
              </div>
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2.5">
                <div className="font-extrabold text-base leading-tight">{stats.doneCriteria}/{stats.totalCriteria}</div>
                <div className="text-[11px] text-[var(--fg-muted)]">Đầu ra đạt</div>
              </div>
              <div className="rounded-xl bg-[var(--surface)] border border-[var(--border)] p-2.5">
                <div className="font-extrabold text-base leading-tight">{stats.quizCorrect}/{PO_QUIZZES.length}</div>
                <div className="text-[11px] text-[var(--fg-muted)]">Điểm Quiz</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleExport}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Sao lưu JSON
              </button>
              <button
                onClick={() => importRef.current?.click()}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--primary)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" /> Khôi phục
              </button>
              <input ref={importRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
              <button
                onClick={handleReset}
                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--error)] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        </section>

        {/* Active View */}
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

      <footer className="border-t border-[var(--border)] py-5 text-center text-xs text-[var(--fg-muted)] px-4">
        <strong>BankTech PO Academy</strong> · Built with Vite + React 19 + Tailwind CSS v4 + PWA · Deploy tự động trên GitHub Pages
      </footer>

      {/* PWA Install Guide Modal */}
      <PwaInstallModal
        open={installModalOpen}
        onClose={() => setInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onNativeInstall={handleNativeInstall}
        isStandalone={isStandalone}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-xl bg-[var(--fg)] text-[var(--bg)] text-xs sm:text-sm font-bold shadow-2xl">
          {toast}
        </div>
      )}
    </div>
  );
}
