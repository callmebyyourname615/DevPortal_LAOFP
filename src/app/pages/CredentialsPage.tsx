import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Key, Shield, Lock, Plus, Eye, EyeOff, Copy, RotateCcw, Trash2, AlertTriangle, CheckCircle, Clock, ChevronRight } from "lucide-react";
import { useLiveApiKeys } from "../services/liveCredentials";

const TABS = [
  { path: "/credentials", label: "Overview", icon: Key },
  { path: "/credentials/oauth", label: "OAuth Clients", icon: Lock },
  { path: "/credentials/api-keys", label: "API Keys", icon: Key },
  { path: "/credentials/certificates", label: "Certificates", icon: Shield },
];

const OAUTH_CLIENTS = [
  { id: "cl_prod_alpha", name: "Production App Alpha", env: "Production", status: "Active", scopes: ["transfers:write", "accounts:read", "webhooks:read"], lastUsed: "2 min ago", created: "2024-08-15" },
  { id: "cl_sandbox_dev", name: "Sandbox Dev Client", env: "Sandbox", status: "Active", scopes: ["*"], lastUsed: "12 min ago", created: "2024-11-20" },
  { id: "cl_uat_test", name: "UAT Integration Test", env: "UAT", status: "Active", scopes: ["transfers:write", "accounts:read"], lastUsed: "1 day ago", created: "2024-12-01" },
];

const API_KEYS = [
  { id: "key_prod_3f2a", name: "Production Primary", env: "Production", status: "Active", lastUsed: "5 min ago", expiresAt: "Never", masked: "key_prod_••••••••3f2a" },
  { id: "key_sandbox_8c1b", name: "Sandbox Testing", env: "Sandbox", status: "Active", lastUsed: "20 min ago", expiresAt: "Never", masked: "key_sandbox_••••8c1b" },
  { id: "key_uat_7a9e", name: "UAT Validation", env: "UAT", status: "Revoked", lastUsed: "30 days ago", expiresAt: "Revoked", masked: "key_uat_••••••••7a9e" },
];

const CERTS = [
  { id: "cert-prod-2025", name: "Production mTLS Certificate", env: "Production", status: "Active", expiry: "2026-12-31", daysLeft: 350, fingerprint: "A1:B2:C3:D4:E5:F6:..." },
  { id: "cert-sandbox-2025", name: "Sandbox Certificate", env: "Sandbox", status: "Active", expiry: "2025-11-15", daysLeft: 47, fingerprint: "11:22:33:44:55:66:..." },
];

const EnvBadge = ({ env }: { env: string }) => {
  const col = env === "Production" ? { bg: "var(--danger-soft)", text: "var(--danger)" } : env === "UAT" ? { bg: "var(--warning-soft)", text: "var(--warning)" } : { bg: "var(--info-soft)", text: "var(--info)" };
  return <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: col.bg, color: col.text }}>{env}</span>;
};

const MaskedField = ({ value }: { value: string }) => {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex items-center gap-2">
      <code className="text-xs font-mono" style={{ color: "var(--text-secondary)" }}>{show ? value.replace(/••+/g, "REVEALED_SECRET") : value}</code>
      <button onClick={() => setShow(!show)} className="p-0.5">
        {show ? <EyeOff size={12} style={{ color: "var(--text-tertiary)" }} /> : <Eye size={12} style={{ color: "var(--text-tertiary)" }} />}
      </button>
      <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1500); navigator.clipboard.writeText(value).catch(() => {}); }} className="p-0.5">
        {copied ? <CheckCircle size={12} style={{ color: "var(--success)" }} /> : <Copy size={12} style={{ color: "var(--text-tertiary)" }} />}
      </button>
    </div>
  );
};

export function CredentialsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [confirm, setConfirm] = useState<{ action: string; id: string } | null>(null);
  const apiKeys = useLiveApiKeys();

  const activeTab = TABS.find((t) => location.pathname === t.path) ?? TABS[0];
  const visibleApiKeys = apiKeys.data.length ? apiKeys.data : API_KEYS;

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Credentials</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Manage OAuth clients, API keys, and mTLS certificates</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-semibold" style={{ background: "var(--accent-color)", color: "#0B0C0E" }}>
            <Plus size={13} /> New Credential
          </button>
        </div>
      </div>

      {/* Security notice */}
      <div className="flex items-center gap-3 mb-5 p-3 rounded-lg" style={{ background: "var(--warning-soft)", border: "1px solid var(--warning-border)" }}>
        <Shield size={14} style={{ color: "var(--warning)", flex: "0 0 auto" }} />
        <span className="text-xs" style={{ color: "var(--text-secondary)" }}>
          <strong style={{ color: "var(--text-primary)" }}>Security policy:</strong> Private keys and full secrets are never displayed. Rotate credentials immediately if you suspect compromise. MFA is required for Production changes.
        </span>
      </div>

      {/* Tabs */}
      <div className="flex gap-0 border-b mb-6" style={{ borderColor: "var(--border-subtle)" }}>
        {TABS.map(({ path, label, icon: Icon }) => {
          const active = location.pathname === path;
          return (
            <button key={path} className="flex items-center gap-2 px-4 h-11 text-sm font-medium transition-all" style={{
              color: active ? "var(--accent-color)" : "var(--text-tertiary)",
              borderBottom: active ? "2px solid var(--accent-color)" : "2px solid transparent",
            }} onClick={() => navigate(path)}>
              <Icon size={14} /> {label}
            </button>
          );
        })}
      </div>

      {/* Confirmation modal */}
      {confirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center" style={{ background: "rgba(0,0,0,0.72)" }}>
          <div className="w-full max-w-sm mx-4 p-6 rounded-2xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)" }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "var(--danger-soft)" }}>
                <AlertTriangle size={18} style={{ color: "var(--danger)" }} />
              </div>
              <div>
                <div className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Confirm {confirm.action}</div>
                <div className="text-xs mt-0.5" style={{ color: "var(--text-tertiary)" }}>This action cannot be undone</div>
              </div>
            </div>
            <p className="text-xs mb-5" style={{ color: "var(--text-secondary)" }}>
              {confirm.action === "Revoke" ? "Revoking this credential will immediately invalidate all active sessions using it." : "Rotating will generate a new secret. Update your integration before the old secret expires."}
            </p>
            <div className="flex gap-3">
              <button className="flex-1 h-9 rounded-lg text-xs font-medium" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
                onClick={() => setConfirm(null)}>Cancel</button>
              <button className="flex-1 h-9 rounded-lg text-xs font-semibold" style={{ background: "var(--danger)", color: "#fff" }}
                onClick={() => setConfirm(null)}>Confirm {confirm.action}</button>
            </div>
          </div>
        </div>
      )}

      {/* Content based on tab */}
      {(location.pathname === "/credentials" || location.pathname === "/credentials/oauth") && (
        <div>
          {location.pathname === "/credentials" && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {[
                { icon: Lock, label: "OAuth Clients", val: "3", sub: "All active", col: "var(--accent-color)" },
                { icon: Key, label: "API Keys", val: String(visibleApiKeys.length), sub: apiKeys.error ? "Live unavailable" : apiKeys.loading ? "Loading" : "Live", col: "var(--info)" },
                { icon: Shield, label: "Certificates", val: "2", sub: "1 expiring soon", col: "var(--warning)" },
              ].map(({ icon: Icon, label, val, sub, col }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0" style={{ background: `${col}18` }}>
                    <Icon size={18} style={{ color: col }} strokeWidth={1.7} />
                  </div>
                  <div>
                    <div className="text-xs font-medium" style={{ color: "var(--text-secondary)" }}>{label}</div>
                    <div className="text-xl font-bold mt-0.5" style={{ color: "var(--text-primary)" }}>{val}</div>
                    <div className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>{sub}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <h2 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>OAuth Clients</h2>
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            {OAUTH_CLIENTS.map((c, i) => (
              <div key={c.id} className="flex flex-wrap items-center gap-4 px-5 py-4 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="flex items-center justify-center w-9 h-9 rounded-lg shrink-0" style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)" }}>
                    <Lock size={15} style={{ color: "var(--accent-color)" }} strokeWidth={1.7} />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{c.name}</span>
                      <EnvBadge env={c.env} />
                    </div>
                    <div className="text-[10px] font-mono mt-0.5" style={{ color: "var(--text-tertiary)" }}>{c.id}</div>
                  </div>
                </div>
                <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>Last used: <span style={{ color: "var(--text-secondary)" }}>{c.lastUsed}</span></div>
                <span className="flex items-center gap-1 text-[10px] font-medium" style={{ color: "var(--success)" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--success)", display: "inline-block" }} />{c.status}
                </span>
                <div className="flex items-center gap-2">
                  <button className="px-2.5 h-7 rounded text-[10px] font-semibold" style={{ background: "var(--warning-soft)", color: "var(--warning)", border: "1px solid var(--warning-border)" }}
                    onClick={() => setConfirm({ action: "Rotate", id: c.id })}>
                    <RotateCcw size={11} className="inline mr-1" />Rotate
                  </button>
                  <button className="px-2.5 h-7 rounded text-[10px] font-semibold" style={{ background: "var(--danger-soft)", color: "var(--danger)" }}
                    onClick={() => setConfirm({ action: "Revoke", id: c.id })}>
                    Revoke
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {location.pathname === "/credentials/api-keys" && (
        <div>
          <h2 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>API Keys</h2>
          {apiKeys.error && (
            <div className="mb-3 text-xs rounded-lg px-3 py-2" style={{ background: "var(--warning-soft)", border: "1px solid var(--warning-border)", color: "var(--text-secondary)" }}>
              Live API keys unavailable: {apiKeys.error}
            </div>
          )}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            {visibleApiKeys.map((k) => (
              <div key={k.id} className="px-5 py-4 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
                <div className="flex flex-wrap items-center gap-4 mb-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{k.name}</span>
                      <EnvBadge env={k.env} />
                      <span className="text-[10px] font-medium" style={{ color: k.status === "Active" ? "var(--success)" : "var(--danger)" }}>● {k.status}</span>
                    </div>
                    <MaskedField value={k.masked} />
                  </div>
                  <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>Expires: <span style={{ color: "var(--text-secondary)" }}>{k.expiresAt}</span></div>
                  <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>Last used: <span style={{ color: "var(--text-secondary)" }}>{k.lastUsed}</span></div>
                  {k.status === "Active" && (
                    <div className="flex items-center gap-2">
                      <button className="px-2.5 h-7 rounded text-[10px] font-semibold" style={{ background: "var(--warning-soft)", color: "var(--warning)", border: "1px solid var(--warning-border)" }}
                        onClick={() => setConfirm({ action: "Rotate", id: k.id })}>
                        <RotateCcw size={11} className="inline mr-1" />Rotate
                      </button>
                      <button className="px-2.5 h-7 rounded text-[10px] font-semibold" style={{ background: "var(--danger-soft)", color: "var(--danger)" }}
                        onClick={() => setConfirm({ action: "Revoke", id: k.id })}>
                        Revoke
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {location.pathname === "/credentials/certificates" && (
        <div>
          <h2 className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>mTLS Certificates</h2>
          <div className="space-y-3">
            {CERTS.map((c) => {
              const isExpiringSoon = c.daysLeft < 60;
              return (
                <div key={c.id} className="p-5 rounded-xl" style={{ background: "var(--bg-card)", border: `1px solid ${isExpiringSoon ? "rgba(240,138,21,0.30)" : "var(--border-subtle)"}` }}>
                  <div className="flex flex-wrap items-start gap-4">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0" style={{ background: isExpiringSoon ? "var(--warning-soft)" : "var(--success-soft)" }}>
                        <Shield size={18} style={{ color: isExpiringSoon ? "var(--warning)" : "var(--success)" }} strokeWidth={1.7} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>{c.name}</span>
                          <EnvBadge env={c.env} />
                        </div>
                        <div className="text-[10px] font-mono" style={{ color: "var(--text-tertiary)" }}>Fingerprint: {c.fingerprint}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs" style={{ color: "var(--text-tertiary)" }}>Expires</div>
                      <div className="text-sm font-semibold" style={{ color: isExpiringSoon ? "var(--warning)" : "var(--text-primary)" }}>{c.expiry}</div>
                      <div className="text-[10px]" style={{ color: isExpiringSoon ? "var(--warning)" : "var(--text-tertiary)" }}>{c.daysLeft} days remaining</div>
                    </div>
                  </div>
                  {isExpiringSoon && (
                    <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: "1px solid var(--divider)" }}>
                      <AlertTriangle size={13} style={{ color: "var(--warning)" }} />
                      <span className="text-xs" style={{ color: "var(--warning)" }}>Certificate expiring in {c.daysLeft} days. Upload a new certificate to avoid service interruption.</span>
                      <button className="ml-auto px-3 h-7 rounded text-[11px] font-semibold shrink-0" style={{ background: "var(--warning-soft)", color: "var(--warning)", border: "1px solid var(--warning-border)" }}>
                        Upload New
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button className="mt-4 flex items-center gap-2 px-4 h-9 rounded-lg text-xs font-medium" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)", color: "var(--text-secondary)" }}>
            <Plus size={13} /> Upload Certificate
          </button>
        </div>
      )}
    </div>
  );
}
