import { useState } from "react";
import { LifeBuoy, Plus, MessageCircle, Clock, CheckCircle, AlertTriangle, ChevronRight, X } from "lucide-react";

const TICKETS = [
  { id: "SUP-1042", subject: "mTLS certificate verification failing in UAT", status: "Open", priority: "High", created: "2025-01-15", updated: "2 hours ago" },
  { id: "SUP-1038", subject: "Webhook delivery timeout — rate limit config query", status: "In Progress", priority: "Medium", created: "2025-01-13", updated: "1 day ago" },
  { id: "SUP-1021", subject: "Request for API v2 migration assistance", status: "Resolved", priority: "Low", created: "2025-01-08", updated: "5 days ago" },
  { id: "SUP-1005", subject: "Rate limit threshold increase request", status: "Resolved", priority: "Medium", created: "2024-12-20", updated: "12 days ago" },
];

const STATUS_STYLES: Record<string, { bg: string; text: string }> = {
  Open: { bg: "var(--danger-soft)", text: "var(--danger)" },
  "In Progress": { bg: "var(--warning-soft)", text: "var(--warning)" },
  Resolved: { bg: "var(--success-soft)", text: "var(--success)" },
};

const PRIORITY_STYLES: Record<string, { text: string }> = {
  High: { text: "var(--danger)" },
  Medium: { text: "var(--warning)" },
  Low: { text: "var(--text-tertiary)" },
};

export function SupportPage() {
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("API Integration");
  const [priority, setPriority] = useState("Medium");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const submit = () => {
    if (!subject || !message) return;
    setSubmitted(true);
    setTimeout(() => { setShowForm(false); setSubmitted(false); setSubject(""); setMessage(""); }, 2000);
  };

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--text-primary)" }}>Support</h1>
          <p className="text-sm mt-1" style={{ color: "var(--text-secondary)" }}>Technical integration support tickets and incident history</p>
        </div>
        <button className="flex items-center gap-1.5 px-3 h-9 rounded-lg text-xs font-semibold" style={{ background: "var(--accent-color)", color: "#0B0C0E" }}
          onClick={() => setShowForm(true)}>
          <Plus size={13} /> New Ticket
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 mb-6">
        {[
          { label: "Open", val: "1", icon: AlertTriangle, col: "var(--danger)" },
          { label: "In Progress", val: "1", icon: Clock, col: "var(--warning)" },
          { label: "Resolved", val: "2", icon: CheckCircle, col: "var(--success)" },
          { label: "Response SLA", val: "4h", icon: MessageCircle, col: "var(--accent-color)" },
        ].map(({ label, val, icon: Icon, col }) => (
          <div key={label} className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <Icon size={18} style={{ color: col }} strokeWidth={1.7} />
            <div>
              <div className="text-[11px]" style={{ color: "var(--text-tertiary)" }}>{label}</div>
              <div className="text-lg font-bold" style={{ color: "var(--text-primary)" }}>{val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tickets */}
      <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
        <div className="px-5 border-b" style={{ height: "52px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
          <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Support Tickets</span>
        </div>
        {TICKETS.map((t) => {
          const ss = STATUS_STYLES[t.status] ?? { bg: "var(--border-subtle)", text: "var(--text-tertiary)" };
          const ps = PRIORITY_STYLES[t.priority] ?? { text: "var(--text-tertiary)" };
          return (
            <div key={t.id} className="flex flex-wrap items-center gap-4 px-5 py-4 border-b last:border-0 cursor-pointer transition-all" style={{ borderColor: "var(--divider)" }}>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-mono font-semibold" style={{ color: "var(--accent-color)" }}>{t.id}</span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-semibold" style={{ background: ss.bg, color: ss.text }}>{t.status}</span>
                  <span className="text-[10px] font-semibold" style={{ color: ps.text }}>{t.priority}</span>
                </div>
                <div className="text-sm" style={{ color: "var(--text-primary)" }}>{t.subject}</div>
                <div className="text-[10px] mt-1" style={{ color: "var(--text-tertiary)" }}>Created {t.created} · Updated {t.updated}</div>
              </div>
              <ChevronRight size={14} style={{ color: "var(--text-tertiary)" }} />
            </div>
          );
        })}
      </div>

      {/* New ticket modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(0,0,0,0.72)" }}>
          <div className="w-full max-w-lg rounded-2xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", boxShadow: "var(--shadow-dropdown)" }}>
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: "var(--divider)" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Create Support Ticket</span>
              <button onClick={() => setShowForm(false)}><X size={16} style={{ color: "var(--text-tertiary)" }} /></button>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 gap-3">
                <CheckCircle size={32} style={{ color: "var(--success)" }} />
                <span className="text-sm font-medium" style={{ color: "var(--text-primary)" }}>Ticket submitted!</span>
                <span className="text-xs" style={{ color: "var(--text-tertiary)" }}>You'll receive a response within 4 hours</span>
              </div>
            ) : (
              <div className="p-6 space-y-4">
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Subject</label>
                  <input className="w-full h-9 px-3 rounded-lg text-sm outline-none" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-primary)" }}
                    placeholder="Brief description of the issue" value={subject} onChange={(e) => setSubject(e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Category</label>
                    <select className="w-full h-9 px-3 rounded-lg text-sm outline-none" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
                      value={category} onChange={(e) => setCategory(e.target.value)}>
                      {["API Integration", "Credentials", "Webhooks", "Performance", "Billing", "Other"].map((c) => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Priority</label>
                    <select className="w-full h-9 px-3 rounded-lg text-sm outline-none" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
                      value={priority} onChange={(e) => setPriority(e.target.value)}>
                      {["Low", "Medium", "High", "Critical"].map((p) => <option key={p}>{p}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium block mb-1.5" style={{ color: "var(--text-secondary)" }}>Description</label>
                  <textarea className="w-full px-3 py-2.5 rounded-lg text-sm outline-none resize-none" rows={5} style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-primary)" }}
                    placeholder="Include correlation IDs, error codes, request examples, and steps to reproduce..."
                    value={message} onChange={(e) => setMessage(e.target.value)} />
                </div>
                <div className="flex gap-3 pt-2">
                  <button className="flex-1 h-9 rounded-lg text-sm font-medium" style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
                    onClick={() => setShowForm(false)}>Cancel</button>
                  <button className="flex-1 h-9 rounded-lg text-sm font-semibold" style={{ background: "var(--accent-color)", color: "#0B0C0E" }}
                    onClick={submit}>Submit Ticket</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
