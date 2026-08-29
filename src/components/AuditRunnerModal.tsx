import React from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  Zap, 
  CheckCircle2, 
  ShieldCheck, 
  Activity, 
  Database, 
  Cpu, 
  TrendingUp, 
  X,
  FileCheck
} from 'lucide-react';

export const AuditRunnerModal: React.FC = () => {
  const { 
    isAuditModalOpen, 
    setIsAuditModalOpen, 
    isAuditRunning, 
    auditProgress, 
    auditStageText,
    currentScenario,
    setActiveView
  } = useAudit();

  if (!isAuditModalOpen) return null;

  const stages = [
    { label: 'Cryptographic SHA-256 Model Fingerprinting', icon: Cpu, done: auditProgress >= 15 },
    { label: 'Perceptual Hash (pHash) Clustering & Deduplication', icon: Database, done: auditProgress >= 35 },
    { label: 'Fourier 2D FFT Frequency & Saliency Analysis', icon: Activity, done: auditProgress >= 55 },
    { label: 'Adversarial L-infinity Perturbation & Trojan Probing', icon: Zap, done: auditProgress >= 75 },
    { label: 'Population Stability Index (PSI) Drift Verification', icon: TrendingUp, done: auditProgress >= 90 },
    { label: 'Explainable AI Risk Engine Synthesis', icon: ShieldCheck, done: auditProgress >= 100 },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-vg-void/80 backdrop-blur-md">
      <div className="bg-vg-dark border border-vg-border rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden glass-panel">
        {/* Modal Header */}
        <div className="bg-vg-card/80 px-6 py-4 border-b border-vg-border/60 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-vg-cyan/20 border border-vg-cyan/40 flex items-center justify-center">
              <Zap className="w-4 h-4 text-vg-cyan animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-vg-text flex items-center space-x-2">
                <span>Automated Integrity Audit Engine</span>
                <span className="text-[10px] font-mono bg-vg-cyan/20 text-vg-cyan px-2 py-0.5 rounded">
                  PS 26228 Active Scan
                </span>
              </h3>
              <p className="text-xs text-vg-muted font-mono">
                Target: {currentScenario.modelMeta.name} • {currentScenario.datasetStats.totalImages.toLocaleString()} Images
              </p>
            </div>
          </div>

          {!isAuditRunning && (
            <button
              onClick={() => setIsAuditModalOpen(false)}
              className="text-vg-muted hover:text-vg-text p-1.5 rounded-lg hover:bg-vg-surface-hover"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Progress Bar & Status Text */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-vg-cyan flex items-center space-x-2">
                {isAuditRunning ? (
                  <>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-vg-cyan opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-vg-cyan"></span>
                    </span>
                    <span>{auditStageText}</span>
                  </>
                ) : (
                  <span className="text-vg-emerald font-bold flex items-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-vg-emerald" />
                    <span>Audit Pipeline Execution Certified</span>
                  </span>
                )}
              </span>
              <span className="font-bold text-vg-text">{auditProgress}%</span>
            </div>

            <div className="w-full h-3 bg-vg-void rounded-full overflow-hidden border border-vg-border/40 p-0.5">
              <div
                className="h-full bg-gradient-to-r from-vg-cyan via-vg-blue to-vg-emerald rounded-full transition-all duration-300 shadow-sm shadow-vg-cyan/50"
                style={{ width: `${auditProgress}%` }}
              />
            </div>
          </div>

          {/* Audit Verification Steps Matrix */}
          <div className="grid grid-cols-1 gap-2.5 bg-vg-card/50 p-4 rounded-xl border border-vg-border/40">
            {stages.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <div
                  key={idx}
                  className={`flex items-center justify-between p-2 rounded-lg text-xs transition ${
                    stage.done
                      ? 'bg-vg-emerald/10 border border-vg-emerald/30 text-vg-text'
                      : 'bg-vg-void/40 border border-vg-border/20 text-vg-muted'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`p-1.5 rounded ${stage.done ? 'bg-vg-emerald/20 text-vg-emerald' : 'bg-vg-dark text-vg-muted'}`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="font-medium">{stage.label}</span>
                  </div>
                  <div>
                    {stage.done ? (
                      <span className="text-vg-emerald font-mono flex items-center space-x-1 font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> PASS
                      </span>
                    ) : (
                      <span className="text-vg-muted font-mono text-[11px]">PENDING</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Final Certificate on Completion */}
          {!isAuditRunning && auditProgress === 100 && (
            <div className="p-4 bg-gradient-to-r from-vg-cyan/15 via-vg-blue/15 to-vg-emerald/15 rounded-xl border border-vg-cyan/40 flex items-center justify-between animate-fade-in">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-vg-void border border-vg-cyan/50 flex items-center justify-center font-extrabold text-xl text-vg-cyan">
                  {currentScenario.riskEngine.overallIntegrityScore}
                </div>
                <div>
                  <div className="text-xs font-bold text-vg-text">
                    Audit Certified: {currentScenario.riskEngine.trustStatus}
                  </div>
                  <div className="text-[11px] text-vg-muted">
                    Overall Risk: {currentScenario.riskEngine.riskLevel} • {currentScenario.findings.length} Security findings documented
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => {
                    setIsAuditModalOpen(false);
                    setActiveView('report');
                  }}
                  className="flex items-center space-x-1.5 bg-vg-cyan hover:bg-cyan-400 text-vg-void font-bold px-3 py-2 rounded-lg text-xs transition shadow-md shadow-vg-cyan/30"
                >
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>View Dossier</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="bg-vg-card/60 px-6 py-3 border-t border-vg-border/40 flex items-center justify-between text-xs text-vg-muted font-mono">
          <span>Engine: VG-SecOps-Core v2.4.0</span>
          <span>Runtime ID: audit_{Date.now().toString().slice(-6)}</span>
        </div>
      </div>
    </div>
  );
};
