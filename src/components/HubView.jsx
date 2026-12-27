import React, { useState } from "react";
import { Copy, RotateCcw, Search, Target, CheckSquare, BookOpen } from "lucide-react";
import { PO_QUIZZES, SA_REVIEW_CHECKLIST, GLOSSARY_TERMS } from "../data/roadmapData";
import RichText from "./RichText";

export default function HubView({ store, onAnswerQuiz, onResetQuiz, onToggleSaCheck, onToast }) {
  const [subTab, setSubTab] = useState("quiz");
  const [quizIdx, setQuizIdx] = useState(0);
  const [glossaryCat, setGlossaryCat] = useState("Tất cả");
  const [glossaryQuery, setGlossaryQuery] = useState("");

  const q = PO_QUIZZES[quizIdx];
  const picked = store.quizAnswers[quizIdx];
  const answered = picked !== undefined;
  const totalCorrect = PO_QUIZZES.filter((item, i) => store.quizAnswers[i] === item.answer).length;

  const copyChecklist = async () => {
    const md =
      "## Checklist Review Giải pháp (Banking PO)\n" +
      SA_REVIEW_CHECKLIST.map((c) => `- [ ] ${c}`).join("\n");
    try {
      await navigator.clipboard.writeText(md);
      onToast("Đã copy Checklist để dán vào Confluence/Jira.");
    } catch {
      onToast("Không copy tự động được.");
    }
  };

  const cats = ["Tất cả", ...new Set(GLOSSARY_TERMS.map((g) => g.cat))];
  const filteredGlossary = GLOSSARY_TERMS.filter((g) => {
    const okCat = glossaryCat === "Tất cả" || g.cat === glossaryCat;
    const okQ =
      !glossaryQuery.trim() ||
      (g.term + " " + g.desc + " " + g.cat).toLowerCase().includes(glossaryQuery.trim().toLowerCase());
    return okCat && okQ;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Clean Underline Tabs */}
      <div className="flex items-center gap-2 border-b border-[var(--border)] overflow-x-auto no-scrollbar">
        {[
          { id: "quiz", label: `Quiz tình huống (${totalCorrect}/${PO_QUIZZES.length})`, icon: Target },
          { id: "checklist", label: "Checklist họp SA/Dev", icon: CheckSquare },
          { id: "glossary", label: `Từ điển (${GLOSSARY_TERMS.length})`, icon: BookOpen }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-3.5 py-2.5 text-sm whitespace-nowrap inline-flex items-center gap-2 border-b-2 -mb-px transition cursor-pointer ${
                active
                  ? "border-[var(--primary)] text-[var(--fg)] font-semibold"
                  : "border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)] font-medium"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tab 1: Quiz */}
      {subTab === "quiz" && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-[var(--primary)]">
                Câu {quizIdx + 1} / {PO_QUIZZES.length}
              </span>
              <div className="w-36 h-1.5 rounded-full bg-[var(--surface-2)] overflow-hidden">
                <div className="h-full bg-[var(--primary)] transition-all" style={{ width: `${((quizIdx + 1) / PO_QUIZZES.length) * 100}%` }} />
              </div>
            </div>
            <button
              onClick={() => { onResetQuiz(); setQuizIdx(0); onToast("Đã đặt lại Quiz."); }}
              className="text-xs font-medium text-[var(--fg-muted)] hover:text-[var(--fg)] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Làm lại
            </button>
          </div>

          <h2 className="text-base sm:text-lg font-semibold leading-relaxed text-[var(--fg)]"><RichText text={q.q} /></h2>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              let cls = "border-[var(--border)] bg-[var(--bg)]/50 hover:border-[var(--border-strong)]";
              if (answered) {
                if (idx === q.answer) cls = "border-[var(--success)] bg-[var(--success-soft)] font-medium";
                else if (idx === picked) cls = "border-[var(--error)] bg-[var(--error-soft)]";
                else cls = "border-[var(--border)] opacity-50";
              }
              return (
                <button
                  key={idx}
                  disabled={answered}
                  onClick={() => onAnswerQuiz(quizIdx, idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-[14.5px] leading-relaxed transition cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className={`pl-4 border-l-2 py-0.5 text-[14.5px] leading-relaxed text-[var(--fg-secondary)] ${
              picked === q.answer ? "border-[var(--success)]" : "border-[var(--error)]"
            }`}>
              <strong className={picked === q.answer ? "text-[var(--success)]" : "text-[var(--error)]"}>
                {picked === q.answer ? "Đúng rồi! " : "Chưa chính xác — "}
              </strong>
              {q.explain}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
            <button
              disabled={quizIdx === 0}
              onClick={() => setQuizIdx(quizIdx - 1)}
              className="px-3.5 py-2 rounded-xl text-sm font-medium border border-[var(--border)] text-[var(--fg-secondary)] disabled:opacity-35 cursor-pointer"
            >
              ← Câu trước
            </button>
            <button
              disabled={quizIdx >= PO_QUIZZES.length - 1}
              onClick={() => setQuizIdx(quizIdx + 1)}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[var(--primary)] text-white disabled:opacity-35 cursor-pointer"
            >
              Câu tiếp →
            </button>
          </div>
        </div>
      )}

      {/* Sub-tab 2: SA Review Checklist */}
      {subTab === "checklist" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">12 điểm rà soát khi họp giải pháp với team</h2>
              <p className="text-sm text-[var(--fg-muted)] m-0">Copy nhanh để gắn vào đầu trang PRD hoặc phiếu Jira</p>
            </div>
            <button
              onClick={copyChecklist}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[var(--primary)] text-white inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Markdown
            </button>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)] overflow-hidden">
            {SA_REVIEW_CHECKLIST.map((item, idx) => {
              const checked = !!store.saChecks[idx];
              return (
                <label
                  key={idx}
                  className="flex items-start gap-3 p-4 text-[14.5px] leading-relaxed cursor-pointer hover:bg-[var(--surface-2)]/40 transition"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onToggleSaCheck(idx, e.target.checked)}
                    className="w-4 h-4 mt-1 accent-[var(--success)] cursor-pointer shrink-0"
                  />
                  <span className={checked ? "line-through text-[var(--fg-muted)]" : "text-[var(--fg-secondary)]"}>
                    <RichText text={item} />
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-tab 3: Glossary */}
      {subTab === "glossary" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {cats.map((c) => (
                <button
                  key={c}
                  onClick={() => setGlossaryCat(c)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                    c === glossaryCat
                      ? "bg-[var(--primary-soft)] text-[var(--primary)] font-semibold"
                      : "bg-[var(--surface)] border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-[var(--fg-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Tìm thuật ngữ..."
                className="w-full pl-9 pr-3 py-1.5 rounded-lg text-sm bg-[var(--surface)] border border-[var(--border)] focus:border-[var(--primary)] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredGlossary.map((g) => (
              <div key={g.term} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="font-semibold text-[14.5px] text-[var(--fg)]">{g.term}</div>
                  <span className="text-[11px] text-[var(--fg-muted)] shrink-0">{g.cat}</span>
                </div>
                <p className="text-[13.5px] text-[var(--fg-secondary)] leading-relaxed m-0">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
