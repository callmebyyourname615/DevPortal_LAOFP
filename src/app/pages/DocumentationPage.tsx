import { useMemo, useState } from "react";
import { Search, BookOpen, ChevronRight, Star, ThumbsUp, ThumbsDown, ArrowLeft, ArrowRight, ExternalLink, RotateCw } from "lucide-react";
import { ERROR_CATALOG, type ErrorEntry } from "./errorCatalog";

const SECTIONS = [
  { id: "getting-started", label: "Getting Started", articles: ["Quick Start Guide", "Authentication Overview", "Environment Setup", "First API Call"] },
  { id: "api-concepts", label: "Core Concepts", articles: ["Idempotency", "Pagination", "Error Handling", "Rate Limits", "Webhooks Overview"] },
  { id: "migration", label: "Migration", articles: ["v1 to v2 Migration Guide", "Deprecated Endpoints", "Version Compatibility"] },
  { id: "error-codes", label: "Error Reference", articles: ["Error Code Catalog", "HTTP Status Codes", "Troubleshooting Guide"] },
  { id: "changelog", label: "Changelog", articles: ["API v2.3 — Jan 2025", "API v2.2 — Nov 2024", "API v2.1 — Sep 2024"] },
  { id: "integration", label: "Integration", articles: ["Integration Checklist", "Go-live Checklist", "Production Readiness"] },
  { id: "faq", label: "FAQ", articles: ["Common Integration Questions", "Security FAQ", "Performance FAQ"] },
];

const GO_LIVE_ITEMS = [
  { label: "Credentials configured", done: true, detail: "OAuth client and API key active" },
  { label: "Certificate registered", done: true, detail: "mTLS cert fingerprint: A1:B2:C3..." },
  { label: "IP allowlist configured", done: false, detail: "Add your production server IPs" },
  { label: "Webhook endpoint verified", done: true, detail: "https://api.bank.com/hooks/transfers" },
  { label: "Signature verification passed", done: true, detail: "HMAC-SHA256 verification confirmed" },
  { label: "Sandbox tests passed", done: true, detail: "16/16 scenarios passed" },
  { label: "Error handling tested", done: true, detail: "4xx and 5xx responses handled" },
  { label: "Retry behavior tested", done: false, detail: "Test exponential backoff logic" },
  { label: "Idempotency tested", done: true, detail: "Duplicate prevention confirmed" },
  { label: "Monitoring configured", done: false, detail: "Set up alerting for error rate > 2%" },
  { label: "Production MFA enabled", done: false, detail: "Required for production changes" },
];

function httpTone(http: number): { fg: string; bg: string } {
  if (http < 300) return { fg: "var(--success)", bg: "var(--success-soft)" };
  if (http < 400) return { fg: "var(--text-secondary)", bg: "var(--bg-control)" };
  if (http < 500) return { fg: "var(--warning)", bg: "var(--warning-soft)" };
  return { fg: "var(--danger)", bg: "var(--danger-soft)" };
}

export function DocumentationPage() {
  const [activeSection, setActiveSection] = useState("getting-started");
  const [activeArticle, setActiveArticle] = useState("Quick Start Guide");
  const [search, setSearch] = useState("");

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Documentation</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Guides, references, error codes, and migration resources</p>
        </div>
        <div className="flex items-center gap-2 px-3 h-9 rounded-lg" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)" }}>
          <Search size={13} style={{ color: "var(--text-tertiary)" }} />
          <input className="bg-transparent text-xs outline-none w-40" placeholder="Search docs..." style={{ color: "var(--text-primary)" }} value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Left sidebar */}
        <div className="xl:w-52 shrink-0">
          <nav className="space-y-0.5 sticky top-6">
            {SECTIONS.map((sec) => (
              <div key={sec.id}>
                <button className="w-full flex items-center gap-2 px-3 h-9 rounded-lg text-xs font-semibold text-left transition-all" style={{
                  color: activeSection === sec.id ? "var(--accent-color)" : "var(--text-secondary)",
                  background: activeSection === sec.id ? "var(--accent-soft)" : "transparent",
                }}
                  onClick={() => { setActiveSection(sec.id); setActiveArticle(sec.articles[0]); }}>
                  {sec.label}
                </button>
              </div>
            ))}
          </nav>
        </div>

        {/* Article list + content */}
        <div className="flex-1 min-w-0 flex flex-col lg:flex-row gap-5">
          {/* Article list */}
          <div className="lg:w-52 shrink-0">
            <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              {(SECTIONS.find((s) => s.id === activeSection)?.articles ?? []).map((art) => (
                <button
                  key={art}
                  className="w-full flex items-center gap-2 px-4 h-10 text-xs font-medium text-left transition-all border-b last:border-0"
                  style={{ borderColor: "var(--divider)", color: activeArticle === art ? "var(--accent-color)" : "var(--text-secondary)", background: activeArticle === art ? "var(--accent-softer)" : "transparent" }}
                  onClick={() => setActiveArticle(art)}
                >
                  <ChevronRight size={12} style={{ color: "var(--text-tertiary)", opacity: activeArticle === art ? 1 : 0 }} />
                  {art}
                </button>
              ))}
            </div>
          </div>

          {/* Article content */}
          <div className="flex-1 min-w-0">
            <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
              <div className="px-6 py-5 border-b" style={{ borderColor: "var(--divider)" }}>
                <h2 className="text-lg font-bold mb-1" style={{ color: "var(--text-primary)" }}>{activeArticle}</h2>
                <div className="flex items-center gap-3 text-[10px]" style={{ color: "var(--text-tertiary)" }}>
                  <span>Updated Jan 15, 2025</span>
                  <span>·</span>
                  <span>5 min read</span>
                </div>
              </div>

              <div className="p-6 space-y-5">
                {activeSection === "error-codes" || activeArticle === "Error Code Catalog" ? (
                  <ErrorCatalogView search={search} />
                ) : activeSection === "integration" || activeArticle.includes("Checklist") ? (
                  <div>
                    <p className="text-sm mb-4" style={{ color: "var(--text-secondary)" }}>Complete all items before going live in Production. Items marked incomplete will block your go-live approval.</p>
                    <div className="space-y-2">
                      {GO_LIVE_ITEMS.map(({ label, done, detail }) => (
                        <div key={label} className="flex items-start gap-3 p-3 rounded-lg" style={{ background: "var(--bg-content)" }}>
                          <div className="w-5 h-5 rounded flex items-center justify-center shrink-0 mt-0.5" style={{ background: done ? "var(--success-soft)" : "var(--border-subtle)", border: `1px solid ${done ? "var(--success-border)" : "var(--border-default)"}` }}>
                            {done && <span style={{ color: "var(--success)", fontSize: 10 }}>✓</span>}
                          </div>
                          <div>
                            <div className="text-xs font-medium" style={{ color: done ? "var(--text-secondary)" : "var(--text-primary)", textDecoration: done ? "line-through" : "none" }}>{label}</div>
                            <div className="text-[10px] mt-0.5" style={{ color: "var(--text-tertiary)" }}>{detail}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
                      This guide covers the essential steps to integrate with the LAOFPS Switching Platform. By the end, you will have authenticated API credentials, made your first successful transfer, and configured webhook delivery.
                    </p>
                    <div className="p-4 rounded-lg" style={{ background: "var(--accent-softer)", border: "1px solid var(--accent-border)" }}>
                      <div className="text-xs font-semibold mb-1" style={{ color: "var(--accent-color)" }}>Prerequisites</div>
                      <ul className="text-xs space-y-1" style={{ color: "var(--text-secondary)" }}>
                        <li>• Approved participant account</li>
                        <li>• Sandbox credentials issued by your integration manager</li>
                        <li>• mTLS certificate uploaded and registered</li>
                      </ul>
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Step 1 — Get an access token</div>
                      <div className="rounded-lg overflow-hidden" style={{ background: "#0A0B0D", border: "1px solid var(--border-subtle)" }}>
                        <pre className="p-4 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: '"JetBrains Mono", Consolas, monospace', lineHeight: 1.65 }}>
{`curl -X POST https://api.sandbox.laofps.la/v2/auth/token \\
  -H "Content-Type: application/json" \\
  -d '{"client_id":"<YOUR_CLIENT_ID>","client_secret":"<SECRET>"}'`}
                        </pre>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Step 2 — Make your first transfer</div>
                      <p className="text-xs" style={{ color: "var(--text-secondary)" }}>Use the access token from Step 1 in the Authorization header of your transfer request.</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Feedback */}
              <div className="flex items-center justify-between px-6 py-4 border-t" style={{ borderColor: "var(--divider)" }}>
                <div className="flex items-center gap-3">
                  <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>Was this helpful?</span>
                  <button className="flex items-center gap-1 px-2.5 h-7 rounded text-[11px]" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}>
                    <ThumbsUp size={11} /> Yes
                  </button>
                  <button className="flex items-center gap-1 px-2.5 h-7 rounded text-[11px]" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}>
                    <ThumbsDown size={11} /> No
                  </button>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-1 text-[11px]" style={{ color: "var(--text-tertiary)" }}><ArrowLeft size={12} /> Previous</button>
                  <button className="flex items-center gap-1 text-[11px]" style={{ color: "var(--accent-color)" }}>Next <ArrowRight size={12} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ErrorCatalogView({ search }: { search: string }) {
  const [category, setCategory] = useState<string>("all");
  const [layer, setLayer] = useState<string>("all");
  const [httpBucket, setHttpBucket] = useState<string>("all");
  const [retryOnly, setRetryOnly] = useState(false);

  const categories = useMemo(() => Array.from(new Set(ERROR_CATALOG.map((e) => e.category))).sort(), []);
  const layers = useMemo(() => Array.from(new Set(ERROR_CATALOG.map((e) => e.layer))).sort(), []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ERROR_CATALOG.filter((e) => {
      if (category !== "all" && e.category !== category) return false;
      if (layer !== "all" && e.layer !== layer) return false;
      if (retryOnly && !e.retryable) return false;
      if (httpBucket !== "all") {
        const b = Number(httpBucket);
        if (Math.floor(e.http / 100) !== b) return false;
      }
      if (q) {
        const hay = `${e.code} ${e.message} ${e.category} ${e.layer} ${e.phase} ${e.httpName}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [search, category, layer, httpBucket, retryOnly]);

  const counts = useMemo(() => {
    const byBucket: Record<string, number> = { "2": 0, "4": 0, "5": 0 };
    let retry = 0;
    for (const e of ERROR_CATALOG) {
      const b = String(Math.floor(e.http / 100));
      if (byBucket[b] !== undefined) byBucket[b] += 1;
      if (e.retryable) retry += 1;
    }
    return { total: ERROR_CATALOG.length, byBucket, retry };
  }, []);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <StatCard label="Total codes" value={counts.total} tone="neutral" />
        <StatCard label="4xx client" value={counts.byBucket["4"]} tone="warning" />
        <StatCard label="5xx server" value={counts.byBucket["5"]} tone="danger" />
        <StatCard label="Retryable" value={counts.retry} tone="success" />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <FilterSelect label="Category" value={category} onChange={setCategory} options={["all", ...categories]} />
        <FilterSelect label="Layer" value={layer} onChange={setLayer} options={["all", ...layers]} />
        <FilterSelect label="HTTP" value={httpBucket} onChange={setHttpBucket} options={["all", "2", "4", "5"]} labelFor={(v) => (v === "all" ? "all" : `${v}xx`)} />
        <button
          onClick={() => setRetryOnly((v) => !v)}
          className="flex items-center gap-1.5 px-3 h-8 rounded-lg text-[11px] font-semibold transition-all"
          style={{
            background: retryOnly ? "var(--accent-soft)" : "var(--bg-control)",
            border: `1px solid ${retryOnly ? "var(--accent-border)" : "var(--border-default)"}`,
            color: retryOnly ? "var(--accent-color)" : "var(--text-secondary)",
          }}
        >
          <RotateCw size={11} /> Retryable only
        </button>
        <div className="ml-auto text-[11px]" style={{ color: "var(--text-tertiary)" }}>
          {filtered.length} of {counts.total}
        </div>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ border: "1px solid var(--border-subtle)" }}>
        <table className="w-full">
          <thead>
            <tr style={{ background: "var(--bg-content)", borderBottom: "1px solid var(--divider)" }}>
              {["Code", "HTTP", "Category", "Layer", "Phase", "Message", ""].map((h) => (
                <th key={h} className="px-3 h-10 text-left text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => <ErrorRow key={e.code} entry={e} />)}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-xs" style={{ color: "var(--text-tertiary)" }}>
                  No error codes match the current filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatCard({ label, value, tone }: { label: string; value: number; tone: "neutral" | "success" | "warning" | "danger" }) {
  const color =
    tone === "success" ? "var(--success)" :
    tone === "warning" ? "var(--warning)" :
    tone === "danger" ? "var(--danger)" :
    "var(--text-primary)";
  const soft =
    tone === "success" ? "var(--success-soft)" :
    tone === "warning" ? "var(--warning-soft)" :
    tone === "danger" ? "var(--danger-soft)" :
    "var(--bg-control)";
  return (
    <div className="rounded-lg px-3 py-2.5" style={{ background: soft, border: "1px solid var(--border-subtle)" }}>
      <div className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: "var(--text-tertiary)" }}>{label}</div>
      <div className="text-lg font-bold mt-0.5" style={{ color }}>{value}</div>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options, labelFor }: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  labelFor?: (v: string) => string;
}) {
  return (
    <label className="flex items-center gap-2 px-2.5 h-8 rounded-lg" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)" }}>
      <span className="text-[10px] uppercase tracking-wider font-semibold" style={{ color: "var(--text-tertiary)" }}>{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-[11px] outline-none font-medium"
        style={{ color: "var(--text-primary)" }}
      >
        {options.map((o) => (
          <option key={o} value={o} style={{ background: "var(--bg-card)" }}>{labelFor ? labelFor(o) : o}</option>
        ))}
      </select>
    </label>
  );
}

function ErrorRow({ entry }: { entry: ErrorEntry }) {
  const tone = httpTone(entry.http);
  return (
    <tr style={{ borderBottom: "1px solid var(--border-subtle)" }} className="hover:bg-[var(--bg-card-hover)]">
      <td className="px-3 py-2.5">
        <code className="text-[11px] font-mono font-semibold" style={{ color: "var(--text-primary)" }}>{entry.code}</code>
      </td>
      <td className="px-3 py-2.5">
        <span className="px-1.5 py-0.5 rounded text-[10px] font-bold" style={{ background: tone.bg, color: tone.fg }}>{entry.http}</span>
      </td>
      <td className="px-3 py-2.5">
        <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-secondary)" }}>{entry.category}</span>
      </td>
      <td className="px-3 py-2.5">
        <span className="px-1.5 py-0.5 rounded text-[10px] font-medium" style={{ background: "var(--accent-softer)", color: "var(--accent-color)", border: "1px solid var(--accent-border)" }}>{entry.layer}</span>
      </td>
      <td className="px-3 py-2.5">
        <span className="text-[10px] font-mono" style={{ color: "var(--text-tertiary)" }}>{entry.phase}</span>
      </td>
      <td className="px-3 py-2.5 text-xs" style={{ color: "var(--text-secondary)" }}>{entry.message}</td>
      <td className="px-3 py-2.5">
        {entry.retryable && (
          <span title="Retryable" className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: "var(--success-soft)", color: "var(--success)", border: "1px solid var(--success-border)" }}>
            <RotateCw size={9} /> retry
          </span>
        )}
      </td>
    </tr>
  );
}
