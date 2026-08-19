import { CheckCircle, AlertTriangle, XCircle, Clock, Activity } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const SERVICES = [
  { name: "API Gateway", status: "operational", latency: "42ms", uptime: "99.98%" },
  { name: "Authentication Service", status: "operational", latency: "15ms", uptime: "99.99%" },
  { name: "Transfer Processing", status: "operational", latency: "380ms", uptime: "99.97%" },
  { name: "QR Payment Service", status: "operational", latency: "88ms", uptime: "99.98%" },
  { name: "Webhook Delivery", status: "degraded", latency: "1.2s", uptime: "98.4%" },
  { name: "Settlement Engine", status: "operational", latency: "290ms", uptime: "99.95%" },
  { name: "Risk Screening", status: "operational", latency: "175ms", uptime: "99.96%" },
  { name: "Developer Portal", status: "operational", latency: "120ms", uptime: "100%" },
  { name: "Sandbox Environment", status: "operational", latency: "55ms", uptime: "99.90%" },
  { name: "Report Generation", status: "operational", latency: "2.1s", uptime: "99.80%" },
];

const INCIDENTS = [
  { id: "INC-2025-008", title: "Webhook Delivery Degradation", status: "Investigating", severity: "Minor", started: "2025-01-15 08:30 UTC", desc: "Some webhook deliveries are experiencing elevated latency (>1s). The team is investigating." },
  { id: "INC-2025-007", title: "QR Payment Service — Brief Outage", status: "Resolved", severity: "Major", started: "2025-01-12 14:00 UTC", desc: "A configuration change caused 8 minutes of QR payment errors. Fully resolved by 14:08 UTC." },
  { id: "INC-2025-006", title: "Settlement Engine Maintenance", status: "Resolved", severity: "Maintenance", started: "2025-01-10 02:00 UTC", desc: "Planned maintenance completed successfully. No impact to live transactions." },
];

const uptimeData = [
  { d: "Jan 9", uptime: 100 }, { d: "Jan 10", uptime: 99.8 }, { d: "Jan 11", uptime: 100 },
  { d: "Jan 12", uptime: 98.4 }, { d: "Jan 13", uptime: 100 }, { d: "Jan 14", uptime: 100 },
  { d: "Jan 15", uptime: 99.2 },
];

const StatusIcon = ({ status }: { status: string }) => {
  if (status === "operational") return <CheckCircle size={14} style={{ color: "var(--success)" }} />;
  if (status === "degraded") return <AlertTriangle size={14} style={{ color: "var(--warning)" }} />;
  return <XCircle size={14} style={{ color: "var(--danger)" }} />;
};

const severityStyle = (s: string) => {
  if (s === "Major") return { bg: "var(--danger-soft)", text: "var(--danger)" };
  if (s === "Minor") return { bg: "var(--warning-soft)", text: "var(--warning)" };
  return { bg: "var(--info-soft)", text: "var(--info)" };
};

const incidentStatus = (s: string) => {
  if (s === "Investigating") return { bg: "var(--warning-soft)", text: "var(--warning)" };
  if (s === "Resolved") return { bg: "var(--success-soft)", text: "var(--success)" };
  return { bg: "var(--info-soft)", text: "var(--info)" };
};

export function StatusPage() {
  const hasIncident = INCIDENTS.some((i) => i.status !== "Resolved");

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>System Status</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Real-time platform health and incident history</p>
        </div>
        <div className="flex items-center gap-2 px-4 h-10 rounded-xl" style={{
          background: hasIncident ? "var(--warning-soft)" : "var(--success-soft)",
          border: `1px solid ${hasIncident ? "var(--warning-border)" : "var(--success-border)"}`,
        }}>
          <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: hasIncident ? "var(--warning)" : "var(--success)", display: "inline-block" }} />
          <span className="text-sm font-semibold" style={{ color: hasIncident ? "var(--warning)" : "var(--success)" }}>
            {hasIncident ? "Partial Outage" : "All Systems Operational"}
          </span>
        </div>
      </div>

      {/* Active incident banner */}
      {hasIncident && (
        <div className="flex items-start gap-3 p-4 rounded-xl mb-5" style={{ background: "var(--warning-soft)", border: "1px solid var(--warning-border)" }}>
          <AlertTriangle size={16} style={{ color: "var(--warning)", flex: "0 0 auto", marginTop: 1 }} />
          <div>
            <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Active Incident: INC-2025-008</div>
            <div className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>Webhook Delivery Degradation — Investigating. Started 08:30 UTC.</div>
          </div>
        </div>
      )}

      {/* Uptime chart */}
      <div className="p-5 rounded-xl mb-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Platform Uptime — Last 7 Days</span>
          <span className="text-lg font-bold" style={{ color: "var(--success)" }}>99.49%</span>
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={uptimeData}>
            <defs>
              <linearGradient id="uptimeGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#39C862" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#39C862" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.045)" />
            <XAxis dataKey="d" tick={{ fill: "#74767C", fontSize: 10 }} axisLine={false} tickLine={false} />
            <YAxis domain={[97, 100]} tick={{ fill: "#74767C", fontSize: 10 }} axisLine={false} tickLine={false} unit="%" />
            <Tooltip contentStyle={{ background: "var(--bg-elevated)", border: "1px solid var(--border-default)", borderRadius: 8 }} labelStyle={{ color: "#F3F3F4", fontSize: 11 }} itemStyle={{ color: "#A5A6AA", fontSize: 11 }} />
            <Area type="monotone" dataKey="uptime" name="Uptime" stroke="#39C862" strokeWidth={2} fill="url(#uptimeGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Services */}
      <div className="rounded-xl overflow-hidden mb-5" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
        <div className="px-5 border-b" style={{ height: "52px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
          <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Services</span>
        </div>
        {SERVICES.map((svc) => (
          <div key={svc.name} className="flex items-center gap-4 px-5 h-14 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
            <StatusIcon status={svc.status} />
            <span className="flex-1 text-sm" style={{ color: "var(--text-primary)" }}>{svc.name}</span>
            <span className="text-xs px-2 py-0.5 rounded font-medium" style={{
              background: svc.status === "operational" ? "var(--success-soft)" : "var(--warning-soft)",
              color: svc.status === "operational" ? "var(--success)" : "var(--warning)",
            }}>{svc.status === "operational" ? "Operational" : "Degraded"}</span>
            <span className="text-xs w-20 text-right" style={{ color: "var(--text-tertiary)" }}>Latency: <span style={{ color: "var(--text-secondary)" }}>{svc.latency}</span></span>
            <span className="text-xs w-20 text-right" style={{ color: "var(--text-tertiary)" }}>Uptime: <span style={{ color: "var(--success)" }}>{svc.uptime}</span></span>
          </div>
        ))}
      </div>

      {/* Incidents */}
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
        <div className="px-5 border-b" style={{ height: "52px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
          <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Incident History</span>
        </div>
        {INCIDENTS.map((inc) => {
          const ss = severityStyle(inc.severity);
          const is = incidentStatus(inc.status);
          return (
            <div key={inc.id} className="px-5 py-4 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <span className="text-[11px] font-mono font-semibold" style={{ color: "var(--accent-color)" }}>{inc.id}</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: is.bg, color: is.text }}>{inc.status}</span>
                <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: ss.bg, color: ss.text }}>{inc.severity}</span>
                <span className="text-[10px] ml-auto" style={{ color: "var(--text-tertiary)" }}>{inc.started}</span>
              </div>
              <div className="text-sm font-medium mb-1" style={{ color: "var(--text-primary)" }}>{inc.title}</div>
              <div className="text-xs" style={{ color: "var(--text-secondary)" }}>{inc.desc}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
