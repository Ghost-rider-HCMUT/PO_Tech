import React, { useState } from "react";
import {
  CheckCircle2,
  Circle,
  Clock,
  ArrowRight,
  ArrowLeft,
  ClipboardCheck,
  ExternalLink
} from "lucide-react";
import { ROADMAP_STAGES } from "../data/roadmapData";

const STAGE_SHORT = [
  "1. API & Dữ liệu",
  "2. Test & Vẽ luồng",
  "3. 5 Hệ thống Bank",
  "4. Sản phẩm Bank",
  "5. Thời đại AI"
];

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
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <div className={`grid grid-cols-1 ${colClass} gap-2.5`}>
          {visual.steps.map((st, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/50 p-3.5 flex flex-col gap-1"
            >
              <div className="flex items-center gap-2 text-xs text-[var(--fg-muted)]">
                <span className={`w-2 h-2 rounded-full ${DOT_TONE[st.tone] || DOT_TONE.primary}`} />
                <span>Bước {idx + 1}</span>
              </div>
              <div className="font-semibold text-sm text-[var(--fg)] mt-0.5">{st.label}</div>
              <div className="text-xs text-[var(--fg-muted)] leading-relaxed">{st.sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === "grid") {
    const cols = visual.items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
    return (
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <div className={`grid grid-cols-1 ${cols} gap-3`}>
          {visual.items.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/45 p-4 space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full shrink-0 ${DOT_TONE[item.tone] || DOT_TONE.primary}`} />
                <span className={`text-xs font-semibold ${TEXT_TONE[item.tone] || TEXT_TONE.primary}`}>
                  {item.badge}
                </span>
              </div>
              <div className="font-semibold text-sm text-[var(--fg)] leading-snug">{item.title}</div>
              <p className="text-[13.5px] text-[var(--fg-secondary)] whitespace-pre-line leading-relaxed m-0">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (visual.type === "compare") {
    return (
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/45 p-4 space-y-2.5">
            <div className={`font-semibold text-sm ${TEXT_TONE[visual.leftTone] || TEXT_TONE.primary}`}>
              {visual.leftTitle}
            </div>
            <ul className="list-disc pl-4 space-y-1.5 text-[14px] leading-relaxed text-[var(--fg-secondary)] m-0">
              {visual.leftItems.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/45 p-4 space-y-2.5">
            <div className={`font-semibold text-sm ${TEXT_TONE[visual.rightTone] || TEXT_TONE.success}`}>
              {visual.rightTitle}
            </div>
            <ul className="list-disc pl-4 space-y-1.5 text-[14px] leading-relaxed text-[var(--fg-secondary)] m-0">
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
        <h3 className="text-sm font-semibold text-[var(--fg)]">{visual.title}</h3>
        <pre className="rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] p-4 text-xs sm:text-[13px] font-mono-code overflow-x-auto whitespace-pre leading-relaxed border border-[var(--border)]">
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
      {/* Clean Horizontal Section Switcher (Zero heavy stacked boxes) */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 border-b border-[var(--border)]">
        {ROADMAP_STAGES.map((st, idx) => {
          const info = stageStats(st);
          const active = idx === stageIdx;
          const completed = info.pct === 100;
          return (
            <button
              key={st.id}
              onClick={() => selectStage(idx)}
              className={`px-3.5 py-2.5 text-sm whitespace-nowrap transition cursor-pointer relative inline-flex items-center gap-2 border-b-2 -mb-[5px] ${
                active
                  ? "border-[var(--primary)] text-[var(--fg)] font-semibold"
                  : "border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)] font-medium"
              }`}
            >
              <span>{STAGE_SHORT[idx]}</span>
              {completed ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)]" />
              ) : (
                <span className="text-[11px] text-[var(--fg-muted)]">{info.doneL}/{info.totalL}</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Clean Editorial 2-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Calm Table of Contents (Like Notion / Stripe Docs) */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="space-y-1 px-1">
            <div className="text-xs font-medium text-[var(--primary)]">
              Phần {stage.number} · {stage.weeks}
            </div>
            <h2 className="text-base font-semibold text-[var(--fg)] leading-snug">{stage.badge}</h2>
            <p className="text-[13px] text-[var(--fg-muted)] leading-relaxed m-0">{stage.goal}</p>
          </div>

          <div className="space-y-1">
            {stage.lessons.map((item, idx) => {
              const checked = !!store.completedLessons[item.id];
              const active = !isCheckpoint && activeSlot === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveSlot(idx)}
                  className={`w-full text-left px-3 py-2.5 rounded-xl flex items-start gap-2.5 transition cursor-pointer ${
                    active
                      ? "bg-[var(--surface)] text-[var(--fg)] ring-1 ring-[var(--border-strong)] shadow-xs"
                      : "text-[var(--fg-secondary)] hover:bg-[var(--surface)]/60"
                  }`}
                >
                  {checked ? (
                    <CheckCircle2 className="w-4 h-4 text-[var(--success)] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className={`w-4 h-4 shrink-0 mt-0.5 ${active ? "text-[var(--primary)]" : "text-[var(--fg-muted)]/60"}`} />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className={`text-[13.5px] leading-snug ${active ? "font-semibold" : "font-normal"}`}>
                      {item.title}
                    </div>
                    <div className="text-[11.5px] text-[var(--fg-muted)] mt-0.5">{item.duration}</div>
                  </div>
                </button>
              );
            })}

            <div className="pt-2 mt-2 border-t border-[var(--border)]">
              <button
                onClick={() => setActiveSlot("checkpoint")}
                className={`w-full text-left px-3 py-2.5 rounded-xl flex items-center gap-2.5 transition cursor-pointer ${
                  isCheckpoint
                    ? "bg-[var(--surface)] text-[var(--fg)] ring-1 ring-[var(--border-strong)] font-semibold"
                    : "text-[var(--fg-muted)] hover:text-[var(--fg)] hover:bg-[var(--surface)]/60 font-medium"
                }`}
              >
                <ClipboardCheck className={`w-4 h-4 shrink-0 ${isCheckpoint ? "text-[var(--success)]" : ""}`} />
                <div className="min-w-0 flex-1 flex items-center justify-between gap-2 text-[13.5px]">
                  <span>Tổng kết Phần {stage.number} &amp; Ghi chú</span>
                  <span className="text-xs text-[var(--fg-muted)]">{stInfo.doneC}/{stInfo.totalC}</span>
                </div>
              </button>
            </div>
          </div>
        </aside>

        {/* Right: Clean, Breathable Editorial Reading Page */}
        <article className="lg:col-span-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-9">
          {!isCheckpoint && lesson ? (
            <div className="space-y-7">
              {/* Clean Lesson Header */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--fg-muted)]">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-[var(--primary)]">Bài {activeSlot + 1}/{stage.lessons.length}</span>
                    <span>·</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {lesson.duration}
                    </span>
                  </div>

                  <label className="inline-flex items-center gap-2 cursor-pointer select-none hover:text-[var(--fg)] transition">
                    <input
                      type="checkbox"
                      checked={!!store.completedLessons[lesson.id]}
                      onChange={(e) => onToggleLesson(lesson.id, e.target.checked)}
                      className="w-4 h-4 accent-[var(--success)] cursor-pointer"
                    />
                    <span className={store.completedLessons[lesson.id] ? "text-[var(--success)] font-medium" : ""}>
                      {store.completedLessons[lesson.id] ? "Đã học xong" : "Đánh dấu đã học"}
                    </span>
                  </label>
                </div>

                <h2 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-[var(--fg)]">
                  {lesson.title}
                </h2>

                {/* Natural Opening Summary (No noisy colored box!) */}
                <p className="text-[15.5px] leading-relaxed text-[var(--fg-secondary)] m-0 pt-1">
                  {lesson.poCore}
                </p>
              </div>

              <hr className="border-[var(--border)]" />

              {/* Clean Terms Table */}
              {lesson.translate?.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-semibold text-[var(--fg)]">
                    Mấy từ hay gặp khi họp với team
                  </h3>
                  <div className="rounded-xl border border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden">
                    {lesson.translate.map((row, i) => (
                      <div
                        key={i}
                        className="p-3.5 sm:px-4 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 bg-[var(--surface-2)]/30"
                      >
                        <div className="sm:col-span-4 text-[13.5px] font-semibold text-[var(--fg)]">
                          {row.dev}
                        </div>
                        <div className="sm:col-span-8 text-[14px] leading-relaxed text-[var(--fg-secondary)]">
                          {row.po}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Visual Diagram / Comparison / Sample */}
              <VisualBlock visual={lesson.visual} />

              {/* Clean Practical Takeaways */}
              {lesson.prdActions?.length > 0 && (
                <div className="pl-4 border-l-2 border-[var(--success)] space-y-2 py-0.5">
                  <h3 className="text-sm font-semibold text-[var(--fg)]">
                    Lưu ý khi làm việc &amp; viết yêu cầu
                  </h3>
                  <ul className="list-disc pl-4 space-y-1.5 text-[14.5px] leading-relaxed text-[var(--fg-secondary)] m-0">
                    {lesson.prdActions.map((act, i) => (
                      <li key={i}>{act}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Clean Footer Navigation */}
              <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <button
                    onClick={goPrev}
                    disabled={stageIdx === 0 && activeSlot === 0}
                    className="px-3.5 py-2 rounded-xl text-sm font-medium border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] hover:bg-[var(--surface-2)] disabled:opacity-35 cursor-pointer inline-flex items-center gap-1.5 transition"
                  >
                    <ArrowLeft className="w-4 h-4" /> Bài trước
                  </button>

                  {labLink && (
                    <button
                      onClick={() => onNavigate(labLink.view)}
                      className="text-xs font-medium text-[var(--primary)] hover:underline inline-flex items-center gap-1 cursor-pointer"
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
                    ? "Học xong · Bài tiếp"
                    : `Tổng kết Phần ${stage.number}`}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ) : (
            /* Clean Checkpoint & Notes Page */
            <div className="space-y-6">
              <div className="space-y-1.5 pb-5 border-b border-[var(--border)]">
                <div className="text-xs font-medium text-[var(--success)]">Tổng kết Phần {stage.number}</div>
                <h2 className="text-xl font-semibold text-[var(--fg)]">{stage.badge}</h2>
                <p className="text-sm text-[var(--fg-muted)] m-0">
                  Tự rà lại xem mình đã nắm được mấy ý chính dưới đây chưa trước khi sang phần tiếp theo.
                </p>
              </div>

              <div className="space-y-2.5">
                {stage.doneCriteria.map((c, idx) => {
                  const key = `${stage.id}-c${idx}`;
                  const checked = !!store.completedCriteria[key];
                  return (
                    <label
                      key={key}
                      className="flex items-start gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface-2)]/40 hover:border-[var(--border-strong)] cursor-pointer transition"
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

              <div className="pl-4 border-l-2 border-[var(--primary)] py-0.5 space-y-1">
                <div className="text-xs font-semibold text-[var(--fg)]">Gợi ý thực hành</div>
                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed m-0">{stage.practice}</p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[var(--fg)] block">
                  Ghi chú của bạn (tự lưu trên máy)
                </label>
                <textarea
                  value={store.notes[stage.id] || ""}
                  onChange={(e) => onChangeNote(stage.id, e.target.value)}
                  placeholder="Ghi lại link Swagger SIT, câu hỏi cần hỏi team hoặc ghi chú cá nhân..."
                  className="w-full min-h-[110px] rounded-xl bg-[var(--surface-2)]/50 border border-[var(--border)] focus:border-[var(--primary)] p-3.5 text-sm outline-none resize-y"
                />
              </div>

              <div className="pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={goPrev}
                  className="px-3.5 py-2 rounded-xl text-sm font-medium border border-[var(--border)] text-[var(--fg-secondary)] hover:text-[var(--fg)] cursor-pointer inline-flex items-center gap-1.5"
                >
                  <ArrowLeft className="w-4 h-4" /> Quay lại
                </button>

                {stageIdx < ROADMAP_STAGES.length - 1 ? (
                  <button
                    onClick={goNext}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white hover:opacity-90 transition cursor-pointer inline-flex items-center gap-2"
                  >
                    Sang {STAGE_SHORT[stageIdx + 1]} <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => onNavigate("hub")}
                    className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white hover:opacity-90 transition cursor-pointer inline-flex items-center gap-2"
                  >
                    Làm Quiz ôn tập <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </article>
      </div>
    </div>
  );
}
