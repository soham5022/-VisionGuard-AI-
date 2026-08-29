import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  ShieldCheck, 
  Activity, 
  Database, 
  Cpu, 
  Radio, 
  TrendingUp, 
  AlertTriangle, 
  Search, 
  FileText, 
  Sliders, 
  Zap, 
  Layers, 
  CheckCircle2, 
  ChevronDown,
  Menu,
  X,
  Crosshair,
  GitPullRequest
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const { 
    currentScenario, 
    switchScenario, 
    allScenariosList, 
    runIntegrityAudit, 
    setIsSearchModalOpen,
    findings
  } = useAudit();

  const [isScenarioDropdownOpen, setIsScenarioDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openFindingsCount = findings.filter(f => f.status === 'Open').length;

  const navItems = [
    { id: 'landing', label: 'Overview', icon: Layers },
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'dataset', label: 'Dataset Integrity', icon: Database },
    { id: 'model', label: 'Model Analysis', icon: Cpu },
    { id: 'trojan', label: 'Backdoor Indicators', icon: Crosshair },
    { id: 'inference', label: 'Inference Monitor', icon: Radio },
    { id: 'drift', label: 'Drift Analysis', icon: TrendingUp },
    { id: 'findings', label: 'Findings', icon: AlertTriangle, badge: openFindingsCount },
    { id: 'evidence', label: 'Evidence Viewer', icon: GitPullRequest },
    { id: 'risk', label: 'Risk Engine', icon: ShieldCheck },
    { id: 'report', label: 'Audit Report', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Sliders },
  ];

  return (
    <header className="sticky top-0 z-40 bg-vg-void/90 backdrop-blur-xl border-b border-vg-border/60">
      {/* Top Telemetry Ticker Bar */}
      <div className="bg-vg-dark/95 border-b border-vg-border/30 px-4 py-1.5 text-xs flex flex-wrap items-center justify-between text-vg-muted gap-2">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vg-emerald opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-vg-emerald"></span>
            </span>
            <span className="text-vg-emerald font-mono font-medium">OBSERVATORY LIVE</span>
          </div>
          <div className="hidden sm:flex items-center space-x-2">
            <span className="text-vg-muted">Target Model:</span>
            <span className="text-vg-text font-mono bg-vg-card px-1.5 py-0.5 rounded border border-vg-border/40">
              {currentScenario.modelMeta.name}
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-2">
            <span className="text-vg-muted">SHA-256:</span>
            <span className="text-vg-cyan font-mono text-[11px]">
              {currentScenario.modelMeta.sha256Hash.slice(0, 10)}...{currentScenario.modelMeta.sha256Hash.slice(-6)}
            </span>
            <span className="text-vg-emerald flex items-center text-[11px]">
              <CheckCircle2 className="w-3 h-3 mr-0.5" /> VERIFIED
            </span>
          </div>
        </div>

        {/* Preset Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsScenarioDropdownOpen(!isScenarioDropdownOpen)}
            className="flex items-center space-x-2 bg-vg-card hover:bg-vg-cardElevated text-vg-text px-2.5 py-1 rounded border border-vg-border/50 text-xs transition"
          >
            <span className="text-vg-cyan font-semibold">{currentScenario.name}</span>
            <span className="text-[10px] bg-vg-cyan/20 text-vg-cyan px-1.5 py-0.2 rounded font-mono">
              {currentScenario.badge}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-vg-muted" />
          </button>

          {isScenarioDropdownOpen && (
            <div className="absolute right-0 mt-1 w-80 bg-vg-card border border-vg-border rounded-lg shadow-2xl p-2 z-50">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-vg-muted px-2 py-1">
                Switch Domain Audit Preset
              </div>
              <div className="space-y-1 mt-1">
                {allScenariosList.map((scenario) => (
                  <button
                    key={scenario.id}
                    onClick={() => {
                      switchScenario(scenario.id);
                      setIsScenarioDropdownOpen(false);
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-md text-xs transition flex flex-col ${
                      currentScenario.id === scenario.id
                        ? 'bg-vg-cyan/15 border border-vg-cyan/40 text-vg-cyan'
                        : 'hover:bg-vg-surface-hover text-vg-text'
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold">
                      <span>{scenario.name}</span>
                      <span className="text-[10px] font-mono opacity-80">{scenario.badge}</span>
                    </div>
                    <span className="text-[11px] text-vg-muted mt-0.5 line-clamp-1">
                      {scenario.domain} • {scenario.modelMeta.architecture}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onNavigate('landing')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vg-cyan via-vg-blue to-vg-indigo p-0.5 shadow-lg shadow-vg-cyan/20">
              <div className="w-full h-full bg-vg-void rounded-[10px] flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-vg-cyan" />
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-lg font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-vg-cyan">
                  VisionGuard AI
                </span>
                <span className="text-[10px] font-mono bg-vg-cyan/15 text-vg-cyan border border-vg-cyan/30 px-1.5 py-0.5 rounded font-bold">
                  PS 26228
                </span>
              </div>
              <span className="text-[10px] font-mono text-vg-muted tracking-widest block uppercase">
                Trustworthy CV Integrity Assurance
              </span>
            </div>
          </div>

          {/* Desktop Nav Links (Scrollable if needed) */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-medium transition relative ${
                    isActive
                      ? 'bg-vg-cyan/15 text-vg-cyan border border-vg-cyan/40 shadow-sm shadow-vg-cyan/20'
                      : 'text-vg-muted hover:text-vg-text hover:bg-vg-card'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-vg-cyan' : 'text-vg-muted'}`} />
                  <span>{item.label}</span>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span className="ml-1 bg-vg-rose text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center space-x-2">
            {/* Quick Search Button */}
            <button
              onClick={() => setIsSearchModalOpen(true)}
              className="flex items-center space-x-2 bg-vg-card hover:bg-vg-cardElevated border border-vg-border/60 text-vg-muted hover:text-vg-text px-3 py-2 rounded-lg text-xs transition"
              title="Global Quick Search (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-vg-cyan" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden sm:inline-block bg-vg-dark text-[10px] font-mono px-1.5 py-0.5 rounded border border-vg-border/40 text-vg-muted">
                ⌘K
              </kbd>
            </button>

            {/* Run Integrity Audit Button */}
            <button
              onClick={runIntegrityAudit}
              className="flex items-center space-x-2 bg-gradient-to-r from-vg-cyan to-vg-blue hover:from-cyan-400 hover:to-blue-500 text-vg-void font-bold px-3.5 py-2 rounded-lg text-xs transition shadow-lg shadow-vg-cyan/25 active:scale-95"
            >
              <Zap className="w-4 h-4 fill-vg-void" />
              <span className="hidden sm:inline">Run Audit</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg bg-vg-card text-vg-muted hover:text-vg-text border border-vg-border/50"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-vg-dark border-b border-vg-border px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'bg-vg-cyan/20 text-vg-cyan border border-vg-cyan/40'
                    : 'text-vg-muted hover:text-vg-text hover:bg-vg-card'
                }`}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-vg-rose text-white text-xs px-2 py-0.5 rounded-full font-mono">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
