import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Search, Star, ArrowRight, ChevronRight, BookOpen, Zap, Shield, RefreshCw, QrCode, FileText, Globe, BarChart3, AlertTriangle, Webhook, Lock } from "lucide-react";

const PRODUCTS = [
  { id: "authentication", label: "Authentication", icon: Lock, desc: "OAuth 2.0, token introspection, and session management", endpoints: 6, version: "v2.1" },
  { id: "transfers", label: "Transfers", icon: Zap, desc: "Domestic fund transfers, batch transfers, and status polling", endpoints: 12, version: "v2.3" },
  { id: "qr-payment", label: "QR Payment", icon: QrCode, desc: "Generate, decode, and validate QR codes for payments", endpoints: 8, version: "v2.0" },
  { id: "request-to-pay", label: "Request-to-Pay", icon: RefreshCw, desc: "Initiate, accept, reject, and expire payment requests", endpoints: 9, version: "v1.8" },
  { id: "bill-payment", label: "Bill Payment", icon: FileText, desc: "Bill inquiry, payment, and receipt management", endpoints: 7, version: "v1.5" },
  { id: "vpa", label: "VPA", icon: Shield, desc: "Virtual payment address resolution and registration", endpoints: 5, version: "v1.2" },
  { id: "cross-border", label: "Cross-border", icon: Globe, desc: "FX rates, cross-border transfers, and compliance checks", endpoints: 10, version: "v1.0" },
  { id: "settlement", label: "Settlement", icon: BarChart3, desc: "Settlement cycles, batch results, and reconciliation", endpoints: 8, version: "v2.0" },
  { id: "dispute", label: "Dispute", icon: AlertTriangle, desc: "Raise, respond, and track payment disputes", endpoints: 11, version: "v1.4" },
  { id: "risk-inquiry", label: "Risk Inquiry", icon: Shield, desc: "Real-time risk scores and AML screening", endpoints: 4, version: "v1.1" },
  { id: "reports", label: "Reports", icon: BarChart3, desc: "Generate and retrieve regulatory and operational reports", endpoints: 6, version: "v1.3" },
  { id: "webhooks", label: "Webhooks", icon: Webhook, desc: "Subscribe, test, and manage event delivery endpoints", endpoints: 5, version: "v2.0" },
  { id: "oauth", label: "OAuth", icon: Lock, desc: "Client credentials, authorization code, and token refresh", endpoints: 4, version: "v2.0" },
];

const ENDPOINTS_BY_PRODUCT: Record<string, { method: string; path: string; desc: string; deprecated?: boolean }[]> = {
  transfers: [
    { method: "POST", path: "/v2/transfers", desc: "Initiate a new fund transfer" },
    { method: "GET", path: "/v2/transfers/{id}", desc: "Get transfer status by ID" },
    { method: "GET", path: "/v2/transfers", desc: "List transfers with filters" },
    { method: "POST", path: "/v2/transfers/batch", desc: "Submit a batch of transfers" },
    { method: "GET", path: "/v2/transfers/batch/{id}", desc: "Get batch transfer result" },
    { method: "POST", path: "/v2/transfers/{id}/cancel", desc: "Cancel a pending transfer" },
    { method: "POST", path: "/v2/transfers/{id}/retry", desc: "Retry a failed transfer" },
    { method: "GET", path: "/v2/transfers/{id}/timeline", desc: "Get transfer event timeline" },
    { method: "POST", path: "/v1/transfers", desc: "Legacy transfer initiation", deprecated: true },
  ],
  authentication: [
    { method: "POST", path: "/v2/auth/token", desc: "Exchange credentials for access token" },
    { method: "POST", path: "/v2/auth/token/refresh", desc: "Refresh an access token" },
    { method: "POST", path: "/v2/auth/token/revoke", desc: "Revoke an access or refresh token" },
    { method: "GET", path: "/v2/auth/token/introspect", desc: "Inspect token claims and validity" },
    { method: "GET", path: "/v2/auth/jwks", desc: "Get JSON Web Key Set" },
    { method: "POST", path: "/v2/auth/logout", desc: "Terminate session and invalidate tokens" },
  ],
  "qr-payment": [
    { method: "POST", path: "/v2/qr/generate", desc: "Generate a QR code payload" },
    { method: "POST", path: "/v2/qr/decode", desc: "Decode and parse a QR code" },
    { method: "POST", path: "/v2/qr/validate", desc: "Validate QR code integrity" },
    { method: "POST", path: "/v2/qr/pay", desc: "Execute payment from QR code" },
    { method: "GET", path: "/v2/qr/{id}", desc: "Get QR code details" },
    { method: "POST", path: "/v2/qr/{id}/expire", desc: "Expire a QR code before TTL" },
    { method: "GET", path: "/v2/qr/{id}/status", desc: "Poll QR payment status" },
    { method: "POST", path: "/v2/qr/static/generate", desc: "Generate a static merchant QR" },
  ],
};

const METHOD_COLORS: Record<string, { bg: string; text: string }> = {
  GET: { bg: "rgba(125,167,255,0.12)", text: "#7DA7FF" },
  POST: { bg: "rgba(57,200,98,0.12)", text: "#39C862" },
  PUT: { bg: "rgba(240,138,21,0.13)", text: "#F08A15" },
  PATCH: { bg: "rgba(248,117,0,0.10)", text: "#F87500" },
  DELETE: { bg: "rgba(244,94,83,0.12)", text: "#F45E53" },
};

const MethodBadge = ({ method }: { method: string }) => {
  const colors = METHOD_COLORS[method] ?? { bg: "rgba(255,255,255,0.08)", text: "#A5A6AA" };
  return (
    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold font-mono w-12 justify-center" style={{ background: colors.bg, color: colors.text }}>
      {method}
    </span>
  );
};

export function ApiCatalogPage() {
  const { product } = useParams<{ product: string }>();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [starred, setStarred] = useState<Set<string>>(new Set(["transfers", "authentication"]));

  const selected = product ? PRODUCTS.find((p) => p.id === product) : null;
  const endpoints = selected ? (ENDPOINTS_BY_PRODUCT[selected.id] ?? []) : [];

  const filtered = PRODUCTS.filter((p) =>
    !search || p.label.toLowerCase().includes(search.toLowerCase()) || p.desc.toLowerCase().includes(search.toLowerCase())
  );

  if (selected) {
    return (
      <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs mb-6" style={{ color: "var(--text-tertiary)" }}>
          <button onClick={() => navigate("/api-catalog")} style={{ color: "var(--accent-color)" }}>API Catalog</button>
          <ChevronRight size={13} />
          <span style={{ color: "var(--text-primary)" }}>{selected.label}</span>
        </div>

        <div className="flex items-start gap-4 mb-6">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0" style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)" }}>
            <selected.icon size={20} style={{ color: "var(--accent-color)" }} strokeWidth={1.7} />
          </div>
          <div>
            <h1 className="text-xl font-bold" style={{ color: "var(--text-primary)" }}>{selected.label} API</h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--text-secondary)" }}>{selected.desc}</p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded" style={{ background: "var(--info-soft)", color: "var(--info)" }}>Latest: {selected.version}</span>
              <span className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>{selected.endpoints} endpoints</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
          <div className="px-5 border-b" style={{ height: "52px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
            <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Endpoints</span>
            <span className="ml-2 text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: "var(--border-subtle)", color: "var(--text-tertiary)" }}>{endpoints.length}</span>
          </div>
          <div>
            {endpoints.map((ep, i) => (
              <div
                key={i}
                className="flex items-center gap-4 px-5 border-b last:border-0 cursor-pointer transition-all"
                style={{ height: "56px", borderColor: "var(--divider)" }}
                onClick={() => navigate(`/api-catalog/${selected.id}/${ep.path.replace(/\//g, "-").replace(/[{}]/g, "").slice(1)}`)}
              >
                <MethodBadge method={ep.method} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-medium" style={{ color: "var(--text-primary)" }}>{ep.path}</span>
                    {ep.deprecated && <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded" style={{ background: "var(--danger-soft)", color: "var(--danger)" }}>DEPRECATED</span>}
                  </div>
                  <div className="text-[11px] mt-0.5" style={{ color: "var(--text-tertiary)" }}>{ep.desc}</div>
                </div>
                <ArrowRight size={14} style={{ color: "var(--text-tertiary)", flex: "0 0 auto" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>API Catalog</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Browse all APIs, endpoints, schemas, and code examples</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-2 px-3 h-9 rounded-lg" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)" }}>
            <Search size={13} style={{ color: "var(--text-tertiary)" }} />
            <input
              className="bg-transparent text-xs outline-none w-40"
              placeholder="Search APIs..."
              style={{ color: "var(--text-primary)" }}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Favorites */}
      {starred.size > 0 && !search && (
        <div className="mb-6">
          <h2 className="text-[11px] font-semibold uppercase tracking-wider mb-3" style={{ color: "var(--text-tertiary)" }}>Favorites</h2>
          <div className="flex flex-wrap gap-2">
            {PRODUCTS.filter((p) => starred.has(p.id)).map((p) => (
              <button key={p.id} className="flex items-center gap-2 px-3 h-8 rounded-lg text-xs font-medium" style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)", color: "var(--accent-color)" }}
                onClick={() => navigate(`/api-catalog/${p.id}`)}>
                <p.icon size={13} /> {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="group relative p-5 rounded-xl cursor-pointer transition-all"
            style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-card)" }}
            onClick={() => navigate(`/api-catalog/${p.id}`)}
          >
            <button
              className="absolute top-4 right-4 p-1 rounded"
              onClick={(e) => { e.stopPropagation(); setStarred((s) => { const n = new Set(s); n.has(p.id) ? n.delete(p.id) : n.add(p.id); return n; }); }}
            >
              <Star size={14} style={{ color: starred.has(p.id) ? "var(--accent-color)" : "var(--text-tertiary)", fill: starred.has(p.id) ? "var(--accent-color)" : "none" }} />
            </button>
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg" style={{ background: "var(--accent-softer)", border: "1px solid var(--accent-border)" }}>
                <p.icon size={17} style={{ color: "var(--accent-color)" }} strokeWidth={1.7} />
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{p.label}</div>
                <div className="text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>{p.endpoints} endpoints · {p.version}</div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "var(--text-secondary)" }}>{p.desc}</p>
            <div className="flex items-center gap-1 mt-4 text-[11px] font-semibold" style={{ color: "var(--accent-color)" }}>
              View endpoints <ArrowRight size={12} />
            </div>
          </div>
        ))}
      </div>

      {/* Changelog notice */}
      <div className="mt-6 flex items-center gap-3 p-4 rounded-xl" style={{ background: "var(--info-soft)", border: "1px solid rgba(125,167,255,0.18)" }}>
        <BookOpen size={16} style={{ color: "var(--info)", flex: "0 0 auto" }} />
        <div className="flex-1">
          <span className="text-xs font-medium" style={{ color: "var(--text-primary)" }}>API v2.3 released · Transfers API adds batch retry and idempotency improvements.</span>
          <button className="ml-2 text-[11px] font-semibold" style={{ color: "var(--info)" }}>View changelog →</button>
        </div>
      </div>
    </div>
  );
}
