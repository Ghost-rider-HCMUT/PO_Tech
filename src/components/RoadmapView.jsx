import React, { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  ArrowLeft,
  ClipboardCheck,
  ExternalLink,
  ChevronDown,
  List
} from "lucide-react";
import { ROADMAP_STAGES } from "../data/roadmapData";
import RichText from "./RichText";

const STAGE_LAB_LINK = {
  "stage-1": { view: "postman", label: "Thử ngay trên Lab Postman" },
  "stage-2": { view: "postman", label: "Thực hành săn lỗi trên Postman" },
  "stage-3": { view: "simulator", label: "Xem sơ đồ chạy 5 hệ thống" },
  "stage-4": { view: "products", label: "Xem bản đồ 6 sản phẩm Bank" },
  "stage-5": { view: "hub", label: "Làm 10 câu Quiz ôn tập" }
};

const DOT_TONE = {
  primary: "bg-[var(--primary)]",
  success: "bg-[var(--success)]",
  warning: "bg-[var(--warning)]",
  error: "bg-[var(--error)]",
  accent: "bg-[var(--accent)]",
  cyan: "bg-[var(--cyan)]"
};

const TEXT_TONE = {
  primary: "text-[var(--primary)]",
  success: "text-[var(--success)]",
  warning: "text-[var(--warning)]",
  error: "text-[var(--error)]",
  accent: "text-[var(--accent)]",
  cyan: "text-[var(--cyan)]"
};

function VisualBlock({ visual }) {
  if (!visual) return null;

  if (visual.type === "flow") {
    const colClass =
      visual.steps.length <= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2 lg:grid-cols-5";
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <div className={`grid grid-cols-1 ${colClass} gap-3`}>
          {visual.steps.map((st, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-col gap-1"
            >
              <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                <span className={`w-2 h-2 rounded-full ${DOT_TONE[st.tone] || DOT_TONE.primary}`} />
                <span>Bước {idx + 1}</span>
              </div>
              <div className="font-semibold text-[14px] text-[var(--fg)] mt-1">{st.label}</div>
              <div className="text-[13px] text-[var(--fg-muted)] leading-relaxed">{st.sub}</div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (visual.type === "grid") {
    const cols = visual.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <div className={`grid grid-cols-1 ${cols} gap-3`}>
          {visual.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full shrink-0 ${DOT_TONE[item.tone] || DOT_TONE.primary}`} />
                <span className={`text-xs font-semibold ${TEXT_TONE[item.tone] || TEXT_TONE.primary}`}>
                  {item.badge}
                </span>
              </div>
              <div className="font-semibold text-[14.5px] text-[var(--fg)] leading-snug">{item.title}</div>
              <p className="text-[13.5px] text-[var(--fg-secondary)] whitespace-pre-line leading-relaxed m-0">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (visual.type === "compare") {
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
            <div className={`font-semibold text-sm ${TEXT_TONE[visual.leftTone] || TEXT_TONE.primary}`}>
              {visual.leftTitle}
            </div>
            <ul className="list-disc pl-4 space-y-2 text-[14px] leading-relaxed text-[var(--fg-secondary)] m-0">
              {visual.leftItems.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
            <div className={`font-semibold text-sm ${TEXT_TONE[visual.rightTone] || TEXT_TONE.success}`}>
              {visual.rightTitle}
            </div>
            <ul className="list-disc pl-4 space-y-2 text-[14px] leading-relaxed text-[var(--fg-secondary)] m-0">
              {visual.rightItems.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  if (visual.type === "code") {
    return (
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <pre className="rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] p-4 sm:p-5 text-xs sm:text-[13px] font-mono-code overflow-x-auto whitespace-pre leading-relaxed border border-[var(--border)]">
          {visual.code}
        </pre>
        {visual.notes?.length > 0 && (
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--fg-secondary)] leading-relaxed m-0">
            {visual.notes.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
        )}
      </section>
    );
  }

  return null;
}

export default function RoadmapView({
  store,
  onToggleLesson,
  onToggleCriteria,
  onChangeNote,
  onNavigate
}) {
  const [stageIdx, setStageIdx] = useState(0);
  const [activeSlot, setActiveSlot] = useState(0);
  const [expandedStages, setExpandedStages] = useState(() => new Set([0]));
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const stage = ROADMAP_STAGES[stageIdx];
  const isCheckpoint = activeSlot === "checkpoint";
  const lesson = !isCheckpoint ? stage.lessons[Math.min(activeSlot, stage.lessons.length - 1)] : null;

  const stageStats = (st) => {
    const doneL = st.lessons.filter((l) => store.completedLessons[l.id]).length;
    const doneC = st.doneCriteria.filter((_, i) => store.completedCriteria[`${st.id}-c${i}`]).length;
    return { doneL, totalL: st.lessons.length, doneC, totalC: st.doneCriteria.length };
  };

  const toggleExpandStage = (idx) => {
    setExpandedStages((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const pickLesson = (sIdx, slot) => {
    setStageIdx(sIdx);
    setActiveSlot(slot);
    setExpandedStages((prev) => new Set(prev).add(sIdx));
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goNext = () => {
    if (!isCheckpoint) {
      if (lesson && !store.completedLessons[lesson.id]) {
        onToggleLesson(lesson.id, true);
      }
      if (activeSlot < stage.lessons.length - 1) {
        pickLesson(stageIdx, activeSlot + 1);
      } else {
        pickLesson(stageIdx, "checkpoint");
      }
    } else if (stageIdx < ROADMAP_STAGES.length - 1) {
      pickLesson(stageIdx + 1, 0);
    }
  };

  const goPrev = () => {
    if (isCheckpoint) {
      pickLesson(stageIdx, stage.lessons.length - 1);
    } else if (activeSlot > 0) {
      pickLesson(stageIdx, activeSlot - 1);
    } else if (stageIdx > 0) {
      pickLesson(stageIdx - 1, ROADMAP_STAGES[stageIdx - 1].lessons.length - 1);
    }
  };

  const labLink = STAGE_LAB_LINK[stage.id];

  const SyllabusTree = () => (
    <div className="space-y-1">
      {ROADMAP_STAGES.map((st, sIdx) => {
        const info = stageStats(st);
        const expanded = expandedStages.has(sIdx);
        const isCurrentStage = sIdx === stageIdx;
        const stageDone = info.doneL === info.totalL && info.doneC === info.totalC;

        return (
          <div key={st.id} className="pb-1">
            <button
              onClick={() => toggleExpandStage(sIdx)}
              className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 transition cursor-pointer ${
                isCurrentStage
                  ? "text-[var(--fg)] font-semibold"
                  : "text-[var(--fg-secondary)] hover:bg-[var(--surface-2)]/60 font-medium"
              }`}
            >
              <div className="min-w-0">
                <div className="text-[11px] text-[var(--fg-muted)] font-medium">
                  Phần {st.number} · {st.weeks}
                </div>
                <div className="text-[13.5px] leading-snug truncate">{st.badge}</div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {stageDone ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
                ) : (
                  <span className="text-[11px] text-[var(--fg-muted)] tabular-nums">{info.doneL}/{info.totalL}</span>
                )}
                <ChevronDown className={`w-4 h-4 text-[var(--fg-muted)] transition-transform ${expanded ? "rotate-180" : ""}`} />
              </div>
            </button>

            {expanded && (
              <div className="mt-1 ml-2.5 pl-3 border-l border-[var(--border)] space-y-0.5">
                {st.lessons.map((item, lIdx) => {
                  const checked = !!store.completedLessons[item.id];
                  const active = isCurrentStage && !isCheckpoint && activeSlot === lIdx;
                  return (
                    <button
                      key={item.id}
                      onClick={() => pickLesson(sIdx, lIdx)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg flex items-start gap-2 transition cursor-pointer ${
                        active
                          ? "bg-[var(--primary-soft)] text-[var(--primary)] font-semibold"
                          : "text-[var(--fg-secondary)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--fg)]"
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)] shrink-0 mt-1" />
                      ) : (
                        <Circle className={`w-3.5 h-3.5 shrink-0 mt-1 ${active ? "text-[var(--primary)]" : "text-[var(--fg-muted)]/50"}`} />
                      )}
                      <span className="text-[13px] leading-snug">{item.title}</span>
                    </button>
                  );
                })}

                <button
                  onClick={() => pickLesson(sIdx, "checkpoint")}
                  className={`w-full text-left px-2.5 py-2 rounded-lg flex items-center gap-2 transition cursor-pointer ${
                    isCurrentStage && isCheckpoint
                      ? "bg-[var(--success-soft)] text-[var(--success)] font-semibold"
                      : "text-[var(--fg-muted)] hover:bg-[var(--surface-2)]/70 hover:text-[var(--fg)]"
                  }`}
                >
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
                  <span className="text-[13px]">Tổng kết &amp; Ghi chú</span>
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Mobile Compact Lesson Picker */}
      <div className="lg:hidden">
        <button
          onClick={() => setMobileMenuOpen((o) => !o)}
          className="w-full px-4 py-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] flex items-center justify-between gap-2 text-sm font-semibold cursor-pointer"
        >
          <span className="inline-flex items-center gap-2 truncate">
            <List className="w-4 h-4 text-[var(--primary)] shrink-0" />
            <span className="truncate">
              Phần {stage.number}: {isCheckpoint ? "Tổng kết & Ghi chú" : lesson?.title}
            </span>
          </span>
          <ChevronDown className={`w-4 h-4 text-[var(--fg-muted)] shrink-0 transition-transform ${mobileMenuOpen ? "rotate-180" : ""}`} />
        </button>

        {mobileMenuOpen && (
          <div className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-lg">
            <SyllabusTree />
          </div>
        )}
      </div>

      {/* Desktop: Single Clean Sticky Course Sidebar (No Double Sidebar!) */}
      <aside className="hidden lg:block lg:col-span-4 xl:col-span-3 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto no-scrollbar pr-2">
        <div className="text-xs font-semibold text-[var(--fg-muted)] px-3 mb-2">Mục lục lộ trình (5 phần)</div>
        <SyllabusTree />
      </aside>

      {/* Main Breathable Editorial Reading Canvas (Zero Box-in-Box Clutter!) */}
      <article className="lg:col-span-8 xl:col-span-9 max-w-3xl">
        {!isCheckpoint && lesson ? (
          <div className="space-y-8">
            {/* Header */}
            <header className="space-y-3 pb-6 border-b border-[var(--border)]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)]">
                <div className="flex items-center gap-2">
                  <span className="text-[var(--primary)] font-semibold">Phần {stage.number} · {stage.badge}</span>
                  <span>/</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {lesson.duration}
                  </span>
                </div>

                <button
                  onClick={() => onToggleLesson(lesson.id, !store.completedLessons[lesson.id])}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                    store.completedLessons[lesson.id]
                      ? "bg-[var(--success-soft)] text-[var(--success)] border-[var(--success)]/35"
                      : "bg-[var(--surface)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
                  }`}
                >
                  {store.completedLessons[lesson.id] ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <Circle className="w-3.5 h-3.5" />
                  )}
                  <span>{store.completedLessons[lesson.id] ? "Đã học xong" : "Đánh dấu đã học"}</span>
                </button>
              </div>

              <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight leading-snug text-[var(--fg)]">
                {lesson.title}
              </h1>

              <p className="text-[15.5px] leading-[1.75] text-[var(--fg-secondary)] m-0 pt-1">
                {lesson.poCore}
              </p>
            </header>

            {/* Key Terms Table */}
            {lesson.translate?.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-sm font-semibold text-[var(--fg)]">
                  Mấy từ hay gặp khi họp với team
                </h2>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)] overflow-hidden">
                  {lesson.translate.map((row, i) => (
                    <div key={i} className="p-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-5">
                      <div className="sm:col-span-4 text-[14px] font-semibold text-[var(--fg)]">
                        <RichText text={row.dev} />
                      </div>
                      <div className="sm:col-span-8 text-[14.5px] leading-relaxed text-[var(--fg-secondary)]">
                        <RichText text={row.po} />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Visual Breakdown */}
            <VisualBlock visual={lesson.visual} />

            {/* Practical Notes */}
            {lesson.prdActions?.length > 0 && (
              <section className="pl-4 border-l-2 border-[var(--success)] space-y-2 py-0.5">
                <h2 className="text-sm font-semibold text-[var(--fg)]">
                  Lưu ý khi làm việc &amp; viết yêu cầu
                </h2>
                <ul className="list-disc pl-4 space-y-2 text-[14.5px] leading-relaxed text-[var(--fg-secondary)] m-0">
                  {lesson.prdActions.map((act, i) => (
                    <li key={i}><RichText text={act} /></li>
                  ))}
                </ul>
              </section>
            )}

            {/* Clean Footer */}
            <footer className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {!(stageIdx === 0 && activeSlot === 0) && (
                  <button
                    onClick={goPrev}
                    className="px-3.5 py-2 rounded-xl text-sm font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:border-[var(--border-strong)] cursor-pointer inline-flex items-center gap-1.5 transition"
                  >
                    <ArrowLeft className="w-4 h-4" /> Bài trước
                  </button>
                )}

                {labLink && (
                  <button
                    onClick={() => onNavigate(labLink.view)}
                    className="text-xs sm:text-sm font-medium text-[var(--primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    {labLink.label} <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                onClick={goNext}
                className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white hover:opacity-90 transition cursor-pointer inline-flex items-center gap-2"
              >
                {activeSlot < stage.lessons.length - 1
                  ? "Xong · Sang bài tiếp"
                  : `Tổng kết Phần ${stage.number}`}
                <ArrowRight className="w-4 h-4" />
              </button>
            </footer>
          </div>
        ) : (
          /* Clean Section Summary & Personal Notes */
          <div className="space-y-7">
            <header className="space-y-1.5 pb-6 border-b border-[var(--border)]">
              <div className="text-xs font-semibold text-[var(--success)]">Tổng kết Phần {stage.number}</div>
              <h1 className="text-2xl font-semibold text-[var(--fg)]">{stage.badge}</h1>
              <p className="text-[15px] text-[var(--fg-secondary)] m-0 pt-1">
                {stage.goal}
              </p>
            </header>

            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-[var(--fg)]">Rà lại xem mình đã nắm chắc chưa</h2>
              <div className="space-y-2.5">
                {stage.doneCriteria.map((c, idx) => {
                  const key = `${stage.id}-c${idx}`;
                  const checked = !!store.completedCriteria[key];
                  return (
                    <label
                      key={key}
                      className="flex items-start gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--border-strong)] cursor-pointer transition"
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => onToggleCriteria(key, e.target.checked)}
                        className="w-4 h-4 mt-1 accent-[var(--success)] cursor-pointer shrink-0"
                      />
                      <span className={`text-[14.5px] leading-relaxed ${checked ? "line-through text-[var(--fg-muted)]" : "text-[var(--fg)]"}`}>
                        {c}
                      </span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section className="pl-4 border-l-2 border-[var(--primary)] py-0.5 space-y-1">
              <h2 className="text-sm font-semibold text-[var(--fg)]">Gợi ý thực hành</h2>
              <p className="text-[14.5px] text-[var(--fg-secondary)] leading-relaxed m-0">{stage.practice}</p>
            </section>

            <section className="space-y-2">
              <label className="text-sm font-semibold text-[var(--fg)] block">
                Ghi chú riêng của bạn
              </label>
              <textarea
                value={store.notes[stage.id] || ""}
                onChange={(e) => onChangeNote(stage.id, e.target.value)}
                placeholder="Ghi lại link Swagger SIT, câu hỏi cần hỏi team hoặc ghi chú cá nhân..."
                className="w-full min-h-[120px] rounded-xl bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)] p-4 text-sm outline-none resize-y"
              />
            </section>

            <footer className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={goPrev}
                className="px-3.5 py-2 rounded-xl text-sm font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" /> Quay lại
              </button>

              {stageIdx < ROADMAP_STAGES.length - 1 ? (
                <button
                  onClick={goNext}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white hover:opacity-90 transition cursor-pointer inline-flex items-center gap-2"
                >
                  Sang Phần {stageIdx + 2}: {ROADMAP_STAGES[stageIdx + 1].badge} <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => onNavigate("hub")}
                  className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white hover:opacity-90 transition cursor-pointer inline-flex items-center gap-2"
                >
                  Làm Quiz ôn tập <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </footer>
          </div>
        )}
      </article>
    </div>
  );
}
