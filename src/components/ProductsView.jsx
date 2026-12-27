import React, { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { BANKING_PRODUCTS } from "../data/roadmapData";

export default function ProductsView() {
  const [activeId, setActiveId] = useState(BANKING_PRODUCTS[0].id);
  const product = BANKING_PRODUCTS.find((p) => p.id === activeId) || BANKING_PRODUCTS[0];

  return (
    <div className="space-y-5">
      {/* Clean Compact Product Selector Bar */}
      <div className="flex flex-wrap gap-2">
        {BANKING_PRODUCTS.map((p) => {
          const active = p.id === activeId;
          return (
            <button
              key={p.id}
              onClick={() => setActiveId(p.id)}
              className={`px-4 py-2.5 rounded-xl border text-sm font-bold transition cursor-pointer inline-flex items-center gap-2 ${
                active
                  ? "border-[var(--primary)] bg-[var(--primary)] text-white shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--primary)]"
              }`}
            >
              <span>{p.icon}</span>
              <span>{p.name}</span>
            </button>
          );
        })}
      </div>

      {/* Spacious Editorial Product Playbook */}
      <article className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 shadow-sm space-y-6">
        <div className="pb-5 border-b border-[var(--border)] flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl">{product.icon}</span>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">{product.name}</h2>
            </div>
            <p className="text-[15px] text-[var(--fg-secondary)] max-w-3xl leading-relaxed m-0">
              {product.summary}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {product.systems.map((s) => (
              <span key={s} className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--primary-soft)] text-[var(--primary)]">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Flow */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)]">
              1. Hành trình Nghiệp vụ End-to-End
            </h3>
            <ol className="space-y-2.5 list-none p-0 m-0">
              {product.businessFlow.map((step, i) => (
                <li key={i} className="flex items-start gap-3 p-3.5 rounded-xl bg-[var(--surface-2)]/70 border border-[var(--border)]/70 text-[14.5px] leading-relaxed">
                  <span className="w-6 h-6 rounded-full bg-[var(--primary)] text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* System Mapping */}
          <div className="space-y-5">
            <div className="space-y-3">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)]">
                2. Phân bổ trách nhiệm trên Hệ thống Bank
              </h3>
              <ul className="space-y-2.5 list-none p-0 m-0">
                {product.systemMapping.map((m, i) => (
                  <li key={i} className="p-3.5 rounded-xl bg-[var(--surface-2)]/70 border border-[var(--border)]/70 text-[14.5px] leading-relaxed">
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--cyan)]">
                3. Thuật ngữ Nghiệp vụ Cốt lõi
              </h3>
              <div className="flex flex-wrap gap-2">
                {product.keyTerms.map((t) => (
                  <span key={t} className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--cyan-soft)] text-[var(--cyan)]">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Edge Cases Callout */}
        <div className="rounded-2xl bg-[var(--warning-soft)] border border-[var(--warning)]/45 p-5 space-y-2.5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--warning)] flex items-center gap-1.5 m-0">
            <AlertTriangle className="w-4 h-4" />
            4. Top Edge-cases PO hay bị &ldquo;dính đạn&rdquo; khi làm sản phẩm này
          </h3>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px] text-[var(--fg)] leading-relaxed m-0">
            {product.edgeCases.map((x, i) => <li key={i}>{x}</li>)}
          </ul>
        </div>
      </article>
    </div>
  );
}
