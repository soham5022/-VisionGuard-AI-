import React from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Database, 
  Cpu, 
  Radio, 
  TrendingUp, 
  Zap, 
  FileText, 
  ArrowUpRight, 
  CheckCircle2, 
  Layers, 
  Crosshair,
  ExternalLink
} from 'lucide-react';
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar, 
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

interface DashboardViewProps {
  onNavigate: (view: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onNavigate }) => {
  const { currentScenario, runIntegrityAudit, findings, setSelectedEvidenceSample, samples } = useAudit();

  const trustScore = currentScenario.riskEngine.overallIntegrityScore; // 87

  // Radar metrics
  const radarData = [
    { subject: 'Dataset Integrity', A: 91, fullMark: 100 },
    { subject: 'Model Robustness', A: 84, fullMark: 100 },
    { subject: 'Inference Stability', A: 89, fullMark: 100 },
    { subject: 'Distribution Match', A: 82, fullMark: 100 },
    { subject: 'Perturbation Tolerance', A: 78, fullMark: 100 },
    { subject: 'Calibration Health', A: 86, fullMark: 100 },
  ];

  // Severity counts
  const severityBreakdown = [
    { label: 'Critical', count: 1, color: 'bg-vg-rose text-white', border: 'border-vg-rose/40', text: 'text-vg-rose' },
    { label: 'High', count: 3, color: 'bg-vg-amber text-vg-void', border: 'border-vg-amber/40', text: 'text-vg-amber' },
    { label: 'Medium', count: 8, color: 'bg-vg-cyan text-vg-void', border: 'border-vg-cyan/40', text: 'text-vg-cyan' },
    { label: 'Low', count: 17, color: 'bg-slate-700 text-slate-200', border: 'border-slate-600', text: 'text-slate-400' },
  ];

  const handleInspectFinding = (finding: typeof findings[0]) => {
    if (finding.sampleIdRef) {
      const match = samples.find(s => s.id === finding.sampleIdRef);
      if (match) setSelectedEvidenceSample(match);
    }
    onNavigate('evidence');
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-cyan uppercase tracking-widest font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Integrity Assessment • SOC Observatory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            System Security &amp; Trustworthiness Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Real-time evaluation for {currentScenario.name} ({currentScenario.modelMeta.name})
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate('report')}
            className="flex items-center space-x-2 bg-vg-card hover:bg-vg-cardElevated text-vg-text border border-vg-border px-4 py-2.5 rounded-xl text-xs font-semibold transition"
          >
            <FileText className="w-4 h-4 text-vg-cyan" />
            <span>Audit Dossier</span>
          </button>

          <button
            onClick={runIntegrityAudit}
            className="flex items-center space-x-2 bg-gradient-to-r from-vg-cyan to-vg-blue hover:from-cyan-400 hover:to-blue-500 text-vg-void font-bold px-4 py-2.5 rounded-xl text-xs transition shadow-lg shadow-vg-cyan/25 active:scale-95"
          >
            <Zap className="w-4 h-4 fill-vg-void" />
            <span>Run Deep Audit</span>
          </button>
        </div>
      </div>

      {/* Primary KPI Row: Large Circular AI Integrity Score Gauge & Risk Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Central SIGNATURE FEATURE: AI INTEGRITY SCORE (7 Cols) */}
        <div className="lg:col-span-7 glass-panel-glow p-6 sm:p-8 rounded-2xl relative overflow-hidden flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-vg-cyan font-bold flex items-center space-x-1.5">
              <ShieldCheck className="w-4 h-4 text-vg-cyan" />
              <span>Signature AI Integrity Score</span>
            </span>
            <span className="text-[11px] font-mono bg-vg-emerald/20 text-vg-emerald px-2.5 py-1 rounded-full border border-vg-emerald/30 font-bold">
              VERIFIED BASELINE
            </span>
          </div>

          {/* Large Circular Gauge Display */}
          <div className="my-6 flex flex-col sm:flex-row items-center justify-around gap-6">
            <div className="relative w-44 h-44 flex items-center justify-center">
              {/* SVG Circular Progress Gauge */}
              <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#070C18"
                  strokeWidth="10"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#1E293B"
                  strokeWidth="10"
                  strokeDasharray="314.159"
                  strokeDashoffset="0"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="url(#cyanScoreGradient)"
                  strokeWidth="10"
                  strokeDasharray="314.159"
                  strokeDashoffset={314.159 - (314.159 * trustScore) / 100}
                  strokeLinecap="round"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="cyanScoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#06B6D4" />
                    <stop offset="50%" stop-color="#3B82F6" />
                    <stop offset="100%" stop-color="#10B981" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Center Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-extrabold text-white tracking-tight glow-text-cyan">
                  {trustScore}
                </span>
                <span className="text-[11px] font-mono text-vg-muted">/ 100</span>
              </div>
            </div>

            {/* Score Verdict & High-priority callout */}
            <div className="space-y-3 text-center sm:text-left max-w-xs">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-vg-cyan font-bold">
                  Integrity Classification
                </span>
                <h3 className="text-xl font-extrabold text-white">
                  TRUSTWORTHY — WITH WARNINGS
                </h3>
              </div>
              <p className="text-xs text-vg-amber font-medium bg-vg-amber/10 p-2.5 rounded-lg border border-vg-amber/30">
                ⚠️ 3 high-priority indicators require investigation.
              </p>
              <div className="text-[11px] text-vg-muted font-mono">
                Model Hash: <span className="text-vg-text">8f2a91...c81d</span>
              </div>
            </div>
          </div>

          {/* Sub-Score Bars */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-vg-border/40">
            <div className="bg-vg-void/60 p-2.5 rounded-xl border border-vg-border/30">
              <div className="text-[10px] font-mono text-vg-muted">Dataset Integrity</div>
              <div className="text-base font-bold text-vg-cyan mt-0.5">91%</div>
              <div className="w-full h-1 bg-vg-dark rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-vg-cyan rounded-full" style={{ width: '91%' }} />
              </div>
            </div>

            <div className="bg-vg-void/60 p-2.5 rounded-xl border border-vg-border/30">
              <div className="text-[10px] font-mono text-vg-muted">Model Behaviour</div>
              <div className="text-base font-bold text-vg-blue mt-0.5">84%</div>
              <div className="w-full h-1 bg-vg-dark rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-vg-blue rounded-full" style={{ width: '84%' }} />
              </div>
            </div>

            <div className="bg-vg-void/60 p-2.5 rounded-xl border border-vg-border/30">
              <div className="text-[10px] font-mono text-vg-muted">Inference Integrity</div>
              <div className="text-base font-bold text-vg-emerald mt-0.5">89%</div>
              <div className="w-full h-1 bg-vg-dark rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-vg-emerald rounded-full" style={{ width: '89%' }} />
              </div>
            </div>

            <div className="bg-vg-void/60 p-2.5 rounded-xl border border-vg-border/30">
              <div className="text-[10px] font-mono text-vg-muted">Distribution Stability</div>
              <div className="text-base font-bold text-vg-purple mt-0.5">82%</div>
              <div className="w-full h-1 bg-vg-dark rounded-full mt-1.5 overflow-hidden">
                <div className="h-full bg-vg-purple rounded-full" style={{ width: '82%' }} />
              </div>
            </div>
          </div>
        </div>

        {/* RISK SUMMARY CARD (5 Cols) */}
        <div className="lg:col-span-5 glass-panel-warning p-6 sm:p-8 rounded-2xl flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-wider text-vg-amber font-bold flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-vg-amber" />
                <span>Security Risk Summary</span>
              </span>
              <span className="text-xs font-mono font-bold bg-vg-amber/20 text-vg-amber px-2.5 py-0.5 rounded-full border border-vg-amber/40">
                MODERATE RISK
              </span>
            </div>

            <h2 className="text-xl font-bold text-white">
              Overall Risk: <span className="text-vg-amber">MODERATE</span>
            </h2>

            <p className="text-xs sm:text-sm text-vg-muted leading-relaxed">
              Several anomalous samples and confidence inconsistencies were detected. No definitive compromise was established. Further investigation is recommended.
            </p>
          </div>

          {/* Severity Distribution Grid */}
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-wider text-vg-muted">
              Severity Distribution
            </div>
            <div className="grid grid-cols-4 gap-2">
              {severityBreakdown.map((sev, idx) => (
                <div
                  key={idx}
                  className={`bg-vg-void/70 p-3 rounded-xl border ${sev.border} text-center`}
                >
                  <div className={`text-lg font-extrabold ${sev.text}`}>{sev.count}</div>
                  <div className="text-[10px] font-mono text-vg-muted mt-0.5">{sev.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Link */}
          <button
            onClick={() => onNavigate('findings')}
            className="w-full flex items-center justify-center space-x-2 bg-vg-amber/15 hover:bg-vg-amber/25 text-vg-amber border border-vg-amber/40 py-2.5 rounded-xl text-xs font-bold transition"
          >
            <span>Review All 29 Findings &amp; Indicators</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Second Row: Radar Chart vs Live Anomaly Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Integrity Radar Chart (5 Cols) */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Multi-Axis Trust Profile</h3>
              <p className="text-[11px] text-vg-muted">6 Core computer vision assurance dimensions</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-cyan/15 text-vg-cyan px-2 py-0.5 rounded">
              Mean: 86.0%
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#1E293B" />
                <PolarAngleAxis dataKey="subject" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#334155" />
                <Radar
                  name="Integrity"
                  dataKey="A"
                  stroke="#06B6D4"
                  fill="#06B6D4"
                  fillOpacity={0.35}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Security Findings Feed (7 Cols) */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Active Findings &amp; Security Alerts</h3>
              <p className="text-[11px] text-vg-muted">Statistical anomalies flagged for manual verification</p>
            </div>
            <button
              onClick={() => onNavigate('findings')}
              className="text-xs text-vg-cyan font-mono hover:underline flex items-center"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          <div className="space-y-3">
            {findings.slice(0, 3).map((finding) => (
              <div
                key={finding.id}
                onClick={() => handleInspectFinding(finding)}
                className="bg-vg-card/60 hover:bg-vg-cardElevated border border-vg-border/60 hover:border-vg-cyan/50 p-3.5 rounded-xl transition cursor-pointer flex items-start justify-between gap-4 group"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-xs font-bold text-vg-cyan bg-vg-void px-1.5 py-0.5 rounded border border-vg-border/40">
                      {finding.id}
                    </span>
                    <span className={`text-[10px] font-mono px-2 py-0.2 rounded font-bold ${
                      finding.severity === 'Critical' ? 'bg-vg-rose/20 text-vg-rose border border-vg-rose/40' :
                      finding.severity === 'High' ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/40' :
                      'bg-vg-cyan/20 text-vg-cyan border border-vg-cyan/40'
                    }`}>
                      {finding.severity}
                    </span>
                    <span className="text-xs font-medium text-vg-text group-hover:text-white">
                      {finding.category}
                    </span>
                  </div>
                  <p className="text-xs text-vg-muted line-clamp-1">
                    {finding.description}
                  </p>
                  <div className="text-[10px] font-mono text-slate-400">
                    {finding.evidenceSnippet}
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleInspectFinding(finding);
                  }}
                  className="bg-vg-void hover:bg-vg-cyan hover:text-vg-void text-vg-cyan border border-vg-cyan/30 px-2.5 py-1.5 rounded-lg text-xs font-mono transition flex-shrink-0"
                >
                  View Evidence
                </button>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-vg-border/30 flex items-center justify-between text-xs text-vg-muted font-mono">
            <span>Detection Engine: Perceptual Hash + FFT Harmonic Resonance</span>
            <span className="text-vg-emerald">Continuous Monitoring Active</span>
          </div>
        </div>
      </div>
    </div>
  );
};
