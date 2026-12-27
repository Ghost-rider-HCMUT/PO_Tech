import React, { useState } from "react";
import { Copy, RotateCcw, Search, Target, CheckSquare, BookOpen } from "lucide-react";
import { PO_QUIZZES, SA_REVIEW_CHECKLIST, GLOSSARY_TERMS } from "../data/roadmapData";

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
      "## Checklist Review Giải pháp Kỹ thuật (Banking Tech PO)\n" +
      SA_REVIEW_CHECKLIST.map((c) => `- [ ] ${c}`).join("\n");
    try {
      await navigator.clipboard.writeText(md);
      onToast("Đã copy Checklist Markdown để dán vào Confluence/Jira!");
    } catch {
      onToast("Không copy tự động được — hãy kiểm tra quyền clipboard.");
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
    <div className="space-y-5">
      {/* Focused Sub-tabs so each tool gets clean space */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "quiz", label: `Quiz tình huống (${totalCorrect}/${PO_QUIZZES.length})`, icon: Target },
          { id: "checklist", label: "Checklist Review SA/Dev", icon: CheckSquare },
          { id: "glossary", label: `Từ điển Bank-Tech (${GLOSSARY_TERMS.length})`, icon: BookOpen }
        ].map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id)}
              className={`px-4 py-2.5 rounded-xl border text-sm font-bold inline-flex items-center gap-2 transition cursor-pointer ${
                active
                  ? "bg-[var(--primary)] text-white border-[var(--primary)] shadow-sm"
                  : "bg-[var(--surface)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--primary)]"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tab 1: Focused Quiz */}
      {subTab === "quiz" && (
        <div className="max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)]">
                Câu hỏi {quizIdx + 1} / {PO_QUIZZES.length}
              </span>
              <div className="w-48 h-1.5 rounded-full bg-[var(--surface-2)] mt-1.5 overflow-hidden">
                <div
                  className="h-full bg-[var(--primary)] transition-all"
                  style={{ width: `${((quizIdx + 1) / PO_QUIZZES.length) * 100}%` }}
                />
              </div>
            </div>
            <button
              onClick={() => { onResetQuiz(); setQuizIdx(0); onToast("Đã đặt lại bài kiểm tra!"); }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Làm lại Quiz
            </button>
          </div>

          <h2 className="text-base sm:text-lg font-extrabold leading-relaxed">{q.q}</h2>

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              let cls = "border-[var(--border)] bg-[var(--surface-2)]/70 hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]";
              if (answered) {
                if (idx === q.answer) cls = "border-[var(--success)] bg-[var(--success-soft)] font-semibold";
                else if (idx === picked) cls = "border-[var(--error)] bg-[var(--error-soft)]";
                else cls = "border-[var(--border)] bg-[var(--surface-2)] opacity-55";
              }
              return (
                <button
                  key={idx}
                  disabled={answered}
                  onClick={() => onAnswerQuiz(quizIdx, idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-[15px] leading-relaxed transition cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-xl border-l-3 px-4 py-3.5 text-sm sm:text-[15px] leading-relaxed ${
                picked === q.answer
                  ? "border-[var(--success)] bg-[var(--success-soft)]"
                  : "border-[var(--error)] bg-[var(--error-soft)]"
              }`}
            >
              <strong>{picked === q.answer ? "✓ Chính xác!" : "✗ Chưa đúng — giải thích:"}</strong> {q.explain}
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-[var(--border)]">
            <button
              disabled={quizIdx === 0}
              onClick={() => setQuizIdx(quizIdx - 1)}
              className="px-4 py-2 rounded-xl text-sm font-semibold border border-[var(--border)] bg-[var(--surface-2)] disabled:opacity-40 cursor-pointer"
            >
              ← Câu trước
            </button>
            <button
              disabled={quizIdx >= PO_QUIZZES.length - 1}
              onClick={() => setQuizIdx(quizIdx + 1)}
              className="px-5 py-2 rounded-xl text-sm font-bold bg-[var(--primary)] text-white disabled:opacity-40 cursor-pointer"
            >
              Câu tiếp →
            </button>
          </div>
        </div>
      )}

      {/* Sub-tab 2: Clean SA Review Checklist */}
      {subTab === "checklist" && (
        <div className="max-w-3xl rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
            <div>
              <h2 className="text-xl font-extrabold">Checklist 12 điểm Review Giải pháp với SA/Dev</h2>
              <p className="text-sm text-[var(--fg-muted)] mt-1">
                Rà soát nhanh trong mọi buổi Grooming / Solution Design trước khi chốt triển khai
              </p>
            </div>
            <button
              onClick={copyChecklist}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[var(--primary)] text-white inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Markdown
            </button>
          </div>

          <div className="space-y-2.5">
            {SA_REVIEW_CHECKLIST.map((item, idx) => {
              const checked = !!store.saChecks[idx];
              return (
                <label
                  key={idx}
                  className={`flex items-start gap-3 p-4 rounded-xl border text-[15px] leading-relaxed cursor-pointer transition ${
                    checked
                      ? "border-[var(--success)]/50 bg-[var(--success-soft)]"
                      : "border-[var(--border)] bg-[var(--surface-2)]/70 hover:border-[var(--primary)]"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onToggleSaCheck(idx, e.target.checked)}
                    className="w-5 h-5 mt-0.5 accent-[var(--success)] cursor-pointer shrink-0"
                  />
                  <span className={checked ? "line-through opacity-70" : ""}>{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      )}

      {/* Sub-tab 3: Clean Glossary */}
      {subTab === "glossary" && (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {cats.map((c) => (
                <button
                  key={c}
                  onClick={() => setGlossaryCat(c)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    c === glossaryCat
                      ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                      : "bg-[var(--surface-2)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--primary)]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-[var(--fg-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Tìm: T24, COB, IDOR, GL, ISO 8583..."
                className="w-full pl-9 pr-3 py-2 rounded-xl text-sm bg-[var(--surface-2)] border border-[var(--border)] focus:border-[var(--primary)] outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {filteredGlossary.map((g) => (
              <div key={g.term} className="rounded-xl bg-[var(--surface-2)]/70 border border-[var(--border)] p-4">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <div className="font-extrabold text-[15px] text-[var(--primary)]">{g.term}</div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--fg-muted)] shrink-0">
                    {g.cat}
                  </span>
                </div>
                <p className="text-sm text-[var(--fg-secondary)] leading-relaxed m-0">{g.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
