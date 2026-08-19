import { useState } from "react";
import { useNavigate } from "react-router";
import { Search, Filter, ChevronRight, AlertTriangle, CheckCircle, Clock, X } from "lucide-react";

const LOGS = [
  { id: "CID-8472", method: "POST", endpoint: "/v2/transfers", status: 201, latency: 38, env: "Production", product: "Transfers", time: "09:32:11", error: null },
  { id: "CID-8451", method: "GET", endpoint: "/v2/accounts/ACC001", status: 401, latency: 12, env: "Production", product: "Auth", time: "09:28:44", error: "TOKEN_EXPIRED" },
  { id: "CID-8388", method: "POST", endpoint: "/v2/qr/generate", status: 429, latency: 5, env: "UAT", product: "QR Payment", time: "09:15:02", error: "RATE_LIMIT_EXCEEDED" },
  { id: "CID-8201", method: "POST", endpoint: "/v2/webhooks/test", status: 504, latency: 30012, env: "Sandbox", product: "Webhooks", time: "08:44:10", error: "GATEWAY_TIMEOUT" },
  { id: "CID-8180", method: "POST", endpoint: "/v2/transfers/batch", status: 422, latency: 28, env: "Production", product: "Transfers", time: "08:30:55", error: "INVALID_AMOUNT" },
  { id: "CID-8101", method: "GET", endpoint: "/v2/transfers/txn_01HZ", status: 200, latency: 22, env: "Production", product: "Transfers", time: "08:15:30", error: null },
  { id: "CID-8050", method: "POST", endpoint: "/v2/auth/token", status: 200, latency: 15, env: "Sandbox", product: "Auth", time: "07:58:44", error: null },
  { id: "CID-7994", method: "POST", endpoint: "/v2/transfers", status: 201, latency: 45, env: "Production", product: "Transfers", time: "07:44:11", error: null },
  { id: "CID-7912", method: "GET", endpoint: "/v2/reports/settlement", status: 200, latency: 312, env: "Production", product: "Reports", time: "07:30:00", error: null },
  { id: "CID-7804", method: "POST", endpoint: "/v2/qr/pay", status: 201, latency: 88, env: "UAT", product: "QR Payment", time: "07:15:20", error: null },
];

const METHOD_COLORS: Record<string, { bg: string; text: string }> = {
  GET: { bg: "rgba(125,167,255,0.12)", text: "#7DA7FF" },
  POST: { bg: "rgba(57,200,98,0.12)", text: "#39C862" },
  PUT: { bg: "rgba(240,138,21,0.13)", text: "#F08A15" },
  DELETE: { bg: "rgba(244,94,83,0.12)", text: "#F45E53" },
};

export function LogsPage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [envFilter, setEnvFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = LOGS.filter((l) => {
    if (search && !l.id.toLowerCase().includes(search.toLowerCase()) && !l.endpoint.toLowerCase().includes(search.toLowerCase()) && !l.error?.toLowerCase().includes(search.toLowerCase())) return false;
    if (envFilter !== "All" && l.env !== envFilter) return false;
    if (statusFilter === "Errors" && l.status < 400) return false;
    if (statusFilter === "Success" && l.status >= 400) return false;
    return true;
  });

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Logs & Traces</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Search and trace API requests by correlation ID, endpoint, or error code</p>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="flex items-center gap-2 flex-1 min-w-[200px] px-3 h-9 rounded-lg" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)" }}>
          <Search size={13} style={{ color: "var(--text-tertiary)" }} />
          <input
            className="flex-1 bg-transparent text-xs outline-none"
            placeholder="Search by correlation ID, endpoint, error code..."
            style={{ color: "var(--text-primary)" }}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && <button onClick={() => setSearch("")}><X size={12} style={{ color: "var(--text-tertiary)" }} /></button>}
        </div>

        {/* Quick filters */}
        {["All", "Errors", "Success"].map((f) => (
          <button key={f} className="px-3 h-9 rounded-lg text-xs font-medium transition-all" style={{
            background: statusFilter === f ? "var(--accent-soft)" : "var(--bg-card)",
            color: statusFilter === f ? "var(--accent-color)" : "var(--text-secondary)",
            border: `1px solid ${statusFilter === f ? "var(--accent-border)" : "var(--border-subtle)"}`,
          }} onClick={() => setStatusFilter(f)}>{f}</button>
        ))}

        <select className="h-9 px-3 rounded-lg text-xs outline-none" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
          value={envFilter} onChange={(e) => setEnvFilter(e.target.value)}>
          {["All", "Production", "UAT", "Sandbox"].map((e) => <option key={e}>{e}</option>)}
        </select>

        <span className="text-xs ml-auto" style={{ color: "var(--text-tertiary)" }}>{filtered.length} results</span>
      </div>

      {/* Log table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.055)" }}>
                {["Time", "Method", "Endpoint", "Status", "Latency", "Env", "Error", ""].map((h) => (
                  <th key={h} className="px-5 h-10 text-left text-[10px] font-semibold uppercase tracking-wider whitespace-nowrap" style={{ color: "var(--text-tertiary)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => {
                const mc = METHOD_COLORS[log.method] ?? { bg: "rgba(255,255,255,0.08)", text: "#A5A6AA" };
                return (
                  <tr key={log.id} className="cursor-pointer transition-all" style={{ borderBottom: "1px solid rgba(255,255,255,0.048)" }}
                    onClick={() => navigate(`/logs/${log.id}`)}>
                    <td className="px-5 py-3">
                      <span className="text-xs font-mono" style={{ color: "var(--text-tertiary)" }}>{log.time}</span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold font-mono" style={{ background: mc.bg, color: mc.text }}>{log.method}</span>
                    </td>
                    <td className="px-5 py-3">
                      <div>
                        <div className="text-xs font-mono" style={{ color: "var(--text-primary)" }}>{log.endpoint}</div>
                        <div className="text-[10px] font-mono" style={{ color: "var(--accent-color)" }}>{log.id}</div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: log.status < 300 ? "rgba(57,200,98,0.12)" : log.status < 400 ? "var(--info-soft)" : log.status < 500 ? "var(--warning-soft)" : "var(--danger-soft)", color: log.status < 300 ? "var(--success)" : log.status < 400 ? "var(--info)" : log.status < 500 ? "var(--warning)" : "var(--danger)" }}>
                        {log.status}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="text-xs" style={{ color: log.latency > 5000 ? "var(--danger)" : log.latency > 500 ? "var(--warning)" : "var(--text-secondary)" }}>
                        {log.latency > 1000 ? `${(log.latency / 1000).toFixed(1)}s` : `${log.latency}ms`}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{
                        background: log.env === "Production" ? "var(--danger-soft)" : log.env === "UAT" ? "var(--warning-soft)" : "var(--info-soft)",
                        color: log.env === "Production" ? "var(--danger)" : log.env === "UAT" ? "var(--warning)" : "var(--info)",
                      }}>{log.env}</span>
                    </td>
                    <td className="px-5 py-3">
                      {log.error ? (
                        <span className="text-[11px] font-mono font-medium" style={{ color: "var(--danger)" }}>{log.error}</span>
                      ) : (
                        <CheckCircle size={13} style={{ color: "var(--success)" }} />
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <ChevronRight size={13} style={{ color: "var(--text-tertiary)" }} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
