import { useState } from "react";
import { Play, Square, RotateCcw, Copy, ChevronDown, Plus, Trash2, AlertTriangle, Clock, Check, Code2 } from "lucide-react";

const PRODUCTS = ["Authentication", "Transfers", "QR Payment", "Request-to-Pay", "Bill Payment", "VPA", "Webhooks"];
const ENDPOINTS = {
  Transfers: [
    { method: "POST", path: "/v2/transfers", desc: "Initiate transfer" },
    { method: "GET", path: "/v2/transfers/{id}", desc: "Get transfer status" },
    { method: "GET", path: "/v2/transfers", desc: "List transfers" },
    { method: "POST", path: "/v2/transfers/batch", desc: "Batch transfer" },
  ],
  Authentication: [
    { method: "POST", path: "/v2/auth/token", desc: "Get access token" },
    { method: "POST", path: "/v2/auth/token/refresh", desc: "Refresh token" },
    { method: "POST", path: "/v2/auth/token/revoke", desc: "Revoke token" },
  ],
};

const DEFAULT_BODY = `{
  "amount": 150000,
  "currency": "LAK",
  "sender_account": "0123456789",
  "receiver_account": "9876543210",
  "receiver_bank_code": "BCEL",
  "reference": "INV-2025-0042",
  "idempotency_key": "550e8400-e29b-41d4-a716-446655440000"
}`;

const MOCK_RESPONSE = `{
  "transfer_id": "txn_01HZP4QNGR5FX3K7",
  "status": "PENDING",
  "amount": 150000,
  "currency": "LAK",
  "sender_account": "••••6789",
  "receiver_account": "••••3210",
  "receiver_bank_code": "BCEL",
  "reference": "INV-2025-0042",
  "correlation_id": "cid_8472abc",
  "created_at": "2025-01-15T09:32:11Z",
  "estimated_completion": "2025-01-15T09:32:41Z"
}`;

const METHOD_COLORS: Record<string, { bg: string; text: string }> = {
  GET: { bg: "rgba(125,167,255,0.12)", text: "#7DA7FF" },
  POST: { bg: "rgba(57,200,98,0.12)", text: "#39C862" },
  PUT: { bg: "rgba(240,138,21,0.13)", text: "#F08A15" },
  DELETE: { bg: "rgba(244,94,83,0.12)", text: "#F45E53" },
};

const MethodBadge = ({ method }: { method: string }) => {
  const c = METHOD_COLORS[method] ?? { bg: "rgba(255,255,255,0.08)", text: "#A5A6AA" };
  return <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono" style={{ background: c.bg, color: c.text }}>{method}</span>;
};

const HISTORY = [
  { method: "POST", path: "/v2/transfers", status: 201, latency: 38, time: "2 min ago" },
  { method: "GET", path: "/v2/transfers/txn_01HZ", status: 200, latency: 22, time: "5 min ago" },
  { method: "POST", path: "/v2/auth/token", status: 200, latency: 15, time: "12 min ago" },
  { method: "POST", path: "/v2/qr/generate", status: 422, latency: 11, time: "18 min ago" },
];

export function ApiExplorerPage() {
  const [product, setProduct] = useState("Transfers");
  const [endpointIdx, setEndpointIdx] = useState(0);
  const [body, setBody] = useState(DEFAULT_BODY);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<{ status: number; body: string; latency: number; correlationId: string } | null>(null);
  const [headers, setHeaders] = useState([
    { key: "Authorization", value: "Bearer <ACCESS_TOKEN>", enabled: true },
    { key: "Content-Type", value: "application/json", enabled: true },
    { key: "Idempotency-Key", value: "550e8400-e29b-41d4-a716-446655440000", enabled: true },
  ]);
  const [tab, setTab] = useState<"body" | "headers" | "params">("body");
  const [respTab, setRespTab] = useState<"body" | "headers">("body");
  const [codeTab, setCodeTab] = useState<"curl" | "js">("curl");
  const [historyOpen, setHistoryOpen] = useState(false);

  const endpoints = (ENDPOINTS as any)[product] ?? [];
  const ep = endpoints[endpointIdx] ?? endpoints[0];

  const execute = () => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setResponse({ status: 201, body: MOCK_RESPONSE, latency: 38 + Math.floor(Math.random() * 20), correlationId: `cid_${Math.random().toString(36).slice(2, 10)}` });
    }, 1200);
  };

  const curlCode = `curl -X ${ep?.method ?? "POST"} https://api.sandbox.laofps.la${ep?.path ?? "/v2/transfers"} \\
  -H "Authorization: Bearer <ACCESS_TOKEN>" \\
  -H "Content-Type: application/json" \\
  -d '${body}'`;

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>API Explorer</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Build, test, and execute API requests interactively</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-medium" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
          onClick={() => setHistoryOpen(!historyOpen)}>
          <Clock size={13} /> History
        </button>
      </div>

      {/* Production warning if needed */}
      <div className="flex items-center gap-3 mb-4 p-3 rounded-lg" style={{ background: "var(--info-soft)", border: "1px solid rgba(125,167,255,0.18)" }}>
        <AlertTriangle size={14} style={{ color: "var(--info)" }} />
        <span className="text-xs" style={{ color: "var(--text-secondary)" }}>You are in <strong style={{ color: "var(--info)" }}>Sandbox</strong> mode. Real money will not move. Switch to Production only when ready.</span>
      </div>

      <div className="flex flex-col xl:flex-row gap-4">
        {/* Request panel */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* URL bar */}
          <div className="flex items-center gap-2 p-3 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            {/* Product */}
            <div className="relative">
              <select
                className="appearance-none px-3 h-9 pr-8 rounded-lg text-xs font-medium outline-none cursor-pointer"
                style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
                value={product}
                onChange={(e) => { setProduct(e.target.value); setEndpointIdx(0); setResponse(null); }}
              >
                {PRODUCTS.map((p) => <option key={p}>{p}</option>)}
              </select>
              <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: "var(--text-tertiary)" }} />
            </div>

            {/* Method badge */}
            {ep && <MethodBadge method={ep.method} />}

            {/* Endpoint */}
            <div className="flex-1 min-w-0 relative">
              <select
                className="appearance-none w-full h-9 px-3 rounded-lg text-xs font-mono outline-none cursor-pointer"
                style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-primary)" }}
                value={endpointIdx}
                onChange={(e) => { setEndpointIdx(Number(e.target.value)); setResponse(null); }}
              >
                {endpoints.map((e: any, i: number) => <option key={i} value={i}>{e.path}</option>)}
              </select>
            </div>

            {/* Execute */}
            <button
              className="flex items-center gap-2 px-4 h-9 rounded-lg text-xs font-semibold transition-all shrink-0"
              style={{ background: loading ? "var(--accent-soft)" : "var(--accent-color)", color: loading ? "var(--accent-color)" : "#0B0C0E" }}
              onClick={execute}
            >
              {loading ? <><Square size={12} /> Cancel</> : <><Play size={12} /> Send</>}
            </button>
          </div>

          {/* Tabs: body/headers/params */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex border-b" style={{ borderColor: "var(--divider)" }}>
              {(["body", "headers", "params"] as const).map((t) => (
                <button key={t} className="px-5 h-11 text-xs font-medium capitalize transition-all" style={{
                  color: tab === t ? "var(--accent-color)" : "var(--text-tertiary)",
                  borderBottom: tab === t ? "2px solid var(--accent-color)" : "2px solid transparent",
                }} onClick={() => setTab(t)}>{t}</button>
              ))}
            </div>

            {tab === "body" && (
              <div className="p-4">
                <textarea
                  className="w-full text-xs font-mono outline-none resize-none"
                  rows={14}
                  style={{ background: "transparent", color: "#E7E7E9", lineHeight: 1.65, caretColor: "var(--accent-color)" }}
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                />
              </div>
            )}

            {tab === "headers" && (
              <div className="p-4">
                <div className="space-y-2 mb-3">
                  {headers.map((h, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <input className="flex-1 h-8 px-2.5 rounded text-xs font-mono outline-none" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-primary)" }} value={h.key}
                        onChange={(e) => { const n = [...headers]; n[i].key = e.target.value; setHeaders(n); }} />
                      <input className="flex-[2] h-8 px-2.5 rounded text-xs font-mono outline-none" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }} value={h.value}
                        onChange={(e) => { const n = [...headers]; n[i].value = e.target.value; setHeaders(n); }} />
                      <button onClick={() => setHeaders(headers.filter((_, j) => j !== i))}><Trash2 size={13} style={{ color: "var(--text-tertiary)" }} /></button>
                    </div>
                  ))}
                </div>
                <button className="flex items-center gap-1.5 text-xs font-medium" style={{ color: "var(--accent-color)" }}
                  onClick={() => setHeaders([...headers, { key: "", value: "", enabled: true }])}>
                  <Plus size={13} /> Add header
                </button>
              </div>
            )}

            {tab === "params" && (
              <div className="p-4">
                <p className="text-xs" style={{ color: "var(--text-tertiary)" }}>No query parameters for this endpoint.</p>
              </div>
            )}
          </div>

          {/* Code generation */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center justify-between border-b px-4" style={{ borderColor: "var(--divider)", height: "44px" }}>
              <div className="flex">
                {(["curl", "js"] as const).map((t) => (
                  <button key={t} className="px-3 h-11 text-xs font-medium transition-all" style={{
                    color: codeTab === t ? "var(--accent-color)" : "var(--text-tertiary)",
                    borderBottom: codeTab === t ? "2px solid var(--accent-color)" : "2px solid transparent",
                  }} onClick={() => setCodeTab(t)}>{t === "curl" ? "cURL" : "JavaScript"}</button>
                ))}
              </div>
              <button className="flex items-center gap-1 text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}
                onClick={() => navigator.clipboard.writeText(curlCode).catch(() => {})}>
                <Copy size={11} /> Copy
              </button>
            </div>
            <pre className="p-4 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
              <code>{codeTab === "curl" ? curlCode : `// JavaScript SDK\nimport { LaofpsClient } from "@laofps/sdk";\n\nconst result = await client.transfers.create({ amount: 150000 });`}</code>
            </pre>
          </div>
        </div>

        {/* Response panel */}
        <div className="xl:w-96 shrink-0 space-y-4">
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", minHeight: 420 }}>
            <div className="flex items-center justify-between border-b px-4" style={{ borderColor: "var(--divider)", height: "48px" }}>
              <div className="flex">
                {(["body", "headers"] as const).map((t) => (
                  <button key={t} className="px-3 h-12 text-xs font-medium capitalize transition-all" style={{
                    color: respTab === t ? "var(--accent-color)" : "var(--text-tertiary)",
                    borderBottom: respTab === t ? "2px solid var(--accent-color)" : "2px solid transparent",
                  }} onClick={() => setRespTab(t)}>{t}</button>
                ))}
              </div>
              {response && (
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold" style={{ background: response.status < 300 ? "rgba(57,200,98,0.12)" : "var(--danger-soft)", color: response.status < 300 ? "var(--success)" : "var(--danger)" }}>
                    {response.status}
                  </span>
                  <span className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>{response.latency}ms</span>
                </div>
              )}
            </div>

            {loading && (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "var(--accent-color)", borderTopColor: "transparent" }} />
                <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>Sending request...</span>
              </div>
            )}

            {!loading && !response && (
              <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Code2 size={32} style={{ color: "var(--text-tertiary)" }} strokeWidth={1.2} />
                <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>Press Send to execute the request</span>
              </div>
            )}

            {!loading && response && respTab === "body" && (
              <div className="p-4">
                <pre className="text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
                  <code>{response.body}</code>
                </pre>
              </div>
            )}

            {!loading && response && respTab === "headers" && (
              <div className="p-4 space-y-2">
                {[
                  ["Content-Type", "application/json"],
                  ["X-Correlation-ID", response.correlationId],
                  ["X-Request-ID", `req_${Math.random().toString(36).slice(2, 10)}`],
                  ["X-Rate-Limit-Remaining", "499"],
                  ["X-Rate-Limit-Reset", "60"],
                ].map(([k, v]) => (
                  <div key={k} className="flex gap-3 text-xs">
                    <span className="w-44 shrink-0 font-mono" style={{ color: "var(--accent-color)" }}>{k}</span>
                    <span className="font-mono" style={{ color: "var(--text-secondary)" }}>{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Correlation ID */}
          {response && (
            <div className="p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>Correlation ID</span>
                <button className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-tertiary)" }}
                  onClick={() => navigator.clipboard.writeText(response.correlationId).catch(() => {})}>
                  <Copy size={10} /> Copy
                </button>
              </div>
              <code className="text-[11px] font-mono" style={{ color: "var(--accent-color)" }}>{response.correlationId}</code>
              <p className="text-[10px] mt-1.5" style={{ color: "var(--text-tertiary)" }}>Use this ID to search in Logs & Traces</p>
            </div>
          )}

          {/* History sidebar */}
          {historyOpen && (
            <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              <div className="px-4 border-b" style={{ borderColor: "var(--divider)", height: "44px", display: "flex", alignItems: "center" }}>
                <span className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>Request History</span>
              </div>
              <div>
                {HISTORY.map((h, i) => (
                  <div key={i} className="flex items-center gap-3 px-4 h-12 border-b last:border-0 cursor-pointer transition-all" style={{ borderColor: "var(--divider)" }}>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold font-mono" style={{ background: METHOD_COLORS[h.method]?.bg, color: METHOD_COLORS[h.method]?.text }}>{h.method}</span>
                    <span className="flex-1 text-xs font-mono truncate" style={{ color: "var(--text-secondary)" }}>{h.path}</span>
                    <span className="px-1.5 py-0.5 rounded text-[9px] font-bold" style={{ background: h.status < 300 ? "rgba(57,200,98,0.12)" : "var(--danger-soft)", color: h.status < 300 ? "var(--success)" : "var(--danger)" }}>{h.status}</span>
                    <span className="text-[10px] shrink-0" style={{ color: "var(--text-tertiary)" }}>{h.latency}ms</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
