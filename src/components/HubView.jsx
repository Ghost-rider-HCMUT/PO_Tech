import React, { useState } from "react";
import { Copy, RotateCcw, Search, Target, CheckSquare, BookOpen } from "lucide-react";
import { PO_QUIZZES, SA_REVIEW_CHECKLIST, GLOSSARY_TERMS } from "../data/roadmapData";

export default function HubView({ store, onAnswerQuiz, onResetQuiz, onToggleSaCheck, onToast }) {
  const [quizIdx, setQuizIdx] = useState(0);
  const [glossaryCat, setGlossaryCat] = useState("Tất cả");
  const [glossaryQuery, setGlossaryQuery] = useState("");

  const q = PO_QUIZZES[quizIdx];
  const picked = store.quizAnswers[quizIdx];
  const answered = picked !== undefined;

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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Quiz */}
        <div className="lg:col-span-7 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                <Target className="w-5 h-5 text-[var(--primary)]" />
                Kiểm tra tình huống Tech PO (10 câu)
              </h2>
              <p className="text-xs text-[var(--fg-muted)] mt-0.5">
                Thực chiến API, Postman, T24, CMS, BPM &amp; AI Governance
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-mono-code font-bold bg-[var(--primary-soft)] text-[var(--primary)]">
              Câu {quizIdx + 1}/{PO_QUIZZES.length}
            </span>
          </div>

          <div className="text-sm font-bold leading-relaxed">{q.q}</div>

          <div className="space-y-2">
            {q.options.map((opt, idx) => {
              let cls = "border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--primary)] hover:bg-[var(--primary-soft)]";
              if (answered) {
                if (idx === q.answer) cls = "border-[var(--success)] bg-[var(--success-soft)] font-semibold";
                else if (idx === picked) cls = "border-[var(--error)] bg-[var(--error-soft)]";
                else cls = "border-[var(--border)] bg-[var(--surface-2)] opacity-60";
              }
              return (
                <button
                  key={idx}
                  disabled={answered}
                  onClick={() => onAnswerQuiz(quizIdx, idx)}
                  className={`w-full text-left px-3.5 py-3 rounded-xl border text-xs sm:text-sm transition cursor-pointer disabled:cursor-default ${cls}`}
                >
                  <strong>{String.fromCharCode(65 + idx)}.</strong> {opt}
                </button>
              );
            })}
          </div>

          {answered && (
            <div
              className={`rounded-r-xl border-l-3 px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                picked === q.answer
                  ? "border-[var(--success)] bg-[var(--success-soft)]"
                  : "border-[var(--error)] bg-[var(--error-soft)]"
              }`}
            >
              <strong>{picked === q.answer ? "✓ Chính xác!" : "✗ Chưa đúng — giải thích:"}</strong> {q.explain}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
            <div className="flex items-center gap-2">
              <button
                disabled={quizIdx === 0}
                onClick={() => setQuizIdx(quizIdx - 1)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold border border-[var(--border)] bg-[var(--surface-2)] disabled:opacity-40 cursor-pointer"
              >
                ← Câu trước
              </button>
              <button
                disabled={quizIdx >= PO_QUIZZES.length - 1}
                onClick={() => setQuizIdx(quizIdx + 1)}
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--primary)] text-white disabled:opacity-40 cursor-pointer"
              >
                Câu tiếp →
              </button>
            </div>
            <button
              onClick={() => { onResetQuiz(); setQuizIdx(0); onToast("Đã đặt lại bài kiểm tra!"); }}
              className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Làm lại Quiz
            </button>
          </div>
        </div>

        {/* SA Review Checklist */}
        <div className="lg:col-span-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                <CheckSquare className="w-5 h-5 text-[var(--success)]" />
                Checklist Review SA/Dev
              </h2>
              <p className="text-xs text-[var(--fg-muted)] mt-0.5">Mang theo trong mọi buổi Solution Design</p>
            </div>
            <button
              onClick={copyChecklist}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--primary)] text-white inline-flex items-center gap-1.5 hover:opacity-95 cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" /> Copy Markdown
            </button>
          </div>

          <div className="space-y-2">
            {SA_REVIEW_CHECKLIST.map((item, idx) => {
              const checked = !!store.saChecks[idx];
              return (
                <label
                  key={idx}
                  className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-xs sm:text-sm cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => onToggleSaCheck(idx, e.target.checked)}
                    className="mt-0.5 accent-[var(--primary)] cursor-pointer shrink-0"
                  />
                  <span className={checked ? "line-through opacity-60" : ""}>{item}</span>
                </label>
              );
            })}
          </div>
        </div>
      </div>

      {/* Searchable Glossary */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[var(--cyan)]" />
              Từ điển Thuật ngữ Bank-Tech ({GLOSSARY_TERMS.length} thuật ngữ cốt lõi)
            </h2>
            <p className="text-xs text-[var(--fg-muted)] mt-0.5">
              Tra cứu nhanh khi họp cùng SA, BA, Kế toán và Vận hành
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[var(--fg-muted)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="Tìm: T24, COB, IDOR, GL, ISO 8583..."
              className="w-full pl-9 pr-3 py-2 rounded-xl text-xs sm:text-sm bg-[var(--surface-2)] border border-[var(--border)] focus:border-[var(--primary)] outline-none"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setGlossaryCat(c)}
              className={`px-3 py-1 rounded-lg text-xs font-bold border transition cursor-pointer ${
                c === glossaryCat
                  ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                  : "bg-[var(--surface-2)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--primary)]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredGlossary.map((g) => (
            <div key={g.term} className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-3.5">
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="font-extrabold text-sm text-[var(--primary)]">{g.term}</div>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--surface)] border border-[var(--border)] text-[var(--fg-muted)] shrink-0">
                  {g.cat}
                </span>
              </div>
              <p className="text-xs text-[var(--fg-secondary)] leading-relaxed">{g.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
