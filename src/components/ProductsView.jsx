import React, { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { BANKING_PRODUCTS } from "../data/roadmapData";

export default function ProductsView() {
  const [activeId, setActiveId] = useState(BANKING_PRODUCTS[0].id);
  const product = BANKING_PRODUCTS.find((p) => p.id === activeId) || BANKING_PRODUCTS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Vertical Product Selector (Clean, single column on desktop; compact horizontal on mobile) */}
      <aside className="lg:col-span-3 space-y-2 lg:sticky lg:top-20">
        <div className="text-xs font-semibold text-[var(--fg-muted)] px-3 hidden lg:block">
          6 dòng sản phẩm chính
        </div>
        <div className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {BANKING_PRODUCTS.map((p) => {
            const active = p.id === activeId;
            return (
              <button
                key={p.id}
                onClick={() => { setActiveId(p.id); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className={`text-left px-3.5 py-2.5 rounded-xl transition cursor-pointer flex items-center gap-2.5 whitespace-nowrap lg:whitespace-normal shrink-0 ${
                  active
                    ? "bg-[var(--surface)] ring-1 ring-[var(--border-strong)] text-[var(--fg)] font-semibold"
                    : "text-[var(--fg-secondary)] hover:bg-[var(--surface)]/60 font-medium"
                }`}
              >
                <span className="text-lg shrink-0">{p.icon}</span>
                <span className="text-[13.5px] leading-snug">{p.name}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Clean Editorial Product Playbook */}
      <article className="lg:col-span-9 max-w-3xl space-y-8">
        <header className="space-y-3 pb-6 border-b border-[var(--border)]">
          <div className="flex flex-wrap items-center gap-1.5">
            {product.systems.map((s) => (
              <span key={s} className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--fg-secondary)]">
                {s}
              </span>
            ))}
          </div>
          <h1 className="text-2xl sm:text-[28px] font-semibold tracking-tight flex items-center gap-3">
            <span>{product.icon}</span>
            <span>{product.name}</span>
          </h1>
          <p className="text-[15.5px] text-[var(--fg-secondary)] leading-[1.75] m-0">
            {product.summary}
          </p>
        </header>

        {/* Flow */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-[var(--fg)]">Hành trình nghiệp vụ từ đầu đến cuối</h2>
          <ol className="space-y-2.5 list-none p-0 m-0">
            {product.businessFlow.map((step, i) => (
              <li key={i} className="flex items-start gap-3 p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[14.5px] leading-relaxed">
                <span className="w-6 h-6 rounded-full bg-[var(--surface-2)] text-[var(--primary)] text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="text-[var(--fg-secondary)]">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* System Mapping */}
        <section className="space-y-3">
          <h2 className="text-sm font-semibold text-[var(--fg)]">Hệ thống nào lo phần việc nào</h2>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)] overflow-hidden">
            {product.systemMapping.map((m, i) => (
              <div key={i} className="p-3.5 text-[14.5px] leading-relaxed text-[var(--fg-secondary)]">
                {m}
              </div>
            ))}
          </div>
        </section>

        {/* Key Terms */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-semibold text-[var(--fg)]">Mấy thuật ngữ cần biết</h2>
          <div className="flex flex-wrap gap-2">
            {product.keyTerms.map((t) => (
              <span key={t} className="px-3 py-1 rounded-lg text-xs font-medium bg-[var(--surface)] border border-[var(--border)] text-[var(--fg-secondary)]">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Edge Cases */}
        <section className="pl-4 border-l-2 border-[var(--warning)] space-y-2 py-0.5">
          <h2 className="text-sm font-semibold text-[var(--warning)] flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" />
            Các tình huống dễ dính lỗi khi làm sản phẩm này
          </h2>
          <ul className="list-disc pl-4 space-y-2 text-[14.5px] text-[var(--fg-secondary)] leading-relaxed m-0">
            {product.edgeCases.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
        </section>
      </article>
    </div>
  );
}
