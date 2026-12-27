import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw, Star } from "lucide-react";
import { SIM_SCENARIOS, SIM_SYSTEM_NODES } from "../data/labsData";

const STATE_BADGE = {
  neutral: "bg-[var(--surface-2)] text-[var(--fg-secondary)] border-[var(--border)]",
  primary: "bg-[var(--primary-soft)] text-[var(--primary)] border-[var(--primary)]",
  warning: "bg-[var(--warning-soft)] text-[var(--warning)] border-[var(--warning)]",
  success: "bg-[var(--success-soft)] text-[var(--success)] border-[var(--success)]",
  error: "bg-[var(--error-soft)] text-[var(--error)] border-[var(--error)]"
};

function colorForType(type) {
  if (type === "error") return "var(--error)";
  if (type === "async") return "var(--accent)";
  return "var(--primary)";
}

function markerForType(type) {
  if (type === "error") return "url(#arrow-error)";
  if (type === "async") return "url(#arrow-async)";
  return "url(#arrow-sync)";
}

export default function SimulatorView() {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [mode, setMode] = useState("happy");
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedNode, setSelectedNode] = useState("mcs");
  const [isPlaying, setIsPlaying] = useState(false);

  const svgRef = useRef(null);
  const packetGroupRef = useRef(null);
  const packetDotRef = useRef(null);
  const packetHaloRef = useRef(null);
  const labelGroupRef = useRef(null);
  const labelBgRef = useRef(null);
  const labelTextRef = useRef(null);

  const steps = SIM_SCENARIOS[scenarioIdx][mode];
  const safeStepIdx = Math.min(stepIdx, steps.length - 1);
  const step = steps[safeStepIdx];
  const activeColor = colorForType(step.type);

  // Auto-play timer
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev < steps.length - 1) {
          const next = prev + 1;
          setSelectedNode(steps[next].to);
          return next;
        }
        setIsPlaying(false);
        return prev;
      });
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying, steps]);

  // Animate glowing packet along the active SVG path
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const pathEl = svg.querySelector(`#${step.edge}`);
    if (!pathEl) return;

    const totalLen = pathEl.getTotalLength();
    const midPt = pathEl.getPointAtLength(totalLen * 0.5);

    if (packetDotRef.current) packetDotRef.current.setAttribute("fill", activeColor);
    if (packetHaloRef.current) packetHaloRef.current.setAttribute("fill", activeColor);
    if (packetGroupRef.current) packetGroupRef.current.setAttribute("visibility", "visible");

    const labelText = step.edgeLabel;
    const textWidth = Math.max(94, labelText.length * 7.2 + 20);
    const lx = Math.max(10, Math.min(850 - textWidth, midPt.x - textWidth / 2));
    const ly = Math.max(36, Math.min(332, midPt.y - 28));

    if (labelBgRef.current && labelTextRef.current && labelGroupRef.current) {
      labelBgRef.current.setAttribute("x", lx);
      labelBgRef.current.setAttribute("y", ly);
      labelBgRef.current.setAttribute("width", textWidth);
      labelBgRef.current.setAttribute("stroke", activeColor);
      labelTextRef.current.setAttribute("x", lx + textWidth / 2);
      labelTextRef.current.setAttribute("y", ly + 15);
      labelTextRef.current.textContent = labelText;
      labelGroupRef.current.setAttribute("visibility", "visible");
    }

    let rafId;
    let startTs = null;
    const dur = 1250;
    const tick = (ts) => {
      if (!startTs) startTs = ts;
      const p = ((ts - startTs) % dur) / dur;
      const pt = pathEl.getPointAtLength(p * totalLen);
      if (packetGroupRef.current) {
        packetGroupRef.current.setAttribute("transform", `translate(${pt.x}, ${pt.y})`);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [step, activeColor]);

  const edgeProps = (id, dashed = false) => {
    const isActive = step.edge === id;
    return {
      id,
      className: "edge-path",
      fill: "none",
      stroke: isActive ? activeColor : "var(--border-strong)",
      strokeWidth: isActive ? 3.2 : 2,
      opacity: isActive ? 1 : 0.4,
      strokeDasharray: dashed ? "5 4" : undefined,
      markerEnd: isActive ? markerForType(step.type) : "url(#arrow-default)"
    };
  };

  const nodeStroke = (key) => {
    if (key === step.from || key === step.to) return { stroke: activeColor, width: 2.4 };
    if (key === selectedNode) return { stroke: "var(--cyan)", width: 2 };
    return { stroke: "var(--border-strong)", width: 1.5 };
  };

  const nodeInfo = SIM_SYSTEM_NODES[selectedNode];

  return (
    <div className="space-y-4">
      {/* Top Scenario + Mode Bar */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          {SIM_SCENARIOS.map((sc, idx) => (
            <button
              key={sc.id}
              onClick={() => { setIsPlaying(false); setScenarioIdx(idx); setStepIdx(0); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                idx === scenarioIdx
                  ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                  : "bg-[var(--surface-2)] text-[var(--fg-secondary)] border-[var(--border)] hover:border-[var(--primary)]"
              }`}
            >
              {sc.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex p-1 rounded-xl bg-[var(--surface-2)] border border-[var(--border)] text-xs font-bold">
            <button
              onClick={() => { setIsPlaying(false); setMode("happy"); setStepIdx(0); }}
              className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                mode === "happy" ? "bg-[var(--success)] text-white" : "text-[var(--fg-muted)]"
              }`}
            >
              ✓ Happy Path
            </button>
            <button
              onClick={() => { setIsPlaying(false); setMode("error"); setStepIdx(0); }}
              className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                mode === "error" ? "bg-[var(--error)] text-white" : "text-[var(--fg-muted)]"
              }`}
            >
              ⚠ Lỗi / Timeout
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-[var(--fg-muted)]">Trạng thái:</span>
            <span className={`px-2.5 py-1 rounded-lg font-mono-code font-bold border ${STATE_BADGE[step.stateColor] || STATE_BADGE.neutral}`}>
              {step.state}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-start">
        {/* Left: SVG + Timeline */}
        <div className="xl:col-span-7 space-y-4 min-w-0">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => {
                    if (!isPlaying && safeStepIdx >= steps.length - 1) setStepIdx(0);
                    setIsPlaying((p) => !p);
                  }}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[var(--primary)] text-white inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {isPlaying ? "Tạm dừng" : "Chạy tự động"}
                </button>
                <button
                  disabled={safeStepIdx === 0}
                  onClick={() => { setIsPlaying(false); setStepIdx(safeStepIdx - 1); setSelectedNode(steps[safeStepIdx - 1].to); }}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--surface-2)] border border-[var(--border)] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1"
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Trước
                </button>
                <button
                  disabled={safeStepIdx >= steps.length - 1}
                  onClick={() => { setIsPlaying(false); setStepIdx(safeStepIdx + 1); setSelectedNode(steps[safeStepIdx + 1].to); }}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-semibold bg-[var(--surface-2)] border border-[var(--border)] disabled:opacity-40 cursor-pointer inline-flex items-center gap-1"
                >
                  Tiếp <ChevronRight className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { setIsPlaying(false); setStepIdx(0); setSelectedNode(steps[0].to); }}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[var(--border)] text-[var(--fg-muted)] hover:text-[var(--fg)] cursor-pointer inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Đặt lại
                </button>
                <span className="px-2.5 py-1 rounded-lg text-xs font-mono-code font-bold bg-[var(--surface-2)] border border-[var(--border)]">
                  Bước {safeStepIdx + 1}/{steps.length}
                </span>
              </div>

              <div className="flex items-center gap-3 text-xs text-[var(--fg-muted)]">
                <span className="inline-flex items-center gap-1.5"><span className="w-3.5 h-0.5 bg-[var(--primary)]" />Sync</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-3.5 border-t-2 border-dashed border-[var(--accent)]" />Async</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-3.5 h-0.5 bg-[var(--error)]" />Lỗi</span>
              </div>
            </div>

            <div className="w-full overflow-x-auto rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-2">
              <svg ref={svgRef} viewBox="0 0 860 360" className="w-full min-w-[640px] h-auto block select-none">
                <defs>
                  <marker id="arrow-default" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--fg-muted)" opacity="0.5" />
                  </marker>
                  <marker id="arrow-sync" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--primary)" />
                  </marker>
                  <marker id="arrow-async" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--accent)" />
                  </marker>
                  <marker id="arrow-error" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M 0 1 L 9 5 L 0 9 z" fill="var(--error)" />
                  </marker>
                </defs>

                {/* Network Zones */}
                <rect x="10" y="10" width="132" height="340" rx="10" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
                <text x="76" y="28" textAnchor="middle" fontSize="12" fill="var(--fg-muted)" fontWeight="700">Kênh (Client)</text>

                <rect x="154" y="10" width="154" height="340" rx="10" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
                <text x="231" y="28" textAnchor="middle" fontSize="12" fill="var(--fg-muted)" fontWeight="700">DMZ / BFF</text>

                <rect x="320" y="10" width="214" height="340" rx="10" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
                <text x="427" y="28" textAnchor="middle" fontSize="12" fill="var(--fg-muted)" fontWeight="700">Lớp Tích hợp (MCS)</text>

                <rect x="546" y="10" width="304" height="340" rx="10" fill="none" stroke="var(--border)" strokeDasharray="4 4" />
                <text x="698" y="28" textAnchor="middle" fontSize="12" fill="var(--fg-muted)" fontWeight="700">Hệ thống Lõi &amp; Nghiệp vụ</text>

                {/* Edges */}
                <path {...edgeProps("edge-app-bff")} d="M 132 175 L 166 175" />
                <path {...edgeProps("edge-bff-app")} d="M 166 197 L 132 197" />
                <path {...edgeProps("edge-bff-mcs")} d="M 296 175 L 336 175" />
                <path {...edgeProps("edge-mcs-bff")} d="M 336 197 L 296 197" />
                <path {...edgeProps("edge-mcs-bpm")} d="M 518 145 C 545 145, 540 82, 574 82" />
                <path {...edgeProps("edge-bpm-mcs", true)} d="M 574 102 C 550 102, 550 158, 518 158" />
                <path {...edgeProps("edge-mcs-t24")} d="M 518 180 L 574 180" />
                <path {...edgeProps("edge-t24-mcs")} d="M 574 198 L 518 198" />
                <path {...edgeProps("edge-mcs-card")} d="M 518 220 C 545 220, 540 282, 574 282" />
                <path {...edgeProps("edge-card-mcs")} d="M 574 300 C 550 300, 550 234, 518 234" />
                <path {...edgeProps("edge-mcs-self", true)} d="M 405 244 C 405 288, 450 288, 450 244" />

                {/* Nodes */}
                {[
                  { key: "app", x: 22, y: 142, w: 108, h: 84, title: "Mobile App", sub: "iOS / Android", pill: "HTTPS/JWT", pillColor: "var(--primary)" },
                  { key: "bff", x: 168, y: 138, w: 126, h: 92, title: "BFF", sub: "Backend for UI", sub2: "Auth · Aggregate", pill: "REST / JSON", pillColor: "var(--cyan)" }
                ].map((n) => {
                  const st = nodeStroke(n.key);
                  return (
                    <g key={n.key} className="node-box" transform={`translate(${n.x}, ${n.y})`} onClick={() => setSelectedNode(n.key)}>
                      <rect x="-4" y="-4" width={n.w + 8} height={n.h + 8} rx="14" fill="none" stroke={activeColor} strokeWidth="2.5" opacity={step.to === n.key ? 1 : 0} className={step.to === n.key ? "active-glow" : ""} />
                      <rect width={n.w} height={n.h} rx="10" fill="var(--surface)" stroke={st.stroke} strokeWidth={st.width} />
                      <text x={n.w / 2} y="28" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--fg)">{n.title}</text>
                      <text x={n.w / 2} y="46" textAnchor="middle" fontSize="12" fill="var(--fg-muted)">{n.sub}</text>
                      {n.sub2 && <text x={n.w / 2} y="63" textAnchor="middle" fontSize="12" fill="var(--fg-muted)">{n.sub2}</text>}
                      <rect x="14" y={n.h - 26} width={n.w - 28} height="18" rx="5" fill="var(--surface-2)" />
                      <text x={n.w / 2} y={n.h - 13} textAnchor="middle" fontSize="12" fontWeight="600" fill={n.pillColor}>{n.pill}</text>
                    </g>
                  );
                })}

                {/* MCS Center Hub */}
                <g className="node-box" transform="translate(338, 122)" onClick={() => setSelectedNode("mcs")}>
                  <rect x="-4" y="-4" width="186" height="130" rx="14" fill="none" stroke={activeColor} strokeWidth="2.5" opacity={step.to === "mcs" ? 1 : 0} className={step.to === "mcs" ? "active-glow" : ""} />
                  <rect width="178" height="122" rx="10" fill="var(--surface)" stroke={nodeStroke("mcs").stroke} strokeWidth={nodeStroke("mcs").width} />
                  <text x="89" y="26" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--fg)">MCS Tích hợp</text>
                  <text x="89" y="44" textAnchor="middle" fontSize="12" fill="var(--fg-muted)">Orchestrator &amp; Adapter</text>
                  <line x1="14" y1="56" x2="164" y2="56" stroke="var(--border)" />
                  <text x="89" y="74" textAnchor="middle" fontSize="12" fill="var(--fg-muted)">Idempotency · Saga</text>
                  <rect x="14" y="86" width="46" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" />
                  <text x="37" y="101" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--success)">DB</text>
                  <rect x="66" y="86" width="46" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" />
                  <text x="89" y="101" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warning)">Redis</text>
                  <rect x="118" y="86" width="46" height="22" rx="5" fill="var(--surface-2)" stroke="var(--border)" />
                  <text x="141" y="101" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">Kafka</text>
                </g>

                {/* Right Core Systems */}
                {[
                  { key: "bpm", y: 46, title: "BPM (Workflow Engine)", sub: "Phê duyệt · Rule · Human Task · SLA", foot: "REST / Webhook · Hồ sơ & Tra soát", footColor: "var(--accent)" },
                  { key: "t24", y: 146, title: "T24 (Core Banking)", sub: "CIF · TK CASA · Hạch toán · Limit", foot: "IRIS / OFS / SOAP · ACID Ledger", footColor: "var(--primary)" },
                  { key: "card", y: 246, title: "Hệ thống Thẻ (CMS)", sub: "Phát hành · Khóa/Mở · Dư nợ · PIN", foot: "CMS API / ISO 8583 · NAPAS/Visa", footColor: "var(--success)" }
                ].map((c) => {
                  const st = nodeStroke(c.key);
                  return (
                    <g key={c.key} className="node-box" transform={`translate(576, ${c.y})`} onClick={() => setSelectedNode(c.key)}>
                      <rect x="-4" y="-4" width="262" height="90" rx="14" fill="none" stroke={activeColor} strokeWidth="2.5" opacity={step.to === c.key ? 1 : 0} className={step.to === c.key ? "active-glow" : ""} />
                      <rect width="254" height="82" rx="10" fill="var(--surface)" stroke={st.stroke} strokeWidth={st.width} />
                      <text x="16" y="26" fontSize="13" fontWeight="800" fill="var(--fg)">{c.title}</text>
                      <text x="16" y="45" fontSize="12" fill="var(--fg-muted)">{c.sub}</text>
                      <text x="16" y="66" fontSize="12" fontWeight="600" fill={c.footColor}>{c.foot}</text>
                    </g>
                  );
                })}

                {/* Animated Packet */}
                <g ref={packetGroupRef} visibility="hidden">
                  <circle ref={packetHaloRef} r="11" fill="var(--primary)" opacity="0.24" />
                  <circle ref={packetDotRef} r="5.5" fill="var(--primary)" stroke="var(--surface)" strokeWidth="1.5" />
                </g>

                {/* Edge Label */}
                <g ref={labelGroupRef} visibility="hidden">
                  <rect ref={labelBgRef} rx="6" height="22" fill="var(--surface)" stroke="var(--primary)" strokeWidth="1.3" />
                  <text ref={labelTextRef} fontSize="12" fontWeight="700" fill="var(--fg)" textAnchor="middle" />
                </g>
              </svg>
            </div>
            <p className="text-xs text-[var(--fg-muted)] mt-2">
              Mẹo: Nhấp vào từng khối hệ thống (<strong>BFF</strong>, <strong>MCS</strong>, <strong>BPM</strong>, <strong>T24</strong>, <strong>Thẻ</strong>) để xem sổ tay vai trò bên phải.
            </p>
          </div>

          {/* Sequence Timeline */}
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)] mb-3">
              Chuỗi bước thực thi (Sequence Timeline)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {steps.map((s, idx) => {
                const isCurrent = idx === safeStepIdx;
                const isDone = idx < safeStepIdx;
                return (
                  <button
                    key={idx}
                    onClick={() => { setIsPlaying(false); setStepIdx(idx); setSelectedNode(s.to); }}
                    className={`text-left p-2.5 rounded-xl border transition cursor-pointer flex items-start gap-2.5 ${
                      isCurrent
                        ? s.type === "error"
                          ? "border-[var(--error)] bg-[var(--error-soft)]"
                          : "border-[var(--primary)] bg-[var(--primary-soft)]"
                        : "border-[var(--border)] bg-[var(--surface-2)] hover:border-[var(--primary)]"
                    }`}
                  >
                    <span className={`w-5 h-5 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      isCurrent
                        ? s.type === "error" ? "bg-[var(--error)] text-white" : "bg-[var(--primary)] text-white"
                        : isDone ? "bg-[var(--success)] text-white" : "bg-[var(--surface)] border border-[var(--border)]"
                    }`}>
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-snug">{s.title}</div>
                      <div className="text-[11px] text-[var(--fg-muted)] font-mono-code mt-0.5">
                        {SIM_SYSTEM_NODES[s.from].short} → {SIM_SYSTEM_NODES[s.to].short} · {s.state}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Step Inspector & System Cheat Sheet */}
        <div className="xl:col-span-5 space-y-4 min-w-0">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3.5 shadow-sm">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg text-xs font-mono-code font-bold bg-[var(--surface-2)] border border-[var(--border)]">
                  {step.from === step.to ? `${SIM_SYSTEM_NODES[step.from].short} (Internal)` : `${SIM_SYSTEM_NODES[step.from].short} → ${SIM_SYSTEM_NODES[step.to].short}`}
                </span>
                <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold text-white ${
                  step.type === "error" ? "bg-[var(--error)]" : step.type === "async" ? "bg-[var(--accent)]" : "bg-[var(--primary)]"
                }`}>
                  {step.badge}
                </span>
              </div>
              <h2 className="text-base font-extrabold mt-2 leading-snug">{step.title}</h2>
            </div>

            <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-3.5">
              <div className="text-xs font-extrabold uppercase text-[var(--primary)] mb-1">1. Nghiệp vụ đang chạy</div>
              <p className="text-xs sm:text-sm text-[var(--fg-secondary)] whitespace-pre-line leading-relaxed">{step.business}</p>
            </div>

            <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-3.5 space-y-2">
              <div className="text-xs font-extrabold uppercase text-[var(--primary)]">2. Kỹ thuật bên dưới (API / DB)</div>
              <div className="text-xs"><strong className="text-[var(--fg-muted)]">Endpoint:</strong> <code className="font-mono-code break-all">{step.endpoint}</code></div>
              <div className="text-xs"><strong className="text-[var(--fg-muted)]">Dữ liệu/DB:</strong> {step.db}</div>
              <pre className="rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] p-3 text-xs font-mono-code overflow-x-auto whitespace-pre-wrap">{step.payload}</pre>
            </div>

            <div className="rounded-xl border border-[var(--primary)] bg-[var(--primary-soft)] p-3.5 space-y-1.5">
              <div className="text-xs font-extrabold uppercase text-[var(--primary)] flex items-center gap-1.5">
                <Star className="w-3.5 h-3.5" /> 3. Góc nhìn Tech PO (Cần chốt trong PRD/AC)
              </div>
              <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm leading-relaxed">
                {step.poChecks.map((t, i) => <li key={i}>{t}</li>)}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold">Sổ tay Thành phần Hệ thống</h3>
              <div className="flex flex-wrap gap-1">
                {Object.entries(SIM_SYSTEM_NODES).map(([key, info]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedNode(key)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer transition ${
                      key === selectedNode
                        ? "bg-[var(--primary)] text-white border-[var(--primary)]"
                        : "bg-[var(--surface-2)] text-[var(--fg-secondary)] border-[var(--border)]"
                    }`}
                  >
                    {info.short}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-[var(--surface-2)] border border-[var(--border)] p-3.5 space-y-2 text-xs sm:text-sm">
              <div className="font-extrabold text-sm">{nodeInfo.name}</div>
              <div><strong className="text-[var(--fg-muted)]">Vai trò:</strong> {nodeInfo.role}</div>
              <div><strong className="text-[var(--fg-muted)]">Dữ liệu sở hữu:</strong> {nodeInfo.owns}</div>
              <div><strong className="text-[var(--fg-muted)]">Giao thức:</strong> <span className="font-mono-code text-xs">{nodeInfo.protocols}</span></div>
              <div className="rounded-r-lg border-l-3 border-[var(--primary)] bg-[var(--primary-soft)] px-3 py-2 text-xs">
                <strong>Lưu ý cho Tech PO:</strong> {nodeInfo.poTip}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
