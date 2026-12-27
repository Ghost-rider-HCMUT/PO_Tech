import React, { useState, useRef } from "react";
import { Send, Eraser } from "lucide-react";
import { POSTMAN_ENDPOINTS } from "../data/labsData";
import RichText from "./RichText";

const METHOD_STYLE = {
  GET: "text-[var(--success)] bg-[var(--success-soft)]",
  POST: "text-[var(--warning)] bg-[var(--warning-soft)]",
  PATCH: "text-[var(--accent)] bg-[var(--accent-soft)]"
};

export default function PostmanLabView({ onToast }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [reqTab, setReqTab] = useState("presets"); // presets | body | headers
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
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Slim Left Collection Sidebar (Authentic Postman/Hoppscotch style) */}
      <aside className="lg:col-span-3 space-y-3">
        <div className="flex items-center justify-between px-2">
          <span className="text-xs font-semibold text-[var(--fg-muted)]">Danh sách API thử nghiệm</span>
          <button
            onClick={() => {
              memoryRef.current.usedKeys = {};
              onToast("Đã xóa bộ nhớ chống trùng Idempotency.");
            }}
            className="text-xs text-[var(--fg-muted)] hover:text-[var(--fg)] inline-flex items-center gap-1 cursor-pointer"
            title="Xóa bộ nhớ chống trùng để test lại từ đầu"
          >
            <Eraser className="w-3.5 h-3.5" /> Reset
          </button>
        </div>

        <div className="space-y-1">
          {POSTMAN_ENDPOINTS.map((item, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={item.id}
                onClick={() => selectEndpoint(idx)}
                className={`w-full text-left px-3 py-2.5 rounded-xl transition cursor-pointer flex items-start gap-2.5 ${
                  active
                    ? "bg-[var(--surface)] ring-1 ring-[var(--border-strong)] text-[var(--fg)]"
                    : "text-[var(--fg-secondary)] hover:bg-[var(--surface)]/60"
                }`}
              >
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono-code font-semibold mt-0.5 shrink-0 ${METHOD_STYLE[item.method]}`}>
                  {item.method}
                </span>
                <div className="min-w-0">
                  <div className={`text-[13.5px] leading-snug ${active ? "font-semibold" : "font-normal"}`}>
                    {item.name}
                  </div>
                  <div className="text-[11px] text-[var(--fg-muted)] mt-0.5 truncate">{item.layer}</div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Main Split Request + Response Studio */}
      <div className="lg:col-span-9 space-y-5 min-w-0">
        {/* Top Description & URL Bar */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h1 className="text-lg font-semibold text-[var(--fg)]">{ep.name}</h1>
              <p className="text-sm text-[var(--fg-secondary)] mt-0.5 m-0"><RichText text={ep.desc} /></p>
            </div>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-[var(--surface-2)] text-[var(--fg-secondary)] shrink-0">
              {ep.layer}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-1.5 rounded-xl bg-[var(--bg)] border border-[var(--border)]">
            <div className="flex items-center gap-2 flex-1 min-w-0 px-2">
              <span className={`px-2 py-0.5 rounded text-xs font-mono-code font-semibold shrink-0 ${METHOD_STYLE[ep.method]}`}>
                {ep.method}
              </span>
              <input
                type="text"
                readOnly
                value={ep.path}
                className="w-full bg-transparent font-mono-code text-xs text-[var(--fg-secondary)] outline-none min-w-0"
              />
            </div>
            <button
              onClick={() => runRequest()}
              className="px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-90 transition cursor-pointer shrink-0"
            >
              <Send className="w-3.5 h-3.5" /> Gửi thử
            </button>
          </div>

          {/* Clean Tabbed Request Editor (No 10 inputs competing at once!) */}
          <div>
            <div className="flex items-center gap-1 border-b border-[var(--border)] mb-4">
              {[
                { id: "presets", label: `Kịch bản mẫu (${ep.presets.length})` },
                { id: "body", label: "Dữ liệu gửi (JSON)" },
                { id: "headers", label: "Headers & Giả lập lỗi" }
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setReqTab(t.id)}
                  className={`px-3 py-2 text-xs font-semibold border-b-2 -mb-px transition cursor-pointer ${
                    reqTab === t.id
                      ? "border-[var(--primary)] text-[var(--fg)]"
                      : "border-transparent text-[var(--fg-muted)] hover:text-[var(--fg)]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {reqTab === "presets" && (
              <div className="flex flex-wrap gap-2">
                {ep.presets.map((pr, idx) => (
                  <button
                    key={idx}
                    onClick={() => applyPreset(pr)}
                    className="px-3.5 py-2 rounded-xl text-xs font-medium bg-[var(--surface-2)] border border-[var(--border)] hover:border-[var(--primary)] text-[var(--fg)] cursor-pointer transition"
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
            )}

            {reqTab === "body" && (
              <textarea
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                disabled={ep.method === "GET"}
                spellCheck={false}
                placeholder={ep.method === "GET" ? "// API đọc dữ liệu (GET) không cần nhập Body" : ""}
                className="w-full min-h-[140px] rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] border border-[var(--border)] p-3.5 font-mono-code text-xs leading-relaxed outline-none resize-y disabled:opacity-50"
              />
            )}

            {reqTab === "headers" && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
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
                <div>
                  <label className="block text-[11px] font-mono-code text-[var(--fg-muted)] mb-1">Giả lập sự cố</label>
                  <select
                    value={hdrFault}
                    onChange={(e) => setHdrFault(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[var(--surface-2)] border border-[var(--border)] focus:border-[var(--primary)] font-mono-code text-xs outline-none"
                  >
                    <option value="NONE">Bình thường</option>
                    <option value="IDOR">Xem trộm TK khác (403)</option>
                    <option value="T24_COB">T24 khóa sổ COB (503)</option>
                    <option value="CMS_TIMEOUT">Thẻ bị Timeout (202/504)</option>
                    <option value="CMS_REJECT">Thẻ từ chối → Hoàn tiền</option>
                    <option value="FRAUD_LOCK">Thẻ khóa gian lận (403)</option>
                    <option value="DUPLICATE_APP">Trùng hồ sơ BPM (409)</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Clean Response Card */}
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-semibold text-sm">Kết quả trả về</span>
              {response ? (
                <>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-mono-code font-semibold ${
                    response.status < 300
                      ? "bg-[var(--success-soft)] text-[var(--success)]"
                      : response.status < 500
                        ? "bg-[var(--warning-soft)] text-[var(--warning)]"
                        : "bg-[var(--error-soft)] text-[var(--error)]"
                  }`}>
                    {response.status} {response.statusText}
                  </span>
                  <span className="text-xs font-mono-code text-[var(--fg-muted)]">{response.latency} ms</span>
                </>
              ) : (
                <span className="text-xs text-[var(--fg-muted)]">Chưa gửi request</span>
              )}
            </div>
            {response && (
              <span className="text-xs font-mono-code text-[var(--fg-muted)]">Trace ID: {response.traceId}</span>
            )}
          </div>

          <pre className="rounded-xl bg-[var(--code-bg)] text-[var(--code-fg)] p-4 text-xs font-mono-code overflow-x-auto whitespace-pre-wrap leading-relaxed min-h-[150px]">
            {response
              ? JSON.stringify(response.data, null, 2)
              : '// Bấm chọn 1 kịch bản mẫu ở trên hoặc bấm "Gửi thử" để xem kết quả trả về...'}
          </pre>

          <div className="pl-4 border-l-2 border-[var(--primary)] py-0.5 text-sm leading-relaxed text-[var(--fg-secondary)]">
            <div className="font-semibold text-xs text-[var(--fg)] mb-0.5">
              {response ? "Ý nghĩa kết quả này" : "Gợi ý thử nhanh"}
            </div>
            <RichText
              text={
                response
                  ? response.poNote
                  : "Chọn API số 3 (Thanh toán dư nợ thẻ) rồi bấm 'Gửi thử' 2 lần liên tiếp để xem cách hệ thống chặn trừ tiền 2 lần."
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
