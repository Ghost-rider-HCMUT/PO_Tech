import React, { useState, useRef } from "react";
import { Send, Eraser } from "lucide-react";
import { POSTMAN_ENDPOINTS } from "../data/labsData";

const METHOD_STYLE = {
  GET: "bg-[var(--success-soft)] text-[var(--success)]",
  POST: "bg-[var(--warning-soft)] text-[var(--warning)]",
  PATCH: "bg-[var(--accent-soft)] text-[var(--accent)]"
};

export default function PostmanLabView({ onToast }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const ep = POSTMAN_ENDPOINTS[activeIdx];

  const [hdrAuth, setHdrAuth] = useState(ep.defaultHeaders["Authorization"] || "");
  const [hdrIdem, setHdrIdem] = useState(ep.defaultHeaders["Idempotency-Key"] || "");
  const [hdrFault, setHdrFault] = useState(ep.defaultHeaders["X-Simulate-Fault"] || "NONE");
  const [bodyText, setBodyText] = useState(ep.defaultBody);
  const [response, setResponse] = useState(null);

  const memoryRef = useRef({ usedKeys: {} });

  const selectEndpoint = (idx) => {
    const next = POSTMAN_ENDPOINTS[idx];
    setActiveIdx(idx);
    setHdrAuth(next.defaultHeaders["Authorization"] || "");
    setHdrIdem(next.defaultHeaders["Idempotency-Key"] || "");
    setHdrFault(next.defaultHeaders["X-Simulate-Fault"] || "NONE");
    setBodyText(next.defaultBody);
    setResponse(null);
  };

  const runRequest = (overrides = null) => {
    const req = {
      headers: {
        Authorization: overrides?.auth ?? hdrAuth,
        "Idempotency-Key": overrides?.idem ?? hdrIdem,
        "X-Simulate-Fault": overrides?.fault ?? hdrFault
      },
      body: overrides?.body ?? bodyText
    };
    const res = ep.simulate(req, memoryRef.current);
    const traceId = "trc-" + Math.random().toString(16).slice(2, 10);
    setResponse({ ...res, traceId });
  };

  const applyPreset = (pr) => {
    const nextAuth = pr.headers["Authorization"] !== undefined ? pr.headers["Authorization"] : hdrAuth;
    const nextIdem = pr.headers["Idempotency-Key"] !== undefined ? pr.headers["Idempotency-Key"] : hdrIdem;
    const nextFault = pr.headers["X-Simulate-Fault"] !== undefined ? pr.headers["X-Simulate-Fault"] : hdrFault;
    setHdrAuth(nextAuth);
    setHdrIdem(nextIdem);
    setHdrFault(nextFault);
    setBodyText(pr.body);
    runRequest({ auth: nextAuth, idem: nextIdem, fault: nextFault, body: pr.body });
  };

  return (
    <div className="space-y-5">
      {/* Step 1: Clean Horizontal API Collection Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {POSTMAN_ENDPOINTS.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => selectEndpoint(idx)}
              className={`px-3.5 py-2 rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer inline-flex items-center gap-2 ${
                idx === activeIdx
                  ? "border-[var(--primary)] bg-[var(--primary-soft)] text-[var(--fg)] shadow-sm"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--fg-secondary)] hover:border-[var(--primary)]"
              }`}
            >
              <span className={`px-1.5 py-0.5 rounded text-[11px] font-mono-code font-extrabold ${METHOD_STYLE[item.method]}`}>
                {item.method}
              </span>
              <span>{item.name}</span>
            </button>
          ))}
        </div>

        <button
          onClick={() => {
            memoryRef.current.usedKeys = {};
            onToast("Đã xóa toàn bộ bộ nhớ Idempotency-Key trong Sandbox!");
          }}
          className="px-3 py-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--primary)] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
        >
          <Eraser className="w-3.5 h-3.5" /> Xóa bộ nhớ Idempotency
        </button>
      </div>

      {/* Step 2 & 3: Clean Side-by-Side Request & Response Studio */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Request Panel */}
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h2 className="text-lg font-extrabold">{ep.name}</h2>
              <p className="text-sm text-[var(--fg-secondary)] mt-1 leading-relaxed">{ep.desc}</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-[var(--cyan-soft)] text-[var(--cyan)] shrink-0">
              {ep.layer}
            </span>
          </div>

          {/* URL Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 rounded-xl bg-[var(--surface-2)] border border-[var(--border)]">
            <div className="flex items-center gap-2 flex-1 min-w-0">
              <span className={`px-2 py-1 rounded-lg text-xs font-mono-code font-extrabold shrink-0 ${METHOD_STYLE[ep.method]}`}>
                {ep.method}
              </span>
              <input
                type="text"
                readOnly
                value={ep.path}
                className="w-full bg-transparent font-mono-code text-xs outline-none min-w-0"
              />
            </div>
            <button
              onClick={() => runRequest()}
              className="px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:opacity-95 transition cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" /> Gửi Request
            </button>
          </div>

          {/* Quick Presets */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-[var(--fg-muted)] uppercase tracking-wider">Bấm thử kịch bản nhanh:</div>
            <div className="flex flex-wrap gap-2">
              {ep.presets.map((pr, idx) => (
                <button
                  key={idx}
                  onClick={() => applyPreset(pr)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--primary)] cursor-pointer transition"
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>

          {/* Headers */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border)]">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)]">Headers</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-mono-code text-[var(--fg-muted)] mb-1">Authorization</label>
                <input
                  value={hdrAuth}
                  onChange={(e) => setHdrAuth(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] focus:border-[var(--primary)] font-mono-code text-xs outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-mono-code text-[var(--fg-muted)] mb-1">Idempotency-Key</label>
                <input
                  value={hdrIdem}
                  onChange={(e) => setHdrIdem(e.target.value)}
                  placeholder="VD: pay-demo-001"
                  className="w-full px-3 py-2 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] focus:border-[var(--primary)] font-mono-code text-xs outline-none"
                />
              </div>
            </div>
            <div>
              <label className="block text-[11px] font-mono-code text-[var(--fg-muted)] mb-1">X-Simulate-Fault (Giả lập sự cố hệ thống)</label>
              <select
                value={hdrFault}
                onChange={(e) => setHdrFault(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] focus:border-[var(--primary)] font-mono-code text-xs outline-none"
              >
                <option value="NONE">NONE (Bình thường)</option>
                <option value="IDOR">IDOR (Xem trộm TK người khác)</option>
                <option value="T24_COB">T24_COB (Core đang khóa sổ)</option>
                <option value="CMS_TIMEOUT">CMS_TIMEOUT (504 CMS treo)</option>
                <option value="CMS_REJECT">CMS_REJECT (CMS từ chối → Auto-Reverse)</option>
                <option value="FRAUD_LOCK">FRAUD_LOCK (Thẻ khóa gian lận)</option>
                <option value="DUPLICATE_APP">DUPLICATE_APP (Trùng hồ sơ BPM)</option>
              </select>
            </div>
          </div>

          {/* JSON Body */}
          <div className="space-y-1.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--fg-muted)]">Request Body (JSON)</div>
            <textarea
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              disabled={ep.method === "GET"}
              spellCheck={false}
              placeholder={ep.method === "GET" ? "// Method GET không dùng Request Body" : ""}
              className="w-full min-h-[140px] rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] border border-[var(--border)] p-3.5 font-mono-code text-xs leading-relaxed outline-none resize-y disabled:opacity-55"
            />
          </div>
        </div>

        {/* Live Response & PO Explanation Panel */}
        <div className="lg:col-span-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6 shadow-sm space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-extrabold text-base">Response từ Server</span>
              {response ? (
                <>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono-code font-bold ${
                    response.status < 300
                      ? "bg-[var(--success-soft)] text-[var(--success)]"
                      : response.status < 500
                        ? "bg-[var(--warning-soft)] text-[var(--warning)]"
                        : "bg-[var(--error-soft)] text-[var(--error)]"
                  }`}>
                    {response.status} {response.statusText}
                  </span>
                  <span className="text-xs font-mono-code text-[var(--fg-muted)]">⏱ {response.latency} ms</span>
                </>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-mono-code bg-[var(--surface-2)] text-[var(--fg-muted)]">
                  Chưa gửi
                </span>
              )}
            </div>
            {response && (
              <span className="text-xs font-mono-code text-[var(--fg-muted)]">X-Trace-Id: {response.traceId}</span>
            )}
          </div>

          <pre className="rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] p-4 text-xs font-mono-code overflow-x-auto whitespace-pre-wrap leading-relaxed min-h-[190px]">
            {response
              ? JSON.stringify(response.data, null, 2)
              : '// Bấm "Gửi Request" hoặc chọn một kịch bản nhanh ở cột bên trái để xem phản hồi JSON thực tế...'}
          </pre>

          <div className="rounded-xl border border-[var(--primary)]/35 bg-[var(--primary-soft)] p-4 text-sm leading-relaxed">
            <div className="font-extrabold text-xs uppercase tracking-wider text-[var(--primary)] mb-1">
              {response ? "Giải thích cho Technical PO" : "Gợi ý thử nghiệm ngay"}
            </div>
            <p className="m-0 text-[var(--fg)]">
              {response
                ? response.poNote
                : "Chọn API số 3 (Thanh toán dư nợ thẻ) và bấm 'Gửi Request' 2 lần liên tiếp với cùng Idempotency-Key để trải nghiệm cơ chế chống trừ tiền đúp!"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
