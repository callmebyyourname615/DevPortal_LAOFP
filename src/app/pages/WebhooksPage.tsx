import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Webhook, Plus, Play, RotateCcw, CheckCircle, XCircle, Clock, Shield, Eye, ChevronRight, AlertTriangle, Copy } from "lucide-react";

const TABS = [
  { path: "/webhooks", label: "Endpoints" },
  { path: "/webhooks/events", label: "Event Catalog" },
  { path: "/webhooks/deliveries", label: "Delivery History" },
];

const ENDPOINTS_DATA = [
  { id: "wh_1", name: "Production Transfers Listener", url: "https://api.bank.com/hooks/transfers", env: "Production", events: ["transfer.completed", "transfer.failed"], status: "Active", successRate: 98.2, deliveries: 1840 },
  { id: "wh_2", name: "Sandbox All Events", url: "https://dev.bank.com/hooks/all", env: "Sandbox", events: ["*"], status: "Active", successRate: 100, deliveries: 312 },
  { id: "wh_3", name: "UAT QR Events", url: "https://uat.bank.com/hooks/qr", env: "UAT", events: ["qr.paid", "qr.expired"], status: "Inactive", successRate: 0, deliveries: 0 },
];

const EVENTS = [
  { category: "Transfers", events: ["transfer.initiated", "transfer.completed", "transfer.failed", "transfer.reversed"] },
  { category: "QR Payment", events: ["qr.generated", "qr.paid", "qr.expired", "qr.error"] },
  { category: "Request-to-Pay", events: ["rtp.created", "rtp.accepted", "rtp.rejected", "rtp.expired"] },
  { category: "Webhooks", events: ["webhook.delivery.success", "webhook.delivery.failed", "webhook.delivery.retry"] },
  { category: "Credentials", events: ["credential.created", "credential.rotated", "credential.revoked"] },
  { category: "Settlement", events: ["settlement.cycle.opened", "settlement.cycle.closed", "settlement.failed"] },
];

const DELIVERIES = [
  { id: "del_001", event: "transfer.completed", endpoint: "https://api.bank.com/hooks/transfers", status: 200, attempt: 1, latency: 142, timestamp: "2025-01-15 09:32:11", correlationId: "cid_8472" },
  { id: "del_002", event: "transfer.failed", endpoint: "https://api.bank.com/hooks/transfers", status: 200, attempt: 1, latency: 98, timestamp: "2025-01-15 09:28:44", correlationId: "cid_8451" },
  { id: "del_003", event: "qr.paid", endpoint: "https://api.bank.com/hooks/transfers", status: 503, attempt: 3, latency: 30008, timestamp: "2025-01-15 09:15:02", correlationId: "cid_8388" },
  { id: "del_004", event: "rtp.accepted", endpoint: "https://dev.bank.com/hooks/all", status: 200, attempt: 1, latency: 55, timestamp: "2025-01-15 09:00:30", correlationId: "cid_8201" },
  { id: "del_005", event: "credential.rotated", endpoint: "https://dev.bank.com/hooks/all", status: 404, attempt: 2, latency: 4200, timestamp: "2025-01-15 08:44:10", correlationId: "cid_8180" },
];

const SAMPLE_PAYLOAD = `{
  "event": "transfer.completed",
  "event_id": "evt_01HZP4QNGR5FX3K7",
  "timestamp": "2025-01-15T09:32:42Z",
  "environment": "production",
  "data": {
    "transfer_id": "txn_01HZP4QNGR5FX3K7",
    "status": "COMPLETED",
    "amount": 150000,
    "currency": "LAK",
    "sender_account": "••••6789",
    "receiver_account": "••••3210",
    "reference": "INV-2025-0042",
    "settled_at": "2025-01-15T09:32:42Z"
  }
}`;

export function WebhooksPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedEndpoint, setSelectedEndpoint] = useState<string | null>(null);
  const [showPayload, setShowPayload] = useState<string | null>(null);
  const [testLoading, setTestLoading] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<Record<string, boolean>>({});

  const runTest = (id: string) => {
    setTestLoading(id);
    setTimeout(() => {
      setTestLoading(null);
      setTestResult((r) => ({ ...r, [id]: true }));
    }, 1000);
  };

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Webhook Tools</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Manage endpoints, events, signatures, and delivery history</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-semibold" style={{ background: "var(--accent-color)", color: "#0B0C0E" }}>
          <Plus size={13} /> Add Endpoint
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b mb-6" style={{ borderColor: "var(--border-subtle)" }}>
        {TABS.map(({ path, label }) => {
          const active = location.pathname === path;
          return (
            <button key={path} className="px-4 h-11 text-sm font-medium transition-all" style={{
              color: active ? "var(--accent-color)" : "var(--text-tertiary)",
              borderBottom: active ? "2px solid var(--accent-color)" : "2px solid transparent",
            }} onClick={() => navigate(path)}>{label}</button>
          );
        })}
      </div>

      {location.pathname === "/webhooks" && (
        <div className="space-y-4">
          {ENDPOINTS_DATA.map((ep) => (
            <div key={ep.id} className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              <div className="flex flex-wrap items-center gap-4 px-5 py-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0" style={{ background: ep.status === "Active" ? "var(--success-soft)" : "var(--border-subtle)" }}>
                    <Webhook size={16} style={{ color: ep.status === "Active" ? "var(--success)" : "var(--text-tertiary)" }} strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{ep.name}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{
                        background: ep.env === "Production" ? "var(--danger-soft)" : ep.env === "UAT" ? "var(--warning-soft)" : "var(--info-soft)",
                        color: ep.env === "Production" ? "var(--danger)" : ep.env === "UAT" ? "var(--warning)" : "var(--info)",
                      }}>{ep.env}</span>
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: ep.status === "Active" ? "var(--success-soft)" : "var(--border-subtle)", color: ep.status === "Active" ? "var(--success)" : "var(--text-tertiary)" }}>
                        {ep.status}
                      </span>
                    </div>
                    <div className="text-xs truncate font-mono" style={{ color: "var(--text-tertiary)" }}>{ep.url}</div>
                  </div>
                </div>

                <div className="hidden sm:flex items-center gap-6 text-xs">
                  <div className="text-center">
                    <div style={{ color: "var(--text-tertiary)" }}>Success rate</div>
                    <div className="font-semibold mt-0.5" style={{ color: ep.successRate > 95 ? "var(--success)" : "var(--warning)" }}>{ep.successRate}%</div>
                  </div>
                  <div className="text-center">
                    <div style={{ color: "var(--text-tertiary)" }}>Deliveries</div>
                    <div className="font-semibold mt-0.5" style={{ color: "var(--text-primary)" }}>{ep.deliveries.toLocaleString()}</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button className="flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-[11px] font-medium" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
                    onClick={() => setShowPayload(ep.id === showPayload ? null : ep.id)}>
                    <Eye size={12} /> Payload
                  </button>
                  <button className="flex items-center gap-1.5 px-2.5 h-8 rounded-lg text-[11px] font-medium transition-all" style={{
                    background: testResult[ep.id] ? "var(--success-soft)" : "var(--accent-soft)",
                    color: testResult[ep.id] ? "var(--success)" : "var(--accent-color)",
                    border: `1px solid ${testResult[ep.id] ? "var(--success-border)" : "var(--accent-border)"}`,
                  }} onClick={() => runTest(ep.id)} disabled={!!testLoading}>
                    {testLoading === ep.id ? <RotateCcw size={11} className="animate-spin" /> : testResult[ep.id] ? <CheckCircle size={11} /> : <Play size={11} />}
                    {testLoading === ep.id ? "Sending..." : testResult[ep.id] ? "Sent!" : "Test"}
                  </button>
                </div>
              </div>

              {/* Events */}
              <div className="flex flex-wrap gap-1.5 px-5 pb-4">
                {ep.events.map((e) => (
                  <span key={e} className="px-2 py-0.5 rounded text-[10px] font-mono font-medium" style={{ background: "var(--bg-content)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)" }}>{e}</span>
                ))}
              </div>

              {/* Sample payload */}
              {showPayload === ep.id && (
                <div className="px-5 pb-5">
                  <div className="rounded-lg overflow-hidden" style={{ background: "#0A0B0D", border: "1px solid var(--border-subtle)" }}>
                    <div className="flex items-center justify-between px-4 py-2 border-b" style={{ borderColor: "var(--border-subtle)" }}>
                      <span className="text-[10px] font-mono" style={{ color: "var(--text-tertiary)" }}>transfer.completed payload</span>
                      <button className="flex items-center gap-1 text-[10px]" style={{ color: "var(--text-tertiary)" }} onClick={() => navigator.clipboard.writeText(SAMPLE_PAYLOAD).catch(() => {})}>
                        <Copy size={10} /> Copy
                      </button>
                    </div>
                    <pre className="p-4 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
                      <code>{SAMPLE_PAYLOAD}</code>
                    </pre>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {location.pathname === "/webhooks/events" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {EVENTS.map((cat) => (
            <div key={cat.category} className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              <div className="px-5 border-b" style={{ height: "48px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
                <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{cat.category}</span>
                <span className="ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: "var(--border-subtle)", color: "var(--text-tertiary)" }}>{cat.events.length}</span>
              </div>
              <div className="p-3 space-y-1">
                {cat.events.map((e) => (
                  <div key={e} className="flex items-center gap-2 px-3 h-9 rounded-lg" style={{ background: "var(--bg-content)" }}>
                    <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "var(--accent-color)", display: "inline-block" }} />
                    <code className="text-xs font-mono" style={{ color: "var(--text-secondary)" }}>{e}</code>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {location.pathname === "/webhooks/deliveries" && (
        <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
          <div className="px-5 border-b" style={{ height: "52px", borderColor: "var(--divider)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Delivery History</span>
            <span className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>Last 24 hours</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.055)" }}>
                  {["Event", "Endpoint", "Status", "Attempt", "Latency", "Timestamp", "Correlation ID", ""].map((h) => (
                    <th key={h} className="px-5 h-10 text-left text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {DELIVERIES.map((d) => (
                  <tr key={d.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.048)" }}>
                    <td className="px-5 py-3">
                      <code className="text-xs font-mono" style={{ color: "var(--text-primary)" }}>{d.event}</code>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs truncate block max-w-[140px]" style={{ color: "var(--text-tertiary)" }}>{d.endpoint.replace("https://", "")}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: d.status < 300 ? "rgba(57,200,98,0.12)" : "var(--danger-soft)", color: d.status < 300 ? "var(--success)" : "var(--danger)" }}>
                        {d.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs" style={{ color: d.attempt > 1 ? "var(--warning)" : "var(--text-secondary)" }}>#{d.attempt}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs" style={{ color: d.latency > 5000 ? "var(--danger)" : "var(--text-secondary)" }}>{d.latency > 1000 ? `${(d.latency / 1000).toFixed(1)}s` : `${d.latency}ms`}</span>
                    </td>
                    <td className="px-5 py-3 text-xs" style={{ color: "var(--text-tertiary)" }}>{d.timestamp}</td>
                    <td className="px-5 py-3">
                      <code className="text-[11px] font-mono" style={{ color: "var(--accent-color)" }}>{d.correlationId}</code>
                    </td>
                    <td className="px-5 py-3">
                      {d.status >= 400 && (
                        <button className="flex items-center gap-1 px-2 h-7 rounded text-[10px] font-medium" style={{ background: "var(--warning-soft)", color: "var(--warning)" }}>
                          <RotateCcw size={10} /> Retry
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
