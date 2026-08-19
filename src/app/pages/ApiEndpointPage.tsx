import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { ChevronRight, Copy, Check, Terminal, ExternalLink, AlertTriangle } from "lucide-react";

const CopyBtn = ({ text }: { text: string }) => {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <button className="flex items-center gap-1 px-2 h-7 rounded text-[10px] font-medium transition-all" style={{ background: "var(--border-subtle)", color: "var(--text-tertiary)" }} onClick={copy}>
      {copied ? <><Check size={11} style={{ color: "var(--success)" }} /> Copied</> : <><Copy size={11} /> Copy</>}
    </button>
  );
};

const CodeBlock = ({ code, lang = "json" }: { code: string; lang?: string }) => (
  <div className="relative rounded-lg overflow-hidden" style={{ background: "#0A0B0D", border: "1px solid var(--border-subtle)" }}>
    <div className="flex items-center justify-between px-4 py-2 border-b" style={{ borderColor: "var(--border-subtle)" }}>
      <span className="text-[10px] font-mono font-medium" style={{ color: "var(--text-tertiary)" }}>{lang}</span>
      <CopyBtn text={code} />
    </div>
    <pre className="p-4 text-xs overflow-x-auto" style={{ color: "#E7E7E9", fontFamily: "\"JetBrains Mono\", Consolas, monospace", lineHeight: 1.65 }}>
      <code>{code}</code>
    </pre>
  </div>
);

const SCHEMA_FIELDS = [
  { name: "amount", type: "integer", required: true, desc: "Transfer amount in smallest currency unit (e.g. satang)" },
  { name: "currency", type: "string", required: true, desc: "ISO 4217 currency code. Must be LAK." },
  { name: "sender_account", type: "string", required: true, desc: "Sender account number (masked in logs)" },
  { name: "receiver_account", type: "string", required: true, desc: "Receiver account number" },
  { name: "receiver_bank_code", type: "string", required: true, desc: "Destination bank BIC/routing code" },
  { name: "reference", type: "string", required: false, desc: "Merchant-generated payment reference (max 50 chars)" },
  { name: "narration", type: "string", required: false, desc: "Transaction description displayed to receiver" },
  { name: "idempotency_key", type: "string", required: true, desc: "UUID v4 — prevent duplicate requests. Reuse within 24h." },
  { name: "metadata", type: "object", required: false, desc: "Key-value pairs passed through to webhooks" },
];

const REQUEST_EXAMPLE = `{
  "amount": 150000,
  "currency": "LAK",
  "sender_account": "0123456789",
  "receiver_account": "9876543210",
  "receiver_bank_code": "BCEL",
  "reference": "INV-2025-0042",
  "narration": "Payment for Invoice #42",
  "idempotency_key": "550e8400-e29b-41d4-a716-446655440000"
}`;

const RESPONSE_EXAMPLE = `{
  "transfer_id": "txn_01HZP4QNGR5FX3K7",
  "status": "PENDING",
  "amount": 150000,
  "currency": "LAK",
  "sender_account": "••••6789",
  "receiver_account": "••••3210",
  "receiver_bank_code": "BCEL",
  "reference": "INV-2025-0042",
  "correlation_id": "cid_8472abc",
  "created_at": "2025-01-15T09:32:11Z",
  "estimated_completion": "2025-01-15T09:32:41Z"
}`;

const CURL_EXAMPLE = `curl -X POST https://api.sandbox.laofps.la/v2/transfers \\
  -H "Authorization: Bearer <ACCESS_TOKEN>" \\
  -H "Content-Type: application/json" \\
  -H "Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000" \\
  -H "X-Correlation-ID: cid_8472abc" \\
  -d '{
    "amount": 150000,
    "currency": "LAK",
    "sender_account": "0123456789",
    "receiver_account": "9876543210",
    "receiver_bank_code": "BCEL",
    "reference": "INV-2025-0042"
  }'`;

const JS_EXAMPLE = `import { LaofpsClient } from "@laofps/sdk";

const client = new LaofpsClient({
  accessToken: process.env.LAOFPS_TOKEN,
  environment: "sandbox",
});

const transfer = await client.transfers.create({
  amount: 150000,
  currency: "LAK",
  senderAccount: "0123456789",
  receiverAccount: "9876543210",
  receiverBankCode: "BCEL",
  reference: "INV-2025-0042",
  idempotencyKey: crypto.randomUUID(),
});

console.log(transfer.transferId, transfer.status);`;

const ERROR_CODES = [
  { code: "INVALID_AMOUNT", http: 422, desc: "Amount is zero, negative, or exceeds limit" },
  { code: "ACCOUNT_NOT_FOUND", http: 404, desc: "Sender or receiver account does not exist" },
  { code: "INSUFFICIENT_FUNDS", http: 422, desc: "Sender account balance is too low" },
  { code: "IDEMPOTENCY_CONFLICT", http: 409, desc: "Duplicate idempotency key with different payload" },
  { code: "RATE_LIMIT_EXCEEDED", http: 429, desc: "Too many requests — retry after X-Retry-After seconds" },
  { code: "TOKEN_EXPIRED", http: 401, desc: "Access token has expired — refresh and retry" },
];

export function ApiEndpointPage() {
  const { product, endpoint } = useParams<{ product: string; endpoint: string }>();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"curl" | "js" | "java">("curl");
  const [schemaTab, setSchemaTab] = useState<"request" | "response">("request");

  return (
    <div style={{ padding: "var(--content-padding-y) var(--content-padding-x)" }}>
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs mb-6" style={{ color: "var(--text-tertiary)" }}>
        <button onClick={() => navigate("/api-catalog")} style={{ color: "var(--accent-color)" }}>API Catalog</button>
        <ChevronRight size={13} />
        <button onClick={() => navigate(`/api-catalog/${product}`)} style={{ color: "var(--accent-color)" }}>{product}</button>
        <ChevronRight size={13} />
        <span style={{ color: "var(--text-primary)" }}>POST /v2/transfers</span>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        {/* Main column */}
        <div className="flex-1 min-w-0 space-y-5">
          {/* Endpoint header */}
          <div className="p-5 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-2 py-1 rounded text-xs font-bold font-mono" style={{ background: "rgba(57,200,98,0.12)", color: "#39C862" }}>POST</span>
              <code className="text-sm font-mono font-medium" style={{ color: "var(--text-primary)" }}>https://api.sandbox.laofps.la/v2/transfers</code>
              <CopyBtn text="https://api.sandbox.laofps.la/v2/transfers" />
              <button className="flex items-center gap-1 text-[11px] font-semibold" style={{ color: "var(--accent-color)" }} onClick={() => navigate("/api-explorer")}>
                <Terminal size={12} /> Open in Explorer
              </button>
            </div>
            <h1 className="text-lg font-bold mb-2" style={{ color: "var(--text-primary)" }}>Initiate Transfer</h1>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              Create a new domestic fund transfer between participant accounts. The request is idempotent — include a unique <code className="font-mono text-xs" style={{ color: "var(--accent-color)" }}>Idempotency-Key</code> header to safely retry failed requests.
            </p>
            <div className="flex flex-wrap gap-3 mt-4">
              <span className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: "var(--info)", display: "inline-block" }} />
                Version: <strong style={{ color: "var(--text-secondary)" }}>v2.3</strong>
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>
                Auth: <strong style={{ color: "var(--text-secondary)" }}>Bearer token</strong>
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>
                Rate limit: <strong style={{ color: "var(--text-secondary)" }}>500 req/min</strong>
              </span>
              <span className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: "var(--text-tertiary)" }}>
                Timeout: <strong style={{ color: "var(--text-secondary)" }}>30s</strong>
              </span>
            </div>
          </div>

          {/* Headers */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="px-5 border-b" style={{ height: "48px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Required Headers</span>
            </div>
            <div>
              {[
                { name: "Authorization", value: "Bearer <ACCESS_TOKEN>", required: true },
                { name: "Content-Type", value: "application/json", required: true },
                { name: "Idempotency-Key", value: "UUID v4", required: true },
                { name: "X-Correlation-ID", value: "Your trace ID", required: false },
              ].map(({ name, value, required }) => (
                <div key={name} className="flex items-center gap-4 px-5 h-12 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
                  <code className="text-xs font-mono w-44 shrink-0" style={{ color: "var(--accent-color)" }}>{name}</code>
                  <code className="text-xs font-mono flex-1" style={{ color: "var(--text-secondary)" }}>{value}</code>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0" style={{ background: required ? "rgba(57,200,98,0.12)" : "var(--border-subtle)", color: required ? "var(--success)" : "var(--text-tertiary)" }}>
                    {required ? "Required" : "Optional"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Schema */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="flex items-center gap-0 border-b" style={{ borderColor: "var(--divider)" }}>
              {(["request", "response"] as const).map((t) => (
                <button key={t} className="px-5 h-12 text-sm font-medium capitalize transition-all" style={{
                  color: schemaTab === t ? "var(--accent-color)" : "var(--text-tertiary)",
                  borderBottom: schemaTab === t ? "2px solid var(--accent-color)" : "2px solid transparent",
                }}
                  onClick={() => setSchemaTab(t)}>{t} Schema</button>
              ))}
            </div>
            {schemaTab === "request" ? (
              <div>
                {SCHEMA_FIELDS.map((f) => (
                  <div key={f.name} className="flex items-start gap-4 px-5 py-3 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
                    <code className="text-xs font-mono font-medium w-36 shrink-0 pt-0.5" style={{ color: "var(--text-primary)" }}>{f.name}</code>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded shrink-0" style={{ background: "var(--info-soft)", color: "var(--info)" }}>{f.type}</span>
                    <div className="flex-1">
                      <span className="text-xs" style={{ color: "var(--text-secondary)" }}>{f.desc}</span>
                    </div>
                    <span className="text-[10px] font-semibold shrink-0" style={{ color: f.required ? "var(--success)" : "var(--text-tertiary)" }}>
                      {f.required ? "Required" : "Optional"}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-5">
                <CodeBlock code={RESPONSE_EXAMPLE} lang="json — 201 Created" />
              </div>
            )}
          </div>

          {/* Error codes */}
          <div className="rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="px-5 border-b" style={{ height: "48px", borderColor: "var(--divider)", display: "flex", alignItems: "center" }}>
              <AlertTriangle size={14} style={{ color: "var(--warning)", marginRight: 8 }} />
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Error Codes</span>
            </div>
            <div>
              {ERROR_CODES.map((e) => (
                <div key={e.code} className="flex items-center gap-4 px-5 h-12 border-b last:border-0" style={{ borderColor: "var(--divider)" }}>
                  <code className="text-[11px] font-mono font-semibold w-48 shrink-0" style={{ color: "var(--danger)" }}>{e.code}</code>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0" style={{ background: "var(--danger-soft)", color: "var(--danger)" }}>{e.http}</span>
                  <span className="text-xs flex-1" style={{ color: "var(--text-secondary)" }}>{e.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column — code examples */}
        <div className="xl:w-96 space-y-5 shrink-0">
          <div className="rounded-xl overflow-hidden sticky top-6" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="border-b" style={{ borderColor: "var(--divider)" }}>
              <div className="flex">
                {(["curl", "js", "java"] as const).map((t) => (
                  <button key={t} className="px-4 h-11 text-xs font-medium transition-all" style={{
                    color: tab === t ? "var(--accent-color)" : "var(--text-tertiary)",
                    borderBottom: tab === t ? "2px solid var(--accent-color)" : "2px solid transparent",
                  }} onClick={() => setTab(t)}>
                    {t === "js" ? "JavaScript" : t === "curl" ? "cURL" : "Java"}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-4">
              <CodeBlock code={tab === "curl" ? CURL_EXAMPLE : tab === "js" ? JS_EXAMPLE : "// Java SDK example\n// Coming soon"} lang={tab === "curl" ? "bash" : tab === "js" ? "javascript" : "java"} />
            </div>
          </div>

          <div className="p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="text-sm font-semibold mb-3" style={{ color: "var(--text-primary)" }}>Request Example</div>
            <CodeBlock code={REQUEST_EXAMPLE} lang="json" />
          </div>

          <div className="p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
            <div className="text-sm font-semibold mb-2" style={{ color: "var(--text-primary)" }}>Idempotency</div>
            <p className="text-xs leading-relaxed mb-3" style={{ color: "var(--text-secondary)" }}>
              Supply the same <code className="font-mono" style={{ color: "var(--accent-color)" }}>Idempotency-Key</code> to safely retry within 24 hours without creating duplicate transfers.
            </p>
            <button className="flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: "var(--accent-color)" }}>
              <ExternalLink size={12} /> Idempotency guide
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
