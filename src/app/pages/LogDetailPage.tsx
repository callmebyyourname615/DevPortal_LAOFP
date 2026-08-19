import { useNavigate, useParams } from "react-router";
import { ChevronRight, Copy, ExternalLink, AlertTriangle, CheckCircle } from "lucide-react";

const REQUEST_HEADERS = `POST /v2/transfers HTTP/1.1
Host: api.laofps.la
Authorization: Bearer ••••••••[MASKED]
Content-Type: application/json
Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000
X-Correlation-ID: CID-8472
X-Request-ID: req_01HZP4QNGR5FX3K7
User-Agent: LaofpsSDK/2.3.0 Node/20.0.0`;

const REQUEST_BODY = `{
  "amount": 150000,
  "currency": "LAK",
  "sender_account": "••••6789",
  "receiver_account": "••••3210",
  "receiver_bank_code": "BCEL",
  "reference": "INV-2025-0042",
  "narration": "Payment for Invoice #42",
  "idempotency_key": "550e8400-e29b-41d4-a716-446655440000"
}`;

const RESPONSE_BODY = `{
  "transfer_id": "txn_01HZP4QNGR5FX3K7",
  "status": "COMPLETED",
  "amount": 150000,
  "currency": "LAK",
  "sender_account": "••••6789",
  "receiver_account": "••••3210",
  "receiver_bank_code": "BCEL",
  "reference": "INV-2025-0042",
  "correlation_id": "CID-8472",
  "created_at": "2025-01-15T09:32:11Z",
  "settled_at": "2025-01-15T09:32:42Z"
}`;

const TIMELINE = [
  { ts: "09:32:11.001", event: "Request received", status: "ok" },
  { ts: "09:32:11.012", event: "Authentication validated", status: "ok" },
  { ts: "09:32:11.018", event: "Idempotency key checked — unique", status: "ok" },
  { ts: "09:32:11.024", event: "Request schema validated", status: "ok" },
  { ts: "09:32:11.031", event: "Risk check initiated", status: "ok" },
  { ts: "09:32:11.205", event: "Risk check passed — score: 12/100", status: "ok" },
  { ts: "09:32:11.210", event: "Transfer submitted to connector", status: "ok" },
  { ts: "09:32:42.001", event: "Connector confirmed settlement", status: "ok" },
  { ts: "09:32:42.015", event: "Webhook event dispatched: transfer.completed", status: "ok" },
  { ts: "09:32:42.018", event: "Response returned to caller", status: "ok" },
];

export function LogDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs mb-6" style={{ color: "var(--text-tertiary)" }}>
        <button onClick={() => navigate("/logs")} style={{ color: "var(--accent-color)" }}>Logs</button>
        <ChevronRight size={13} />
        <span style={{ color: "var(--text-primary)" }}>{id}</span>
      </div>

      {/* Summary */}
      <div className="p-5 rounded-xl mb-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
        <div className="flex flex-wrap items-start gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-2 py-0.5 rounded text-[11px] font-bold font-mono" style={{ background: "rgba(57,200,98,0.12)", color: "#39C862" }}>POST</span>
              <code className="text-sm font-mono font-medium" style={{ color: "var(--text-primary)" }}>/v2/transfers</code>
              <span className="px-2 py-0.5 rounded text-[11px] font-bold" style={{ background: "rgba(57,200,98,0.12)", color: "var(--success)" }}>201</span>
            </div>
            <div className="text-xs" style={{ color: "var(--text-secondary)" }}>Successful transfer — settled in 31s</div>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle size={16} style={{ color: "var(--success)" }} />
            <span className="text-sm font-semibold" style={{ color: "var(--success)" }}>Success</span>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
          {[
            { label: "Correlation ID", val: id ?? "CID-8472", mono: true, col: "var(--accent-color)" },
            { label: "Latency", val: "38ms", mono: false, col: "var(--text-primary)" },
            { label: "Environment", val: "Production", mono: false, col: "var(--danger)" },
            { label: "Timestamp", val: "2025-01-15 09:32:11 UTC", mono: false, col: "var(--text-primary)" },
          ].map(({ label, val, mono, col }) => (
            <div key={label}>
              <div className="text-[10px] mb-1" style={{ color: "var(--text-tertiary)" }}>{label}</div>
              <div className={`text-xs font-${mono ? "mono" : "medium"}`} style={{ color: col }}>{val}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-5">
        {/* Left: headers + bodies */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Request headers */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center justify-between px-5 border-b" style={{ height: "48px", borderColor: "var(--divider)" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Request Headers</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded" style={{ background: "var(--warning-soft)", color: "var(--warning)" }}>Sensitive values masked</span>
            </div>
            <pre className="p-5 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
              <code>{REQUEST_HEADERS}</code>
            </pre>
          </div>

          {/* Request body */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center justify-between px-5 border-b" style={{ height: "48px", borderColor: "var(--divider)" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Request Body</span>
              <button className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-tertiary)" }} onClick={() => navigator.clipboard.writeText(REQUEST_BODY).catch(() => {})}>
                <Copy size={10} /> Copy
              </button>
            </div>
            <pre className="p-5 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
              <code>{REQUEST_BODY}</code>
            </pre>
          </div>

          {/* Response body */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center justify-between px-5 border-b" style={{ height: "48px", borderColor: "var(--divider)" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Response Body</span>
              <div className="flex items-center gap-2">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: "rgba(57,200,98,0.12)", color: "var(--success)" }}>201</span>
                <button className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-tertiary)" }} onClick={() => navigator.clipboard.writeText(RESPONSE_BODY).catch(() => {})}>
                  <Copy size={10} /> Copy
                </button>
              </div>
            </div>
            <pre className="p-5 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
              <code>{RESPONSE_BODY}</code>
            </pre>
          </div>
        </div>

        {/* Right: timeline */}
        <div className="xl:w-80 shrink-0 space-y-5">
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="px-5 border-b" style={{ height: "48px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Request Timeline</span>
            </div>
            <div className="p-5">
              <div className="relative">
                <div className="absolute left-3.5 top-0 bottom-0 w-px" style={{ background: "var(--border-subtle)" }} />
                {TIMELINE.map((t, i) => (
                  <div key={i} className="relative flex gap-4 mb-4 last:mb-0">
                    <div className="flex items-center justify-center w-7 h-7 rounded-full shrink-0" style={{ background: "var(--success-soft)", border: "1px solid var(--success-border)", zIndex: 1 }}>
                      <CheckCircle size={12} style={{ color: "var(--success)" }} />
                    </div>
                    <div className="flex-1 min-w-0 pt-0.5">
                      <div className="text-xs" style={{ color: "var(--text-primary)" }}>{t.event}</div>
                      <div className="text-[10px] font-mono mt-0.5" style={{ color: "var(--text-tertiary)" }}>{t.ts}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Troubleshooting */}
          <div className="p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Troubleshooting</div>
            <p className="text-xs mb-3" style={{ color: "var(--text-secondary)" }}>This request completed successfully. No action required.</p>
            <div className="space-y-2">
              <button className="w-full flex items-center gap-2 text-xs font-medium" style={{ color: "var(--accent-color)" }}>
                <ExternalLink size={12} /> View in API Explorer
              </button>
              <button className="w-full flex items-center gap-2 text-xs font-medium" style={{ color: "var(--accent-color)" }}>
                <ExternalLink size={12} /> Related webhook delivery
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
