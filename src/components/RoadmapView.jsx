import React, { useState } from "react";
import { ChevronDown, CheckCircle2, Clock, Search, Wrench, NotebookPen } from "lucide-react";
import { ROADMAP_STAGES } from "../data/roadmapData";

const BADGE_CLASSES = {
  "badge-primary": "bg-[var(--primary-soft)] text-[var(--primary)]",
  "badge-cyan": "bg-[var(--cyan-soft)] text-[var(--cyan)]",
  "badge-accent": "bg-[var(--accent-soft)] text-[var(--accent)]",
  "badge-success": "bg-[var(--success-soft)] text-[var(--success)]",
  "badge-warning": "bg-[var(--warning-soft)] text-[var(--warning)]"
};

export default function RoadmapView({ store, onToggleLesson, onToggleCriteria, onChangeNote }) {
  const [filterStage, setFilterStage] = useState("all");
  const [query, setQuery] = useState("");
  const [openLessons, setOpenLessons] = useState(() => new Set(["s1-l1", "s1-l2"]));

  const stagePct = (st) => {
    const total = st.lessons.length + st.doneCriteria.length;
    let done = 0;
    st.lessons.forEach((l) => { if (store.completedLessons[l.id]) done++; });
    st.doneCriteria.forEach((_, i) => { if (store.completedCriteria[`${st.id}-c${i}`]) done++; });
    return total ? Math.round((done / total) * 100) : 0;
  };

  const toggleOpen = (id) => {
    setOpenLessons((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const q = query.trim().toLowerCase();
  const visibleStages = ROADMAP_STAGES.filter((st) => filterStage === "all" || st.id === filterStage);

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setFilterStage("all")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
              filterStage === "all"
                ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-md"
                : "bg-[var(--surface)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--primary)]"
            }`}
          >
            Tất cả 5 Giai đoạn
          </button>
          {ROADMAP_STAGES.map((st) => {
            const pct = stagePct(st);
            const active = filterStage === st.id;
            return (
              <button
                key={st.id}
                onClick={() => setFilterStage(st.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer inline-flex items-center gap-2 ${
                  active
                    ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-md"
                    : "bg-[var(--surface)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--primary)]"
                }`}
              >
                <span>GĐ {st.number}</span>
                <span className={`px-1.5 py-0.5 rounded-full text-[11px] ${active ? "bg-white/25" : "bg-[var(--surface-2)]"}`}>
                  {pct}%
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-[var(--fg-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm: Postman, T24, Idempotency, thẻ..."
            className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)] outline-none"
          />
        </div>
      </div>

      {/* Stage Cards */}
      <div className="space-y-5">
        {visibleStages.map((st) => {
          const matchingLessons = st.lessons.filter((l) => {
            if (!q) return true;
            return [l.title, ...l.tags, ...l.points, l.callout, st.title, st.goal].join(" ").toLowerCase().includes(q);
          });
          if (q && matchingLessons.length === 0) return null;
          const pct = stagePct(st);

          return (
            <article key={st.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm">
              {/* Stage Header */}
              <div className="p-5 bg-[var(--surface-2)] border-b border-[var(--border)] flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${BADGE_CLASSES[st.badgeClass] || BADGE_CLASSES["badge-primary"]}`}>
                      {st.badge}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--fg-secondary)]">
                      {st.weeks}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold tracking-tight mt-2">{st.title}</h2>
                  <p className="text-xs sm:text-sm text-[var(--fg-secondary)] mt-1">{st.goal}</p>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-2xl font-extrabold text-[var(--primary)] leading-none">{pct}%</div>
                  <div className="text-xs text-[var(--fg-muted)] mt-1">Tiến độ GĐ {st.number}</div>
                </div>
              </div>

              {/* Stage Body */}
              <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-7 space-y-3">
                  {matchingLessons.map((l) => {
                    const checked = !!store.completedLessons[l.id];
                    const isOpen = openLessons.has(l.id) || !!q;
                    return (
                      <div
                        key={l.id}
                        className={`rounded-xl border transition overflow-hidden ${
                          checked ? "border-[var(--success)]/50" : "border-[var(--border)]"
                        } bg-[var(--surface)]`}
                      >
                        <div
                          onClick={() => toggleOpen(l.id)}
                          className="p-3.5 flex items-start gap-3 cursor-pointer hover:bg-[var(--surface-2)] transition"
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => onToggleLesson(l.id, e.target.checked)}
                            className="w-5 h-5 mt-0.5 accent-[var(--success)] cursor-pointer shrink-0"
                            aria-label={l.title}
                          />
                          <div className="min-w-0 flex-1">
                            <div className={`font-bold text-sm leading-snug ${checked ? "text-[var(--success)]" : ""}`}>
                              {l.title}
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5 mt-1.5 text-xs text-[var(--fg-muted)]">
                              <span className="inline-flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5" />
                                {l.duration}
                              </span>
                              {l.tags.map((t) => (
                                <span key={t} className="px-2 py-0.5 rounded-md bg-[var(--surface-2)] border border-[var(--border)] text-[11px] font-medium">
                                  {t}
                                </span>
                              ))}
                            </div>
                          </div>
                          <ChevronDown className={`w-4 h-4 text-[var(--fg-muted)] shrink-0 mt-1 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                        </div>

                        {isOpen && (
                          <div className="px-4 pb-4 pt-3 pl-11 border-t border-dashed border-[var(--border)] text-xs sm:text-sm text-[var(--fg-secondary)] space-y-2.5">
                            <ul className="list-disc pl-4 space-y-1.5">
                              {l.points.map((pt, i) => (
                                <li key={i} className="leading-relaxed">{pt}</li>
                              ))}
                            </ul>
                            <div className="rounded-r-lg border-l-3 border-[var(--primary)] bg-[var(--primary-soft)] px-3 py-2 text-xs text-[var(--fg)] leading-relaxed">
                              {l.callout}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Stage Sidebar */}
                <aside className="lg:col-span-5 space-y-3.5">
                  <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-secondary)] flex items-center gap-1.5 mb-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[var(--success)]" />
                      Đầu ra kiểm chứng (Done Criteria)
                    </h3>
                    <div className="space-y-2">
                      {st.doneCriteria.map((c, idx) => {
                        const key = `${st.id}-c${idx}`;
                        const checked = !!store.completedCriteria[key];
                        return (
                          <label key={key} className="flex items-start gap-2.5 text-xs sm:text-sm cursor-pointer">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => onToggleCriteria(key, e.target.checked)}
                              className="mt-1 accent-[var(--primary)] cursor-pointer shrink-0"
                            />
                            <span className={checked ? "line-through opacity-65" : ""}>{c}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-secondary)] flex items-center gap-1.5 mb-2">
                      <Wrench className="w-4 h-4 text-[var(--cyan)]" />
                      Bài thực hành khuyến nghị
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">{st.practice}</p>
                  </div>

                  <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-4">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-secondary)] flex items-center gap-1.5 mb-2">
                      <NotebookPen className="w-4 h-4 text-[var(--accent)]" />
                      Ghi chú cá nhân (Tự động lưu)
                    </h3>
                    <textarea
                      value={store.notes[st.id] || ""}
                      onChange={(e) => onChangeNote(st.id, e.target.value)}
                      placeholder="Ghi lại link Swagger SIT, câu hỏi cần hỏi SA/BA hoặc note riêng của bạn..."
                      className="w-full min-h-[82px] rounded-lg bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)] p-2.5 text-xs sm:text-sm outline-none resize-y"
                    />
                  </div>
                </aside>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
