import { useState } from "react";
import { FlaskConical, Play, RotateCcw, CheckCircle, XCircle, Clock, ChevronRight, AlertTriangle, Zap, RefreshCw, Shield } from "lucide-react";

const SCENARIOS = [
  { id: "success-transfer", category: "Transfers", label: "Successful Transfer", desc: "End-to-end transfer with immediate settlement", status: "ready" },
  { id: "failed-transfer", category: "Transfers", label: "Failed Transfer (Insufficient Funds)", desc: "Transfer rejected due to low balance", status: "ready" },
  { id: "timeout", category: "Transfers", label: "Connector Timeout", desc: "Simulates downstream connector timeout at 30s", status: "ready" },
  { id: "duplicate", category: "Transfers", label: "Duplicate Request", desc: "Same idempotency key, same payload — returns cached response", status: "ready" },
  { id: "idempotency-conflict", category: "Transfers", label: "Idempotency Conflict", desc: "Same key with different payload — returns 409", status: "ready" },
  { id: "risk-block", category: "Risk", label: "Risk Block", desc: "AML check fails and transaction is blocked", status: "ready" },
  { id: "invalid-request", category: "Validation", label: "Invalid Request", desc: "Missing required fields — returns 422", status: "ready" },
  { id: "rate-limit", category: "Rate Limit", label: "Rate Limit Exceeded", desc: "Burst 500+ requests — triggers 429", status: "ready" },
  { id: "webhook-success", category: "Webhooks", label: "Webhook Delivery Success", desc: "Event dispatched and confirmed by endpoint", status: "ready" },
  { id: "webhook-failure", category: "Webhooks", label: "Webhook Delivery Failure", desc: "Endpoint returns 5xx — initiates retry schedule", status: "ready" },
  { id: "webhook-retry", category: "Webhooks", label: "Webhook Retry Exhausted", desc: "All retry attempts fail — moves to DLQ", status: "ready" },
  { id: "settlement-pending", category: "Settlement", label: "Settlement Pending", desc: "Transfer in settlement window, not yet finalized", status: "ready" },
  { id: "refund", category: "Refunds", label: "Refund Flow", desc: "Successful transfer followed by refund request", status: "ready" },
  { id: "dispute", category: "Dispute", label: "Dispute Flow", desc: "Initiate and resolve a payment dispute", status: "ready" },
  { id: "qr-success", category: "QR", label: "QR Payment Success", desc: "Generate QR, scan and pay — full happy path", status: "ready" },
  { id: "auth-invalid", category: "Auth", label: "Invalid Authentication", desc: "Expired or malformed bearer token returns 401", status: "ready" },
];

const CATEGORIES = ["All", ...Array.from(new Set(SCENARIOS.map((s) => s.category)))];

type RunResult = {
  scenarioId: string;
  status: "pass" | "fail";
  requestPayload: string;
  responsePayload: string;
  correlationId: string;
  executionMs: number;
  httpStatus: number;
};

const MOCK_RESULTS: Record<string, RunResult> = {
  "success-transfer": {
    scenarioId: "success-transfer", status: "pass",
    requestPayload: `{\n  "amount": 150000,\n  "currency": "LAK",\n  "sender_account": "TEST_ALPHA",\n  "receiver_account": "TEST_BETA",\n  "receiver_bank_code": "BCEL"\n}`,
    responsePayload: `{\n  "transfer_id": "txn_SANDBOX_01HZP4",\n  "status": "COMPLETED",\n  "amount": 150000,\n  "settled_at": "2025-01-15T09:32:42Z"\n}`,
    correlationId: "cid_sandbox_8472", executionMs: 342, httpStatus: 201,
  },
  "failed-transfer": {
    scenarioId: "failed-transfer", status: "fail",
    requestPayload: `{\n  "amount": 99999999,\n  "currency": "LAK",\n  "sender_account": "TEST_LOW_BALANCE",\n  "receiver_account": "TEST_BETA"\n}`,
    responsePayload: `{\n  "error": "INSUFFICIENT_FUNDS",\n  "message": "Account balance is insufficient for this transfer",\n  "correlation_id": "cid_sandbox_8451"\n}`,
    correlationId: "cid_sandbox_8451", executionMs: 88, httpStatus: 422,
  },
};

const StatusIcon = ({ status }: { status: "pass" | "fail" | "running" | "ready" }) => {
  if (status === "pass") return <CheckCircle size={14} style={{ color: "var(--success)" }} />;
  if (status === "fail") return <XCircle size={14} style={{ color: "var(--danger)" }} />;
  if (status === "running") return <RefreshCw size={14} style={{ color: "var(--accent-color)" }} className="animate-spin" />;
  return <Play size={14} style={{ color: "var(--text-tertiary)" }} />;
};

export function SandboxPage() {
  const [category, setCategory] = useState("All");
  const [running, setRunning] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, RunResult>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = SCENARIOS.filter((s) => category === "All" || s.category === category);

  const run = (id: string) => {
    setRunning(id);
    setSelected(id);
    setTimeout(() => {
      setRunning(null);
      setResults((r) => ({ ...r, [id]: MOCK_RESULTS[id] ?? { scenarioId: id, status: "pass", requestPayload: "{}", responsePayload: '{"status":"ok"}', correlationId: `cid_${Math.random().toString(36).slice(2, 8)}`, executionMs: 120 + Math.floor(Math.random() * 200), httpStatus: 200 } }));
    }, 1200);
  };

  const sel = selected ? SCENARIOS.find((s) => s.id === selected) : null;
  const selResult = selected ? results[selected] : null;

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Sandbox</h1>
            <span className="px-2 py-0.5 rounded text-[10px] font-semibold" style={{ background: "rgba(125,167,255,0.12)", color: "var(--info)" }}>SANDBOX ENV</span>
          </div>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>Test payment scenarios without real money movement</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-medium" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}>
            <RotateCcw size={13} /> Reset Sandbox
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-6">
        {[
          { label: "Scenarios", val: String(SCENARIOS.length), icon: FlaskConical, col: "var(--accent-color)" },
          { label: "Passed", val: String(Object.values(results).filter((r) => r.status === "pass").length), icon: CheckCircle, col: "var(--success)" },
          { label: "Failed", val: String(Object.values(results).filter((r) => r.status === "fail").length), icon: XCircle, col: "var(--danger)" },
          { label: "Not run", val: String(SCENARIOS.length - Object.keys(results).length), icon: Clock, col: "var(--text-tertiary)" },
        ].map(({ label, val, icon: Icon, col }) => (
          <div key={label} className="p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center gap-2 mb-2">
              <Icon size={14} style={{ color: col }} />
              <span className="text-[11px] font-medium" style={{ color: "var(--text-secondary)" }}>{label}</span>
            </div>
            <div className="text-2xl font-bold" style={{ color: col }}>{val}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-col xl:flex-row gap-4">
        {/* Scenario list */}
        <div className="flex-1 min-w-0">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-4">
            {CATEGORIES.map((c) => (
              <button key={c} className="px-3 h-8 rounded-lg text-xs font-medium transition-all" style={{
                background: category === c ? "var(--accent-soft)" : "var(--bg-card)",
                color: category === c ? "var(--accent-color)" : "var(--text-secondary)",
                border: `1px solid ${category === c ? "var(--accent-border)" : "var(--border-subtle)"}`,
              }} onClick={() => setCategory(c)}>{c}</button>
            ))}
          </div>

          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            {filtered.map((s, i) => {
              const r = results[s.id];
              const isRunning = running === s.id;
              return (
                <div
                  key={s.id}
                  className="flex items-center gap-4 px-5 border-b last:border-0 cursor-pointer transition-all"
                  style={{ height: "60px", borderColor: "var(--divider)", background: selected === s.id ? "var(--accent-softer)" : "transparent" }}
                  onClick={() => setSelected(s.id)}
                >
                  <StatusIcon status={isRunning ? "running" : r ? r.status : "ready"} />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{s.label}</span>
                      <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded" style={{ background: "var(--border-subtle)", color: "var(--text-tertiary)" }}>{s.category}</span>
                    </div>
                    <span className="text-[11px]" style={{ color: "var(--text-tertiary)" }}>{s.desc}</span>
                  </div>
                  {r && <span className="text-[10px] shrink-0" style={{ color: "var(--text-tertiary)" }}>{r.executionMs}ms</span>}
                  <button
                    className="flex items-center gap-1.5 px-3 h-8 rounded-lg text-[11px] font-semibold shrink-0 transition-all"
                    style={{ background: "var(--accent-soft)", color: "var(--accent-color)", border: "1px solid var(--accent-border)" }}
                    onClick={(e) => { e.stopPropagation(); run(s.id); }}
                    disabled={isRunning}
                  >
                    {isRunning ? <RefreshCw size={11} className="animate-spin" /> : <Play size={11} />}
                    {isRunning ? "Running..." : r ? "Re-run" : "Run"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div className="xl:w-96 shrink-0">
          {sel ? (
            <div className="space-y-4">
              <div className="p-5 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{sel.label}</div>
                    <div className="text-xs mt-1" style={{ color: "var(--text-secondary)" }}>{sel.desc}</div>
                  </div>
                  {selResult && (
                    <span className="px-2 py-1 rounded text-[10px] font-bold shrink-0" style={{ background: selResult.status === "pass" ? "var(--success-soft)" : "var(--danger-soft)", color: selResult.status === "pass" ? "var(--success)" : "var(--danger)" }}>
                      {selResult.status === "pass" ? "PASS" : "FAIL"}
                    </span>
                  )}
                </div>

                {selResult && (
                  <div className="grid grid-cols-3 gap-3 mt-3 pt-3" style={{ borderTop: "1px solid var(--divider)" }}>
                    <div>
                      <div className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>HTTP Status</div>
                      <div className="text-sm font-semibold mt-1" style={{ color: selResult.httpStatus < 300 ? "var(--success)" : "var(--danger)" }}>{selResult.httpStatus}</div>
                    </div>
                    <div>
                      <div className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>Execution</div>
                      <div className="text-sm font-semibold mt-1" style={{ color: "var(--text-primary)" }}>{selResult.executionMs}ms</div>
                    </div>
                    <div>
                      <div className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>Correlation</div>
                      <div className="text-[11px] font-mono mt-1 truncate" style={{ color: "var(--accent-color)" }}>{selResult.correlationId}</div>
                    </div>
                  </div>
                )}
              </div>

              {selResult && (
                <>
                  <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
                    <div className="px-4 border-b" style={{ height: "40px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
                      <span className="text-[11px] font-semibold" style={{ color: "var(--text-primary)" }}>Request Payload</span>
                    </div>
                    <pre className="p-4 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
                      <code>{selResult.requestPayload}</code>
                    </pre>
                  </div>
                  <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
                    <div className="px-4 border-b" style={{ height: "40px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
                      <span className="text-[11px] font-semibold" style={{ color: "var(--text-primary)" }}>Response Payload</span>
                    </div>
                    <pre className="p-4 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
                      <code>{selResult.responsePayload}</code>
                    </pre>
                  </div>
                </>
              )}

              {!selResult && (
                <div className="flex flex-col items-center justify-center py-12 gap-3 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
                  <FlaskConical size={28} style={{ color: "var(--text-tertiary)" }} strokeWidth={1.2} />
                  <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>Run this scenario to see results</span>
                  <button className="flex items-center gap-2 px-4 h-9 rounded-lg text-xs font-semibold" style={{ background: "var(--accent-color)", color: "#0B0C0E" }}
                    onClick={() => run(sel.id)}>
                    <Play size={12} /> Run Scenario
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 gap-3 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              <FlaskConical size={32} style={{ color: "var(--text-tertiary)" }} strokeWidth={1.2} />
              <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>Select a scenario to view details</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
