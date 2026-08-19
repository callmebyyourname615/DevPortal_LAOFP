import { useState } from "react";
import { Outlet, NavLink, useLocation, useNavigate } from "react-router";
import {
  LayoutDashboard, BookOpen, Terminal, FlaskConical, KeyRound,
  Webhook, ScrollText, FileText, LifeBuoy, Activity, Search,
  Bell, ChevronDown, CircleDot, Menu, X, Globe, Shield,
  Zap, Code2, Settings, LogOut, User, AlertTriangle,
} from "lucide-react";

const NAV_ITEMS = [
  {
    group: "Overview",
    items: [
      { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { path: "/status", label: "System Status", icon: Activity },
    ],
  },
  {
    group: "API",
    items: [
      { path: "/api-catalog", label: "API Catalog", icon: BookOpen },
      { path: "/api-explorer", label: "API Explorer", icon: Terminal },
    ],
  },
  {
    group: "Development",
    items: [
      { path: "/sandbox", label: "Sandbox", icon: FlaskConical },
      { path: "/credentials", label: "Credentials", icon: KeyRound },
      { path: "/webhooks", label: "Webhooks", icon: Webhook },
    ],
  },
  {
    group: "Observability",
    items: [
      { path: "/logs", label: "Logs & Traces", icon: ScrollText },
    ],
  },
  {
    group: "Resources",
    items: [
      { path: "/documentation", label: "Documentation", icon: FileText },
      { path: "/support", label: "Support", icon: LifeBuoy },
    ],
  },
];

const ENV_OPTIONS = ["Sandbox", "UAT", "Production"] as const;
type Env = typeof ENV_OPTIONS[number];

const ENV_COLORS: Record<Env, string> = {
  Sandbox: "text-[#7DA7FF] bg-[rgba(125,167,255,0.10)] border-[rgba(125,167,255,0.18)]",
  UAT: "text-[#F08A15] bg-[rgba(240,138,21,0.13)] border-[rgba(240,138,21,0.18)]",
  Production: "text-[#F45E53] bg-[rgba(244,94,83,0.12)] border-[rgba(244,94,83,0.18)]",
};

export function Shell() {
  const [env, setEnv] = useState<Env>("Sandbox");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [envOpen, setEnvOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg-canvas)", fontFamily: "Inter, sans-serif" }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/70 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{ width: "230px", minHeight: "100vh", background: "var(--bg-sidebar)", borderRight: "1px solid var(--border-subtle)" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-5 border-b" style={{ borderColor: "var(--border-subtle)" }}>
          <div className="flex items-center justify-center w-8 h-8 rounded-lg" style={{ background: "var(--accent-soft)", border: "1px solid var(--accent-border)" }}>
            <Zap size={16} style={{ color: "var(--accent-color)" }} strokeWidth={2} />
          </div>
          <div>
            <div className="text-xs font-bold tracking-wide" style={{ color: "var(--text-primary)" }}>LAOFPS</div>
            <div className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>Developer Portal</div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {NAV_ITEMS.map((group) => (
            <div key={group.group} className="mb-5">
              <p className="mb-2 ml-3 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "var(--text-tertiary)" }}>
                {group.group}
              </p>
              {group.items.map(({ path, label, icon: Icon }) => {
                const isActive = location.pathname === path || (path !== "/" && location.pathname.startsWith(path));
                return (
                  <NavLink
                    key={path}
                    to={path}
                    onClick={() => setSidebarOpen(false)}
                    className="flex items-center gap-3 px-3 h-10 rounded-lg mb-0.5 text-xs font-medium transition-all"
                    style={{
                      color: isActive ? "var(--accent-color)" : "var(--text-secondary)",
                      background: isActive ? "var(--accent-soft)" : "transparent",
                    }}
                  >
                    <Icon size={16} strokeWidth={isActive ? 2 : 1.7} style={{ flex: "0 0 auto" }} />
                    {label}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Bottom status card */}
        <div className="mx-3 mb-4 p-4 rounded-xl" style={{ background: "var(--bg-card)", border: "1px solid var(--border-subtle)" }}>
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--text-tertiary)" }}>API Status</span>
            <span className="flex items-center gap-1.5 text-[10px] font-medium" style={{ color: "var(--success)" }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: "var(--success)", boxShadow: "0 0 0 3px rgba(57,200,98,0.15)" }} />
              Operational
            </span>
          </div>
          <div className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>
            <div className="flex justify-between mb-1"><span>Latency</span><span style={{ color: "var(--text-secondary)" }}>42ms</span></div>
            <div className="flex justify-between"><span>Uptime</span><span style={{ color: "var(--text-secondary)" }}>99.98%</span></div>
          </div>
          <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--divider)" }}>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold" style={{ background: "var(--accent-soft)", color: "var(--accent-color)" }}>JD</div>
              <div>
                <div className="text-[10px] font-medium" style={{ color: "var(--text-primary)" }}>John Dev</div>
                <div className="text-[9px]" style={{ color: "var(--text-tertiary)" }}>PARTICIPANT_DEVELOPER</div>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="flex items-center gap-3 px-4 border-b shrink-0" style={{ height: "52px", background: "var(--bg-content)", borderColor: "var(--border-subtle)" }}>
          <button className="lg:hidden flex items-center justify-center w-8 h-8 rounded-lg" style={{ color: "var(--text-secondary)" }} onClick={() => setSidebarOpen(true)}>
            <Menu size={18} />
          </button>

          {/* Breadcrumb */}
          <div className="hidden sm:flex items-center gap-1.5 text-xs flex-1" style={{ color: "var(--text-tertiary)" }}>
            <Globe size={12} />
            <span>LAOFPS</span>
            <span>/</span>
            <span style={{ color: "var(--text-primary)" }}>
              {location.pathname === "/" || location.pathname === "/dashboard" ? "Dashboard" :
               location.pathname.startsWith("/api-catalog") ? "API Catalog" :
               location.pathname.startsWith("/api-explorer") ? "API Explorer" :
               location.pathname.startsWith("/sandbox") ? "Sandbox" :
               location.pathname.startsWith("/credentials") ? "Credentials" :
               location.pathname.startsWith("/webhooks") ? "Webhooks" :
               location.pathname.startsWith("/logs") ? "Logs" :
               location.pathname.startsWith("/documentation") ? "Documentation" :
               location.pathname.startsWith("/support") ? "Support" :
               location.pathname.startsWith("/status") ? "System Status" : ""}
            </span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Search */}
            <button
              className="flex items-center gap-2 px-3 h-8 rounded-lg text-xs transition-all"
              style={{ background: "var(--bg-control)", border: "1px solid var(--border-default)", color: "var(--text-tertiary)" }}
              onClick={() => setSearchOpen(!searchOpen)}
            >
              <Search size={13} />
              <span className="hidden sm:inline">Search docs...</span>
              <span className="hidden sm:inline text-[10px] px-1 rounded" style={{ background: "var(--border-subtle)" }}>⌘K</span>
            </button>

            {/* Env selector */}
            <div className="relative">
              <button
                className={`flex items-center gap-2 px-2.5 h-8 rounded-lg text-[11px] font-semibold border transition-all ${ENV_COLORS[env]}`}
                onClick={() => setEnvOpen(!envOpen)}
              >
                <CircleDot size={11} />
                {env}
                <ChevronDown size={11} />
              </button>
              {envOpen && (
                <div className="absolute right-0 top-10 z-50 rounded-xl overflow-hidden py-1 min-w-[130px]" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", boxShadow: "var(--shadow-dropdown)" }}>
                  {ENV_OPTIONS.map((e) => (
                    <button
                      key={e}
                      className="w-full flex items-center gap-2 px-3 h-9 text-xs font-medium text-left transition-all"
                      style={{ color: env === e ? "var(--accent-color)" : "var(--text-secondary)", background: env === e ? "var(--accent-soft)" : "transparent" }}
                      onClick={() => { setEnv(e); setEnvOpen(false); }}
                    >
                      <CircleDot size={11} />
                      {e}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Production warning */}
            {env === "Production" && (
              <div className="flex items-center gap-1.5 px-2 h-7 rounded text-[10px] font-semibold" style={{ background: "var(--danger-soft)", color: "var(--danger)", border: "1px solid rgba(244,94,83,0.2)" }}>
                <AlertTriangle size={11} />
                <span className="hidden sm:inline">PRODUCTION</span>
              </div>
            )}

            {/* Notifications */}
            <button className="relative flex items-center justify-center w-8 h-8 rounded-lg transition-all" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}>
              <Bell size={15} />
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: "var(--accent-color)", boxShadow: "0 0 0 2px var(--bg-card)" }} />
            </button>

            {/* Profile */}
            <div className="relative">
              <button
                className="flex items-center gap-2 pl-2 pr-3 h-8 rounded-lg text-xs font-medium transition-all"
                style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", color: "var(--text-secondary)" }}
                onClick={() => setProfileOpen(!profileOpen)}
              >
                <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold" style={{ background: "var(--accent-soft)", color: "var(--accent-color)" }}>JD</div>
                <span className="hidden sm:inline">John Dev</span>
                <ChevronDown size={11} />
              </button>
              {profileOpen && (
                <div className="absolute right-0 top-10 z-50 rounded-xl overflow-hidden py-1 min-w-[180px]" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", boxShadow: "var(--shadow-dropdown)" }}>
                  <div className="px-3 py-2 border-b" style={{ borderColor: "var(--divider)" }}>
                    <div className="text-xs font-semibold" style={{ color: "var(--text-primary)" }}>John Developer</div>
                    <div className="text-[10px]" style={{ color: "var(--text-tertiary)" }}>john@example-bank.com</div>
                    <div className="mt-1 inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-semibold" style={{ background: "var(--info-soft)", color: "var(--info)" }}>PARTICIPANT_DEVELOPER</div>
                  </div>
                  {[
                    { icon: User, label: "Profile" },
                    { icon: Shield, label: "Security" },
                    { icon: Settings, label: "Settings" },
                  ].map(({ icon: Icon, label }) => (
                    <button key={label} className="w-full flex items-center gap-2.5 px-3 h-9 text-xs transition-all" style={{ color: "var(--text-secondary)" }}>
                      <Icon size={13} />
                      {label}
                    </button>
                  ))}
                  <div className="mt-1 pt-1" style={{ borderTop: "1px solid var(--divider)" }}>
                    <button className="w-full flex items-center gap-2.5 px-3 h-9 text-xs transition-all" style={{ color: "var(--danger)" }}>
                      <LogOut size={13} />
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Search overlay */}
        {searchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4" style={{ background: "rgba(0,0,0,0.72)" }} onClick={() => setSearchOpen(false)}>
            <div className="w-full max-w-xl rounded-xl overflow-hidden" style={{ background: "var(--bg-card)", border: "1px solid var(--border-default)", boxShadow: "var(--shadow-dropdown)" }} onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center gap-3 px-4 border-b" style={{ borderColor: "var(--divider)", height: "52px" }}>
                <Search size={16} style={{ color: "var(--text-tertiary)" }} />
                <input autoFocus className="flex-1 bg-transparent text-sm outline-none" style={{ color: "var(--text-primary)" }} placeholder="Search APIs, docs, endpoints..." />
                <button onClick={() => setSearchOpen(false)}>
                  <X size={16} style={{ color: "var(--text-tertiary)" }} />
                </button>
              </div>
              <div className="p-2">
                {["Transfer API", "QR Payment", "Authentication", "Webhook Events", "Error Codes"].map((item) => (
                  <button key={item} className="w-full flex items-center gap-3 px-3 h-10 rounded-lg text-sm transition-all" style={{ color: "var(--text-secondary)" }}
                    onClick={() => { navigate("/api-catalog"); setSearchOpen(false); }}>
                    <Code2 size={14} style={{ color: "var(--text-tertiary)" }} />
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Page content */}
        <main className="flex-1 overflow-y-auto" style={{ background: "var(--bg-content)" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
