import React from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  ShieldCheck, 
  Database, 
  Cpu, 
  Search, 
  TrendingUp, 
  Radio, 
  FileText, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Layers, 
  Activity,
  Crosshair,
  GitPullRequest
} from 'lucide-react';

interface LandingViewProps {
  onNavigate: (view: string) => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onNavigate }) => {
  const { runIntegrityAudit, currentScenario, switchScenario, allScenariosList } = useAudit();

  const pipelineSteps = [
    { number: '01', title: 'Dataset', desc: 'Poisoning, pHash & Outliers', icon: Database, view: 'dataset' },
    { number: '02', title: 'Integrity Checks', desc: 'SHA-256 & 2D FFT Harmonics', icon: Crosshair, view: 'model' },
    { number: '03', title: 'Model Behaviour', desc: 'Perturbation & Saliency', icon: Cpu, view: 'trojan' },
    { number: '04', title: 'Risk Engine', desc: 'Attribution & Explainability', icon: ShieldCheck, view: 'risk' },
    { number: '05', title: 'Explainable Report', desc: 'NIST & ISO 42001 Dossier', icon: FileText, view: 'report' },
  ];

  const featureCards = [
    {
      title: 'Dataset Integrity',
      icon: Database,
      accent: 'text-vg-cyan',
      border: 'hover:border-vg-cyan/50',
      badge: 'pHash + Outlier Scoring',
      desc: 'Detect dataset poisoning, duplicate leakage, near-duplicate gradient bias, and corrupted training samples.',
      view: 'dataset'
    },
    {
      title: 'Model Behaviour',
      icon: Cpu,
      accent: 'text-vg-blue',
      border: 'hover:border-vg-blue/50',
      badge: 'L-inf Perturbation Probes',
      desc: 'Evaluate class-wise calibration, confusion matrix anomalies, and accuracy collapse under synthetic noise.',
      view: 'model'
    },
    {
      title: 'Anomaly Detection',
      icon: Search,
      accent: 'text-vg-purple',
      border: 'hover:border-vg-purple/50',
      badge: 'Fourier 2D FFT Spectra',
      desc: 'Uncover high-frequency spectral triggers, localized watermark patterns, and activation clustering shifts.',
      view: 'evidence'
    },
    {
      title: 'Drift Analysis',
      icon: TrendingUp,
      accent: 'text-vg-emerald',
      border: 'hover:border-vg-emerald/50',
      badge: 'PSI & Wasserstein Metrics',
      desc: 'Continuously track distribution drift, feature density shifts, and concept decay between baseline and production.',
      view: 'drift'
    },
    {
      title: 'Inference Integrity',
      icon: Radio,
      accent: 'text-vg-amber',
      border: 'hover:border-vg-amber/50',
      badge: 'Real-Time Telemetry',
      desc: 'Live streaming telemetry for requests/min, latency spikes, overconfidence anomalies, and runtime verification.',
      view: 'inference'
    },
    {
      title: 'Explainable Audit Reports',
      icon: FileText,
      accent: 'text-vg-rose',
      border: 'hover:border-vg-rose/50',
      badge: 'ISO 42001 & NIST AI RMF',
      desc: 'Automated generation of formal audit certificates, forensic evidence dossiers, and actionable remediation steps.',
      view: 'report'
    },
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative pt-8 pb-12 px-4 sm:px-6 lg:px-8 text-center max-w-5xl mx-auto space-y-8">
        {/* Glow ambient background effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-vg-cyan/10 blur-3xl rounded-full pointer-events-none" />

        {/* Security Badge */}
        <div className="inline-flex items-center space-x-2 bg-vg-card/90 border border-vg-cyan/40 px-4 py-1.5 rounded-full shadow-lg shadow-vg-cyan/10">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vg-cyan opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-vg-cyan"></span>
          </span>
          <span className="text-xs font-mono text-vg-cyan font-semibold">
            PS 26228 — Trustworthy Computer Vision Integrity Assurance
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            VisionGuard <span className="bg-clip-text text-transparent bg-gradient-to-r from-vg-cyan via-vg-blue to-vg-indigo">AI</span>
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-slate-200 tracking-tight">
            “Trust the Vision. Verify the Intelligence.”
          </p>
          <p className="text-sm sm:text-base text-vg-muted max-w-3xl mx-auto leading-relaxed">
            An integrity assurance platform for detecting suspicious data, anomalous model behaviour, 
            and inference risks in Computer Vision systems. Delivers evidence-based risk indicators, 
            perceptual anomaly scores, and explainable investigation telemetry.
          </p>
        </div>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={runIntegrityAudit}
            className="flex items-center space-x-2.5 bg-gradient-to-r from-vg-cyan to-vg-blue hover:from-cyan-400 hover:to-blue-500 text-vg-void font-extrabold px-6 py-3.5 rounded-xl text-sm transition shadow-xl shadow-vg-cyan/30 active:scale-95"
          >
            <Zap className="w-4 h-4 fill-vg-void" />
            <span>Run Integrity Audit</span>
          </button>

          <button
            onClick={() => onNavigate('dataset')}
            className="flex items-center space-x-2 bg-vg-card hover:bg-vg-cardElevated text-vg-text border border-vg-border/80 px-6 py-3.5 rounded-xl text-sm font-semibold transition hover:border-vg-cyan/50"
          >
            <Database className="w-4 h-4 text-vg-cyan" />
            <span>Upload Dataset</span>
          </button>

          <button
            onClick={() => onNavigate('dashboard')}
            className="flex items-center space-x-2 bg-vg-surface-hover hover:bg-vg-card text-vg-cyan border border-vg-cyan/30 px-6 py-3.5 rounded-xl text-sm font-semibold transition"
          >
            <Activity className="w-4 h-4" />
            <span>Explore Demo Analysis</span>
          </button>
        </div>

        {/* Live Observatory Stats Pill */}
        <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-vg-muted font-mono">
          <div className="flex items-center space-x-1.5">
            <CheckCircle2 className="w-4 h-4 text-vg-emerald" />
            <span>Model Fingerprint: Verified</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <Lock className="w-4 h-4 text-vg-cyan" />
            <span>SHA-256 Baseline Enforced</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <ShieldCheck className="w-4 h-4 text-vg-indigo" />
            <span>Zero Black-Box Claims</span>
          </div>
        </div>
      </section>

      {/* Visual Pipeline Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 rounded-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-vg-cyan font-bold block">
                Verification Architecture
              </span>
              <h2 className="text-xl font-bold text-white mt-1">End-to-End CV Integrity Pipeline</h2>
            </div>
            <div className="text-xs text-vg-muted font-mono bg-vg-void/60 px-3 py-1.5 rounded-lg border border-vg-border/40">
              Pipeline State: ACTIVE • 5 Operational Gates
            </div>
          </div>

          {/* Interactive Pipeline Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3 relative">
            {pipelineSteps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <div
                  key={idx}
                  onClick={() => onNavigate(step.view)}
                  className="bg-vg-card/80 hover:bg-vg-cardElevated border border-vg-border/60 hover:border-vg-cyan/50 p-4 rounded-xl transition cursor-pointer group relative flex flex-col justify-between"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono font-bold text-vg-cyan bg-vg-void px-2 py-0.5 rounded border border-vg-border/40">
                      GATE {step.number}
                    </span>
                    <Icon className="w-4 h-4 text-vg-muted group-hover:text-vg-cyan transition" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-vg-text group-hover:text-vg-cyan transition">
                      {step.title}
                    </div>
                    <div className="text-[11px] text-vg-muted mt-1 leading-snug">
                      {step.desc}
                    </div>
                  </div>
                  <div className="mt-4 pt-2 border-t border-vg-border/30 flex items-center justify-between text-[10px] font-mono text-vg-cyan">
                    <span>Inspect Gate</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Feature Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-vg-cyan font-bold">
            Assurance Modules
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            Six Pillars of Computer Vision Trust
          </h2>
          <p className="text-xs sm:text-sm text-vg-muted">
            Engineered for security auditors, AI safety teams, and ML engineers requiring rigorous evidence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featureCards.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={idx}
                onClick={() => onNavigate(feat.view)}
                className={`glass-panel p-6 rounded-2xl transition duration-200 cursor-pointer group flex flex-col justify-between ${feat.border}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-vg-void border border-vg-border flex items-center justify-center group-hover:border-vg-cyan/40 transition">
                      <Icon className={`w-5 h-5 ${feat.accent}`} />
                    </div>
                    <span className="text-[10px] font-mono bg-vg-void px-2 py-0.5 rounded text-vg-muted border border-vg-border/40">
                      {feat.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-base font-bold text-vg-text group-hover:text-white transition">
                      {feat.title}
                    </h3>
                    <p className="text-xs text-vg-muted mt-2 leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-3 border-t border-vg-border/30 flex items-center justify-between text-xs font-mono text-vg-cyan group-hover:translate-x-0.5 transition">
                  <span>Launch Module</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preset Domain Switcher Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-6 bg-gradient-to-r from-vg-card via-vg-cardElevated to-vg-card rounded-2xl border border-vg-border flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left">
            <div className="text-xs font-mono text-vg-cyan font-bold uppercase tracking-wider">
              Multi-Domain Assurance Scenarios
            </div>
            <h3 className="text-lg font-bold text-white">
              Currently Auditing: {currentScenario.name}
            </h3>
            <p className="text-xs text-vg-muted">
              {currentScenario.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {allScenariosList.map((sc) => (
              <button
                key={sc.id}
                onClick={() => switchScenario(sc.id)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold transition ${
                  currentScenario.id === sc.id
                    ? 'bg-vg-cyan text-vg-void font-bold shadow-md shadow-vg-cyan/30'
                    : 'bg-vg-void text-vg-muted hover:text-vg-text border border-vg-border/50'
                }`}
              >
                {sc.domain.split('&')[0]}
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
