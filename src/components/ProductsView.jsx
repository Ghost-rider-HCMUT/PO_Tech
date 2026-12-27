import React, { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { BANKING_PRODUCTS } from "../data/roadmapData";

export default function ProductsView() {
  const [activeId, setActiveId] = useState(BANKING_PRODUCTS[0].id);
  const product = BANKING_PRODUCTS.find((p) => p.id === activeId) || BANKING_PRODUCTS[0];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold tracking-tight">Bản đồ 6 Mảng Sản phẩm Cốt lõi trong Ngân hàng</h2>
        <p className="text-xs sm:text-sm text-[var(--fg-secondary)] mt-1">
          Nhấp vào từng dòng sản phẩm để xem hành trình nghiệp vụ, phân bổ hệ thống (BFF – MCS – BPM – T24 – Thẻ), thuật ngữ và top Edge-cases PO hay gặp.
        </p>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {BANKING_PRODUCTS.map((p) => {
          const active = p.id === activeId;
          return (
            <button
              key={p.id}
              onClick={() => setActiveId(p.id)}
              className={`text-left rounded-2xl p-4 border transition cursor-pointer flex flex-col gap-3 ${
                active
                  ? "border-[var(--primary)] bg-[var(--surface)] ring-2 ring-[var(--primary-soft)] shadow-md"
                  : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] hover:-translate-y-0.5 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl">{p.icon}</span>
                <div className="flex flex-wrap gap-1 justify-end">
                  {p.systems.map((s) => (
                    <span key={s} className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-[var(--surface-2)] border border-[var(--border)] text-[var(--fg-secondary)]">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <div className="font-extrabold text-sm sm:text-base">{p.name}</div>
                <div className="text-xs text-[var(--fg-muted)] mt-1 leading-relaxed">{p.tagline}</div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Product Detail */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 shadow-md space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">{product.icon}</span>
              <h3 className="text-xl font-extrabold">{product.name}</h3>
            </div>
            <p className="text-sm text-[var(--fg-secondary)] mt-2 max-w-3xl leading-relaxed">{product.summary}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {product.systems.map((s) => (
              <span key={s} className="px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--primary-soft)] text-[var(--primary)]">
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-2">
              1. Hành trình Nghiệp vụ End-to-End
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
              {product.businessFlow.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>

          <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[var(--primary)] mb-2">
              2. Mapping lên Hệ thống Bank
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[var(--fg-secondary)] leading-relaxed">
              {product.systemMapping.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>

          <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[var(--cyan)] mb-2.5">
              3. Thuật ngữ Nghiệp vụ Cốt lõi
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {product.keyTerms.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--cyan-soft)] text-[var(--cyan)]">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-[var(--warning-soft)] border border-[var(--warning)] p-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-[var(--warning)] mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              4. Top Edge-cases PO hay bị &ldquo;dính đạn&rdquo;
            </h4>
            <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm text-[var(--fg)] leading-relaxed">
              {product.edgeCases.map((x, i) => <li key={i}>{x}</li>)}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
