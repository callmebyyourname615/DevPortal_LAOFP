import { useNavigate } from "react-router";
import {
  Activity, Zap, TrendingUp, TrendingDown, AlertTriangle, CheckCircle,
  ArrowRight, RefreshCw, Clock, Shield, Webhook, Key, Terminal,
  BarChart3, AlertCircle, ExternalLink, Cpu,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line,
} from "recharts";

const reqData = [
  { t: "00:00", req: 1200, err: 18 }, { t: "02:00", req: 980, err: 12 },
  { t: "04:00", req: 720, err: 9 }, { t: "06:00", req: 890, err: 11 },
  { t: "08:00", req: 2100, err: 34 }, { t: "10:00", req: 3400, err: 45 },
  { t: "12:00", req: 4200, err: 52 }, { t: "14:00", req: 3800, err: 41 },
  { t: "16:00", req: 4100, err: 38 }, { t: "18:00", req: 3200, err: 29 },
  { t: "20:00", req: 2400, err: 22 }, { t: "22:00", req: 1600, err: 15 },
];

const latencyData = [
  { t: "Mon", p50: 38, p95: 142, p99: 380 },
  { t: "Tue", p50: 42, p95: 158, p99: 410 },
  { t: "Wed", p50: 35, p95: 128, p99: 320 },
  { t: "Thu", p50: 48, p95: 172, p99: 480 },
  { t: "Fri", p50: 44, p95: 165, p99: 445 },
  { t: "Sat", p50: 31, p95: 110, p99: 280 },
  { t: "Sun", p50: 28, p95: 98, p99: 240 },
];

const productData = [
  { name: "Transfers", calls: 42000 },
  { name: "QR Pay", calls: 28000 },
  { name: "Auth", calls: 19000 },
  { name: "RTP", calls: 12000 },
  { name: "Bill Pay", calls: 8500 },
  { name: "VPA", calls: 6200 },
];

const recentErrors = [
  { id: "CID-8472", endpoint: "POST /v2/transfers", status: 422, error: "INVALID_AMOUNT", time: "2 min ago", env: "Production" },
  { id: "CID-8451", endpoint: "GET /v2/accounts/{id}", status: 401, error: "TOKEN_EXPIRED", time: "8 min ago", env: "Production" },
  { id: "CID-8388", endpoint: "POST /v2/qr/generate", status: 429, error: "RATE_LIMIT_EXCEEDED", time: "15 min ago", env: "UAT" },
  { id: "CID-8201", endpoint: "POST /v2/webhooks/test", status: 504, error: "GATEWAY_TIMEOUT", time: "31 min ago", env: "Sandbox" },
];

const StatusBadge = ({ status }: { status: number }) => {
  const color = status < 300 ? "var(--success)" : status < 400 ? "var(--info)" : status < 500 ? "var(--warning)" : "var(--danger)";
  const bg = status < 300 ? "var(--success-soft)" : status < 400 ? "var(--info-soft)" : status < 500 ? "var(--warning-soft)" : "var(--danger-soft)";
  return (
    <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ color, background: bg }}>{status}</span>
  );
};

const KpiCard = ({ label, value, sub, delta, icon: Icon, accent }: {
  label: string; value: string; sub?: string; delta?: { v: string; up: boolean };
  icon: React.ElementType; accent?: boolean;
}) => (
  <div className="relative p-5 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-card)", minHeight: "110px" }}>
    <div className="absolute top-4 right-4 opacity-80">
      <Icon size={22} style={{ color: "var(--accent-color)" }} strokeWidth={1.6} />
    </div>
    <div className="text-[11px] font-medium mb-2.5" style={{ color: "var(--text-secondary)" }}>{label}</div>
    <div className="text-3xl font-bold tracking-tight leading-none" style={{ color: accent ? "var(--accent-color)" : "var(--text-primary)" }}>{value}</div>
    {delta && (
      <div className="flex items-center gap-1 mt-2 text-[11px] font-medium" style={{ color: delta.up ? "var(--success)" : "var(--danger)" }}>
        {delta.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
        {delta.v}
      </div>
    )}
    {sub && <div className="mt-1.5 text-[10px]" style={{ color: "var(--text-tertiary)" }}>{sub}</div>}
  </div>
);

const Card = ({ title, action, children, className = "" }: { title: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) => (
  <div className={`rounded-xl ${className}`} style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-card)" }}>
    <div className="flex items-center justify-between px-5 border-b" style={{ height: "52px", borderColor: "var(--divider)" }}>
      <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{title}</span>
      {action}
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg px-3 py-2 text-xs" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-default)", boxShadow: "var(--shadow-dropdown)" }}>
      <div className="font-semibold mb-1" style={{ color: "var(--text-primary)" }}>{label}</div>
      {payload.map((p: any) => (
        <div key={p.name} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span style={{ color: "var(--text-secondary)" }}>{p.name}: </span>
          <span style={{ color: "var(--text-primary)" }}>{typeof p.value === "number" ? p.value.toLocaleString() : p.value}</span>
        </div>
      ))}
    </div>
  );
};

export function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      {/* Header */}
      <div className="flex items-start justify-between gap-6 mb-7">
        <div>
          <h1 className="text-2xl font-bold leading-tight" style={{ color: "var(--text-primary)" }}>Developer Dashboard</h1>
          <p className="mt-1 text-sm" style={{ color: "var(--text-secondary)" }}>
            Real-time API metrics and integration health — <span style={{ color: "var(--accent-color)" }}>Sandbox</span>
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-medium transition-all" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}>
            <RefreshCw size={13} /> Refresh
          </button>
          <button className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-semibold" style={{ background: "var(--accent-color)", color: "#0B0C0E" }}>
            <Terminal size={13} /> API Explorer
          </button>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
        <KpiCard label="API Requests (24h)" value="284,291" delta={{ v: "+12.4% vs yesterday", up: true }} icon={BarChart3} />
        <KpiCard label="Error Rate" value="1.2%" delta={{ v: "-0.3% vs yesterday", up: true }} icon={AlertCircle} />
        <KpiCard label="Avg Latency" value="42ms" sub="P95: 158ms · P99: 420ms" icon={Zap} accent />
        <KpiCard label="Rate Limit Used" value="68%" sub="Resets in 14 min" delta={{ v: "+8% vs last hour", up: false }} icon={Cpu} />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-5">
        <KpiCard label="Active Credentials" value="3" sub="2 OAuth · 1 API Key" icon={Key} />
        <KpiCard label="Certificates" value="2" sub="Expire in 47 days" icon={Shield} />
        <KpiCard label="Webhook Endpoints" value="4" sub="1 failure in 24h" icon={Webhook} />
        <KpiCard label="Sandbox Status" value="Live" sub="All scenarios ready" icon={Activity} accent />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 mb-5">
        <div className="lg:col-span-2">
          <Card title="Request Volume & Errors" action={
            <span className="text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>Last 24 hours</span>
          }>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={reqData}>
                <defs>
                  <linearGradient id="reqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F87500" stopOpacity={0.38} />
                    <stop offset="100%" stopColor="#F87500" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="errGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F45E53" stopOpacity={0.32} />
                    <stop offset="100%" stopColor="#F45E53" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.045)" />
                <XAxis dataKey="t" tick={{ fill: "#74767C", fontSize: 10 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: "#74767C", fontSize: 10 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="req" name="Requests" stroke="#F87500" strokeWidth={2} fill="url(#reqGrad)" />
                <Area type="monotone" dataKey="err" name="Errors" stroke="#F45E53" strokeWidth={1.5} fill="url(#errGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </div>
        <Card title="API Usage by Product">
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={productData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.045)" horizontal={false} />
              <XAxis type="number" tick={{ fill: "#74767C", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: "#A5A6AA", fontSize: 11 }} axisLine={false} tickLine={false} width={60} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="calls" name="Calls" fill="#F87500" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Latency + Recent Errors */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 mb-5">
        <Card title="Latency Trend" action={
          <span className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>Last 7 days</span>
        }>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={latencyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.045)" />
              <XAxis dataKey="t" tick={{ fill: "#74767C", fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#74767C", fontSize: 10 }} axisLine={false} tickLine={false} unit="ms" />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="p50" name="P50" stroke="#F87500" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="p95" name="P95" stroke="#F08A15" strokeWidth={1.5} dot={false} strokeDasharray="4 2" />
              <Line type="monotone" dataKey="p99" name="P99" stroke="#F45E53" strokeWidth={1.5} dot={false} strokeDasharray="2 2" />
            </LineChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-4 mt-3">
            {[{ label: "P50", val: "42ms", col: "#F87500" }, { label: "P95", val: "158ms", col: "#F08A15" }, { label: "P99", val: "420ms", col: "#F45E53" }].map(({ label, val, col }) => (
              <div key={label} className="flex items-center gap-1.5 text-xs">
                <span className="w-2.5 h-0.5 rounded" style={{ background: col, display: "inline-block" }} />
                <span style={{ color: "var(--text-tertiary)" }}>{label}</span>
                <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{val}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Recent API Errors" action={
          <button className="flex items-center gap-1 text-[11px] font-semibold" style={{ color: "var(--accent-color)" }} onClick={() => navigate("/logs")}>
            View all <ArrowRight size={12} />
          </button>
        }>
          <div className="space-y-2">
            {recentErrors.map((e) => (
              <div key={e.id} className="flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all" style={{ background: "var(--bg-content)" }}
                onClick={() => navigate(`/logs/${e.id}`)}>
                <AlertTriangle size={14} style={{ color: "var(--danger)", flex: "0 0 auto" }} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-mono font-medium truncate" style={{ color: "var(--text-primary)" }}>{e.endpoint}</span>
                    <StatusBadge status={e.status} />
                  </div>
                  <div className="flex items-center gap-2 text-[10px]" style={{ color: "var(--text-tertiary)" }}>
                    <span className="font-mono">{e.error}</span>
                    <span>·</span>
                    <span>{e.id}</span>
                    <span>·</span>
                    <span>{e.time}</span>
                  </div>
                </div>
                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded shrink-0" style={{
                  color: e.env === "Production" ? "var(--danger)" : e.env === "UAT" ? "var(--warning)" : "var(--info)",
                  background: e.env === "Production" ? "var(--danger-soft)" : e.env === "UAT" ? "var(--warning-soft)" : "var(--info-soft)",
                }}>{e.env}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Integration activity + Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        <div className="lg:col-span-2">
          <Card title="Recent Integration Activity">
            <div className="space-y-1">
              {[
                { icon: CheckCircle, color: "var(--success)", msg: "Webhook endpoint verified", detail: "https://api.bank.com/hooks/transfers", time: "5 min ago" },
                { icon: Key, color: "var(--accent-color)", msg: "API key rotated", detail: "key_prod_••••••••3f2a", time: "2h ago" },
                { icon: Shield, color: "var(--info)", msg: "mTLS certificate uploaded", detail: "cert-prod-2025.pem · expires 2026-12-31", time: "1d ago" },
                { icon: Terminal, color: "var(--accent-color)", msg: "Sandbox test ran", detail: "Scenario: Successful Transfer", time: "1d ago" },
                { icon: Activity, color: "var(--success)", msg: "Go-live checklist completed", detail: "Production environment approved", time: "3d ago" },
              ].map(({ icon: Icon, color, msg, detail, time }, i) => (
                <div key={i} className="flex items-start gap-3 py-2.5 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
                  <div className="mt-0.5 flex items-center justify-center w-6 h-6 rounded-full shrink-0" style={{ background: `${color}18` }}>
                    <Icon size={12} style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>{msg}</div>
                    <div className="text-[10px] truncate mt-0.5 font-mono" style={{ color: "var(--text-tertiary)" }}>{detail}</div>
                  </div>
                  <span className="text-[10px] shrink-0 mt-0.5" style={{ color: "var(--text-tertiary)" }}>{time}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-3.5">
          <Card title="System Alerts">
            <div className="space-y-2">
              {[
                { type: "warning", msg: "Certificate expiring in 47 days", cta: "Rotate now" },
                { type: "info", msg: "API v1.4 deprecated on 2025-06-01", cta: "Migration guide" },
                { type: "success", msg: "All webhook deliveries healthy", cta: null },
              ].map(({ type, msg, cta }, i) => {
                const col = type === "warning" ? "var(--warning)" : type === "info" ? "var(--info)" : "var(--success)";
                const bg = type === "warning" ? "var(--warning-soft)" : type === "info" ? "var(--info-soft)" : "var(--success-soft)";
                return (
                  <div key={i} className="flex items-start gap-2.5 p-2.5 rounded-lg" style={{ background: bg, border: `1px solid ${col}22` }}>
                    <AlertTriangle size={13} style={{ color: col, flex: "0 0 auto", marginTop: 1 }} />
                    <div className="flex-1">
                      <div className="text-xs" style={{ color: "var(--text-primary)" }}>{msg}</div>
                      {cta && <button className="text-[10px] font-semibold flex items-center gap-1 mt-1" style={{ color: col }}>{cta} <ExternalLink size={10} /></button>}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          <Card title="Go-live Checklist">
            <div className="space-y-1.5">
              {[
                { label: "Credentials configured", done: true },
                { label: "Certificate registered", done: true },
                { label: "Webhook endpoint verified", done: true },
                { label: "Sandbox tests passed", done: true },
                { label: "IP allowlist configured", done: false },
                { label: "Production MFA enabled", done: false },
              ].map(({ label, done }) => (
                <div key={label} className="flex items-center gap-2.5 py-1">
                  <div className={`w-4 h-4 rounded flex items-center justify-center shrink-0`} style={{ background: done ? "var(--success-soft)" : "var(--bg-content)", border: `1px solid ${done ? "var(--success-border)" : "var(--border-default)"}` }}>
                    {done && <CheckCircle size={10} style={{ color: "var(--success)" }} />}
                  </div>
                  <span className="text-xs" style={{ color: done ? "var(--text-secondary)" : "var(--text-tertiary)", textDecoration: done ? "line-through" : "none" }}>{label}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--divider)" }}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>Progress</span>
                <span className="text-[10px] font-semibold" style={{ color: "var(--accent-color)" }}>4 / 6</span>
              </div>
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "var(--border-subtle)" }}>
                <div className="h-full rounded-full" style={{ width: "66%", background: "var(--accent-color)" }} />
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
