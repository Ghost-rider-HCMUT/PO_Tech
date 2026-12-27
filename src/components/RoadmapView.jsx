import React, { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  ArrowLeft,
  Lightbulb,
  ClipboardCheck,
  NotebookPen,
  ExternalLink,
  Landmark,
  MessageSquareText,
  Sparkles
} from "lucide-react";
import { ROADMAP_STAGES } from "../data/roadmapData";

const STAGE_SHORT = [
  "API & Web",
  "Postman & SQL",
  "Kiến trúc Bank",
  "Sản phẩm Bank",
  "AI Tech PO"
];

const STAGE_LAB_LINK = {
  "stage-1": { view: "postman", label: "Thực hành ngay tại Lab Postman" },
  "stage-2": { view: "postman", label: "Mở Lab Postman & Test Edge-case" },
  "stage-3": { view: "simulator", label: "Xem mô phỏng luồng BFF – MCS – T24 – Thẻ" },
  "stage-4": { view: "products", label: "Mở Bản đồ 6 Sản phẩm Ngân hàng" },
  "stage-5": { view: "hub", label: "Làm bài Quiz 10 câu kiểm tra năng lực" }
};

const TONE_MAP = {
  primary: {
    border: "border-[var(--primary)]/40",
    bg: "bg-[var(--primary-soft)]",
    text: "text-[var(--primary)]",
    badge: "bg-[var(--primary)] text-white"
  },
  success: {
    border: "border-[var(--success)]/40",
    bg: "bg-[var(--success-soft)]",
    text: "text-[var(--success)]",
    badge: "bg-[var(--success)] text-white"
  },
  warning: {
    border: "border-[var(--warning)]/45",
    bg: "bg-[var(--warning-soft)]",
    text: "text-[var(--warning)]",
    badge: "bg-[var(--warning)] text-white"
  },
  error: {
    border: "border-[var(--error)]/45",
    bg: "bg-[var(--error-soft)]",
    text: "text-[var(--error)]",
    badge: "bg-[var(--error)] text-white"
  },
  accent: {
    border: "border-[var(--accent)]/40",
    bg: "bg-[var(--accent-soft)]",
    text: "text-[var(--accent)]",
    badge: "bg-[var(--accent)] text-white"
  },
  cyan: {
    border: "border-[var(--cyan)]/40",
    bg: "bg-[var(--cyan-soft)]",
    text: "text-[var(--cyan)]",
    badge: "bg-[var(--cyan)] text-white"
  }
};

function VisualBlock({ visual }) {
  if (!visual) return null;

  if (visual.type === "flow") {
    return (
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/60 p-4 sm:p-5 space-y-3.5">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)]">
          {visual.title}
        </div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2">
          {visual.steps.map((st, idx) => {
            const tone = TONE_MAP[st.tone] || TONE_MAP.primary;
            return (
              <React.Fragment key={idx}>
                <div className={`flex-1 min-w-[110px] rounded-xl border ${tone.border} ${tone.bg} px-3.5 py-3 text-center`}>
                  <div className={`font-extrabold text-sm leading-tight ${tone.text}`}>{st.label}</div>
                  <div className="text-xs text-[var(--fg-secondary)] mt-1 leading-snug">{st.sub}</div>
                </div>
                {idx < visual.steps.length - 1 && (
                  <div className="flex items-center justify-center text-[var(--fg-muted)] font-bold text-sm shrink-0">
                    <span className="hidden sm:inline">→</span>
                    <span className="sm:hidden">↓</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }

  if (visual.type === "grid") {
    const cols = visual.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
    return (
      <div className="space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)]">
          {visual.title}
        </div>
        <div className={`grid grid-cols-1 ${cols} gap-3`}>
          {visual.items.map((item, idx) => {
            const tone = TONE_MAP[item.tone] || TONE_MAP.primary;
            return (
              <div key={idx} className={`rounded-2xl border ${tone.border} bg-[var(--surface-2)]/60 p-4 space-y-2`}>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${tone.badge}`}>
                  {item.badge}
                </span>
                <div className="font-extrabold text-[15px] leading-snug">{item.title}</div>
                <p className="text-sm text-[var(--fg-secondary)] whitespace-pre-line leading-relaxed m-0">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (visual.type === "compare") {
    const leftTone = TONE_MAP[visual.leftTone] || TONE_MAP.primary;
    const rightTone = TONE_MAP[visual.rightTone] || TONE_MAP.success;
    return (
      <div className="space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)]">
          {visual.title}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className={`rounded-2xl border ${leftTone.border} ${leftTone.bg} p-4 sm:p-5 space-y-2.5`}>
            <div className={`font-extrabold text-sm sm:text-[15px] ${leftTone.text}`}>{visual.leftTitle}</div>
            <ul className="list-disc pl-4 space-y-2 text-sm leading-relaxed text-[var(--fg)] m-0">
              {visual.leftItems.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>

          <div className={`rounded-2xl border ${rightTone.border} ${rightTone.bg} p-4 sm:p-5 space-y-2.5`}>
            <div className={`font-extrabold text-sm sm:text-[15px] ${rightTone.text}`}>{visual.rightTitle}</div>
            <ul className="list-disc pl-4 space-y-2 text-sm leading-relaxed text-[var(--fg)] m-0">
              {visual.rightItems.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  if (visual.type === "code") {
    return (
      <div className="space-y-3">
        <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)]">
          {visual.title}
        </div>
        <pre className="rounded-2xl bg-[var(--code-bg)] text-[var(--code-fg)] p-4 sm:p-5 text-xs sm:text-[13px] font-mono-code overflow-x-auto whitespace-pre leading-relaxed border border-[var(--border)]">
          {visual.code}
        </pre>
        {visual.notes?.length > 0 && (
          <ul className="list-disc pl-5 space-y-1.5 text-sm text-[var(--fg-secondary)] leading-relaxed m-0">
            {visual.notes.map((n, i) => <li key={i}>{n}</li>)}
          </ul>
        )}
      </div>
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

  const stage = ROADMAP_STAGES[stageIdx];
  const isCheckpoint = activeSlot === "checkpoint";
  const lesson = !isCheckpoint ? stage.lessons[Math.min(activeSlot, stage.lessons.length - 1)] : null;

  const stageStats = (st) => {
    const doneL = st.lessons.filter((l) => store.completedLessons[l.id]).length;
    const doneC = st.doneCriteria.filter((_, i) => store.completedCriteria[`${st.id}-c${i}`]).length;
    const total = st.lessons.length + st.doneCriteria.length;
    return {
      doneL,
      totalL: st.lessons.length,
      doneC,
      totalC: st.doneCriteria.length,
      pct: total ? Math.round(((doneL + doneC) / total) * 100) : 0
    };
  };

  const selectStage = (idx) => {
    setStageIdx(idx);
    const st = ROADMAP_STAGES[idx];
    const firstUnfinished = st.lessons.findIndex((l) => !store.completedLessons[l.id]);
    setActiveSlot(firstUnfinished >= 0 ? firstUnfinished : 0);
  };

  const goNext = () => {
    if (!isCheckpoint) {
      if (lesson && !store.completedLessons[lesson.id]) {
        onToggleLesson(lesson.id, true);
      }
      if (activeSlot < stage.lessons.length - 1) {
        setActiveSlot(activeSlot + 1);
      } else {
        setActiveSlot("checkpoint");
      }
    } else if (stageIdx < ROADMAP_STAGES.length - 1) {
      selectStage(stageIdx + 1);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goPrev = () => {
    if (isCheckpoint) {
      setActiveSlot(stage.lessons.length - 1);
    } else if (activeSlot > 0) {
      setActiveSlot(activeSlot - 1);
    } else if (stageIdx > 0) {
      const prevStage = ROADMAP_STAGES[stageIdx - 1];
      setStageIdx(stageIdx - 1);
      setActiveSlot(prevStage.lessons.length - 1);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const labLink = STAGE_LAB_LINK[stage.id];
  const stInfo = stageStats(stage);

  return (
    <div className="space-y-6">
      {/* 5-Stage Horizontal Progress Stepper */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        {ROADMAP_STAGES.map((st, idx) => {
          const info = stageStats(st);
          const active = idx === stageIdx;
          const completed = info.pct === 100;
          return (
            <button
              key={st.id}
              onClick={() => selectStage(idx)}
              className={`text-left p-3.5 rounded-2xl border transition cursor-pointer flex flex-col justify-between gap-2 ${
                active
                  ? "border-[var(--primary)] bg-[var(--surface)] ring-2 ring-[var(--primary-soft)] shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)]/70 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className={`text-[11px] font-extrabold uppercase tracking-wider ${
                  active ? "text-[var(--primary)]" : completed ? "text-[var(--success)]" : "text-[var(--fg-muted)]"
                }`}>
                  GĐ {st.number} · {st.weeks}
                </span>
                {completed && <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0" />}
              </div>
              <div className="font-bold text-sm leading-tight">{STAGE_SHORT[idx]}</div>
              <div className="space-y-1">
                <div className="w-full h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${completed ? "bg-[var(--success)]" : "bg-[var(--primary)]"}`}
                    style={{ width: `${info.pct}%` }}
                  />
                </div>
                <div className="text-[11px] text-[var(--fg-muted)]">{info.doneL}/{info.totalL} bài</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Focused 2-Column Course Player */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Stage Syllabus */}
        <aside className="lg:col-span-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3">
          <div className="pb-3 border-b border-[var(--border)]">
            <div className="text-xs font-bold text-[var(--primary)] uppercase tracking-wider">
              Giai đoạn {stage.number} · {stage.weeks}
            </div>
            <h2 className="font-extrabold text-base mt-1 leading-snug">{stage.badge}</h2>
            <p className="text-xs text-[var(--fg-muted)] mt-1 leading-relaxed">{stage.goal}</p>
          </div>

          <div className="space-y-1.5">
            {stage.lessons.map((item, idx) => {
              const checked = !!store.completedLessons[item.id];
              const active = !isCheckpoint && activeSlot === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSlot(idx)}
                  className={`w-full text-left p-3 rounded-xl flex items-start gap-2.5 transition cursor-pointer border ${
                    active
                      ? "bg-[var(--primary-soft)] border-[var(--primary)]/40 text-[var(--fg)]"
                      : "border-transparent hover:bg-[var(--surface-2)] text-[var(--fg-secondary)]"
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className={`w-4 h-4 shrink-0 mt-0.5 ${active ? "text-[var(--primary)]" : "text-[var(--fg-muted)]"}`} />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className={`text-sm leading-snug ${active ? "font-bold" : "font-medium"}`}>
                      {item.title}
                    </div>
                    <div className="text-xs text-[var(--fg-muted)] mt-0.5 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.duration}
                    </div>
                  </div>
                </button>
              );
            })}

            <button
              onClick={() => setActiveSlot("checkpoint")}
              className={`w-full text-left p-3 rounded-xl flex items-start gap-2.5 transition cursor-pointer border mt-2 ${
                isCheckpoint
                  ? "bg-[var(--success-soft)] border-[var(--success)]/40 text-[var(--fg)]"
                  : "border-dashed border-[var(--border)] hover:bg-[var(--surface-2)] text-[var(--fg-secondary)]"
              }`}
            >
              <ClipboardCheck className={`w-4 h-4 shrink-0 mt-0.5 ${isCheckpoint ? "text-[var(--success)]" : "text-[var(--fg-muted)]"}`} />
              <div className="min-w-0 flex-1">
                <div className={`text-sm leading-snug ${isCheckpoint ? "font-bold" : "font-semibold"}`}>
                  Đầu ra GĐ {stage.number} &amp; Ghi chú
                </div>
                <div className="text-xs text-[var(--fg-muted)] mt-0.5">
                  Đạt {stInfo.doneC}/{stInfo.totalC} tiêu chí
                </div>
              </div>
            </button>
          </div>
        </aside>

        {/* Right: Easy-to-Understand Visual Lesson Reader */}
        <section className="lg:col-span-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 shadow-sm">
          {!isCheckpoint && lesson ? (
            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-3 pb-5 border-b border-[var(--border)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="px-2.5 py-1 rounded-full font-bold bg-[var(--primary-soft)] text-[var(--primary)]">
                      Bài {activeSlot + 1}/{stage.lessons.length}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[var(--fg-muted)] font-medium">
                      <Clock className="w-3.5 h-3.5" /> {lesson.duration}
                    </span>
                  </div>

                  <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer select-none px-3 py-1.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
                    <input
                      type="checkbox"
                      checked={!!store.completedLessons[lesson.id]}
                      onChange={(e) => onToggleLesson(lesson.id, e.target.checked)}
                      className="w-4 h-4 accent-[var(--success)] cursor-pointer"
                    />
                    <span className={store.completedLessons[lesson.id] ? "text-[var(--success)]" : "text-[var(--fg-secondary)]"}>
                      {store.completedLessons[lesson.id] ? "Đã hiểu bài này" : "Đánh dấu đã học"}
                    </span>
                  </label>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug">
                  {lesson.title}
                </h2>
              </div>

              {/* 1. TL;DR 5-Second Summary */}
              <div className="rounded-2xl border border-[var(--primary)]/35 bg-[var(--primary-soft)] p-4 sm:p-5 flex items-start gap-3">
                <Sparkles className="w-5 h-5 text-[var(--primary)] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-1">
                    Hiểu cốt lõi trong 5 giây
                  </div>
                  <p className="text-[15.5px] font-semibold leading-relaxed text-[var(--fg)] m-0">
                    {lesson.tldr}
                  </p>
                </div>
              </div>

              {/* 2. Everyday Analogy */}
              {lesson.analogy && (
                <div className="rounded-2xl border border-[var(--warning)]/35 bg-[var(--warning-soft)] p-4 sm:p-5 flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-[var(--warning)] shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--warning)]">
                      {lesson.analogy.title}
                    </div>
                    <p className="text-[15px] whitespace-pre-line leading-relaxed text-[var(--fg)] m-0">
                      {lesson.analogy.text}
                    </p>
                  </div>
                </div>
              )}

              {/* 3. Visual Diagram / Comparison / Annotated Code Block */}
              <VisualBlock visual={lesson.visual} />

              {/* 4. Real Banking Example */}
              {lesson.bankExample && (
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-2)]/70 p-4 sm:p-5 flex items-start gap-3">
                  <Landmark className="w-5 h-5 text-[var(--cyan)] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--cyan)]">
                      Ví dụ thực tế tại Ngân hàng
                    </div>
                    <p className="text-[15px] leading-relaxed text-[var(--fg-secondary)] m-0">
                      {lesson.bankExample}
                    </p>
                  </div>
                </div>
              )}

              {/* 5. Ready-to-Ask PO Questions */}
              {lesson.poQuestions?.length > 0 && (
                <div className="rounded-2xl border border-[var(--success)]/35 bg-[var(--success-soft)] p-4 sm:p-5 space-y-2.5">
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--success)] flex items-center gap-1.5">
                    <MessageSquareText className="w-4 h-4" />
                    Câu hỏi PO mang thẳng vào họp với SA / Dev
                  </div>
                  <ul className="list-disc pl-5 space-y-2 text-[14.5px] leading-relaxed text-[var(--fg)] m-0">
                    {lesson.poQuestions.map((q, i) => (
                      <li key={i}>&ldquo;{q}&rdquo;</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Shortcut to Matching Interactive Lab */}
              {labLink && (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)] p-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-sm text-[var(--fg-secondary)]">
                    <strong>Muốn thấy tận mắt?</strong> Chuyển sang phòng thực hành tương tác cho chủ đề này.
                  </div>
                  <button
                    onClick={() => onNavigate(labLink.view)}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[var(--surface)] border border-[var(--primary)] text-[var(--primary)] hover:bg-[var(--primary)] hover:text-white transition inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                  >
                    {labLink.label} <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={goPrev}
                  disabled={stageIdx === 0 && activeSlot === 0}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border)] bg-[var(--surface-2)] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Bài trước
                </button>

                <button
                  onClick={goNext}
                  className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[var(--primary)] text-white hover:opacity-95 transition cursor-pointer inline-flex items-center gap-2 shadow-sm"
                >
                  {activeSlot < stage.lessons.length - 1
                    ? "Đã hiểu & Sang bài tiếp"
                    : `Hoàn thành & Kiểm tra Đầu ra GĐ ${stage.number}`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Checkpoint View */
            <div className="space-y-6">
              <div className="pb-5 border-b border-[var(--border)]">
                <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--success-soft)] text-[var(--success)]">
                  Kiểm chứng qua ải · Giai đoạn {stage.number}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold mt-2">
                  Đầu ra Giai đoạn {stage.number}: {stage.badge}
                </h2>
                <p className="text-sm text-[var(--fg-secondary)] mt-1">
                  Tích đủ các tiêu chí bên dưới để chắc chắn bạn đã thấm giai đoạn này trước khi đi tiếp.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)]">
                  Tiêu chí hoàn thành (Done Criteria)
                </h3>
                {stage.doneCriteria.map((c, idx) => {
                  const key = `${stage.id}-c${idx}`;
                  const checked = !!store.completedCriteria[key];
                  return (
                    <label
                      key={key}
                      className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition ${
                        checked
                          ? "border-[var(--success)]/50 bg-[var(--success-soft)]"
                          : "border-[var(--border)] bg-[var(--surface-2)]/70 hover:border-[var(--primary)]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={(e) => onToggleCriteria(key, e.target.checked)}
                        className="w-5 h-5 mt-0.5 accent-[var(--success)] cursor-pointer shrink-0"
                      />
                      <span className={`text-[15px] leading-relaxed ${checked ? "line-through opacity-75" : ""}`}>
                        {c}
                      </span>
                    </label>
                  );
                })}
              </div>

              <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-4 space-y-1.5">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--cyan)]">
                  🛠️ Bài tập thực hành khuyến nghị
                </div>
                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed m-0">{stage.practice}</p>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)] flex items-center gap-1.5">
                  <NotebookPen className="w-4 h-4 text-[var(--accent)]" />
                  Ghi chú cá nhân cho Giai đoạn {stage.number} (Tự động lưu)
                </label>
                <textarea
                  value={store.notes[stage.id] || ""}
                  onChange={(e) => onChangeNote(stage.id, e.target.value)}
                  placeholder="Ghi lại link Swagger SIT, tên API đang test, câu hỏi muốn hỏi SA/BA..."
                  className="w-full min-h-[110px] rounded-xl bg-[var(--surface-2)] border border-[var(--border)] focus:border-[var(--primary)] p-3.5 text-sm outline-none resize-y"
                />
              </div>

              <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={goPrev}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border)] bg-[var(--surface-2)] cursor-pointer inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Quay lại bài cuối
                </button>

                {stageIdx < ROADMAP_STAGES.length - 1 ? (
                  <button
                    onClick={goNext}
                    className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[var(--success)] text-white hover:opacity-95 transition cursor-pointer inline-flex items-center gap-2"
                  >
                    Sang Giai đoạn {stageIdx + 2}: {STAGE_SHORT[stageIdx + 1]} <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => onNavigate("hub")}
                    className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[var(--primary)] text-white hover:opacity-95 transition cursor-pointer inline-flex items-center gap-2"
                  >
                    Làm Quiz tổng kết 10 câu <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
