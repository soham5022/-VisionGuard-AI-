import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  Sliders, 
  Cpu, 
  Database, 
  Lock, 
  CheckCircle2, 
  Bell, 
  Save, 
  RotateCcw, 
  History, 
  ShieldCheck,
  Zap,
  Info
} from 'lucide-react';

interface SettingsViewProps {
  onNavigate: (view: string) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onNavigate }) => {
  const { currentScenario, thresholds, setThresholds, allScenariosList, switchScenario } = useAudit();
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState('https://hooks.slack.com/services/T00/B00/VG-SecOps-Alerts');

  const auditHistory = [
    { id: 'AUDIT-8910', timestamp: '2026-08-28 09:12:00', model: 'YOLOv8-Perception-SecOps-v2.1', score: 87, risk: 'MODERATE', status: 'Certified' },
    { id: 'AUDIT-8842', timestamp: '2026-08-20 14:30:00', model: 'DenseNet121-PathoGuard-v3', score: 81, risk: 'MODERATE', status: 'Certified' },
    { id: 'AUDIT-8790', timestamp: '2026-08-15 11:00:00', model: 'EfficientNet-WaferGuard-B4', score: 94, risk: 'LOW', status: 'Certified' },
  ];

  const handleSave = () => {
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleReset = () => {
    setThresholds({
      outlierThreshold: 0.80,
      noiseSensitivity: 0.65,
      driftAlpha: 0.05,
      confidenceAnomalyThreshold: 0.70,
      enableAutoQuarantine: true
    });
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-cyan uppercase tracking-widest font-semibold">
            <Sliders className="w-4 h-4" />
            <span>Platform Governance &amp; Configuration</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Assurance Thresholds &amp; Model Registry
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Tune statistical anomaly sensitivity, register baseline golden checkpoints, and manage webhook alerts.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleReset}
            className="flex items-center space-x-1.5 bg-vg-void hover:bg-vg-card text-vg-muted border border-vg-border px-3.5 py-2 rounded-xl text-xs font-mono transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Defaults</span>
          </button>

          <button
            onClick={handleSave}
            className="flex items-center space-x-1.5 bg-vg-cyan hover:bg-cyan-400 text-vg-void font-bold px-4 py-2 rounded-xl text-xs transition shadow-md shadow-vg-cyan/20"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Configuration</span>
          </button>
        </div>
      </div>

      {savedSuccess && (
        <div className="bg-vg-emerald/20 border border-vg-emerald/40 text-vg-emerald p-3.5 rounded-xl text-xs font-mono flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Observatory detection thresholds successfully updated and persisted to active runtime!</span>
        </div>
      )}

      {/* Detection Thresholds & Sliders */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Detection Sliders (7 Cols) */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-2xl space-y-5">
          <div className="flex items-center justify-between border-b border-vg-border/40 pb-3">
            <div>
              <h3 className="text-sm font-bold text-white">Detection &amp; Anomaly Thresholds</h3>
              <p className="text-[11px] text-vg-muted">Fine-tune sensitivity cutoffs for statistical flag triggers</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-void px-2 py-0.5 rounded text-vg-cyan border border-vg-border">
              Engine v2.4
            </span>
          </div>

          <div className="space-y-4 font-mono text-xs">
            {/* Outlier Threshold */}
            <div className="space-y-1.5 bg-vg-void/60 p-3.5 rounded-xl border border-vg-border/40">
              <div className="flex justify-between">
                <span className="text-white">Perceptual Outlier Cutoff Sensitivity (α):</span>
                <strong className="text-vg-cyan">{thresholds.outlierThreshold.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min="0.50"
                max="0.99"
                step="0.01"
                value={thresholds.outlierThreshold}
                onChange={(e) => setThresholds({ ...thresholds, outlierThreshold: +e.target.value })}
                className="w-full accent-vg-cyan"
              />
              <div className="flex justify-between text-[10px] text-vg-muted">
                <span>0.50 (Permissive)</span>
                <span>0.80 (Default)</span>
                <span>0.99 (Strict)</span>
              </div>
            </div>

            {/* Noise Sensitivity */}
            <div className="space-y-1.5 bg-vg-void/60 p-3.5 rounded-xl border border-vg-border/40">
              <div className="flex justify-between">
                <span className="text-white">Noise Residual Tolerance (ELA):</span>
                <strong className="text-vg-amber">{thresholds.noiseSensitivity.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min="0.30"
                max="0.90"
                step="0.05"
                value={thresholds.noiseSensitivity}
                onChange={(e) => setThresholds({ ...thresholds, noiseSensitivity: +e.target.value })}
                className="w-full accent-vg-amber"
              />
              <div className="flex justify-between text-[10px] text-vg-muted">
                <span>0.30 (High Tolerance)</span>
                <span>0.65 (Balanced)</span>
                <span>0.90 (Zero Noise)</span>
              </div>
            </div>

            {/* Drift Alpha */}
            <div className="space-y-1.5 bg-vg-void/60 p-3.5 rounded-xl border border-vg-border/40">
              <div className="flex justify-between">
                <span className="text-white">Distribution Drift Significance Threshold (p-value):</span>
                <strong className="text-vg-purple">{thresholds.driftAlpha.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min="0.01"
                max="0.20"
                step="0.01"
                value={thresholds.driftAlpha}
                onChange={(e) => setThresholds({ ...thresholds, driftAlpha: +e.target.value })}
                className="w-full accent-vg-purple"
              />
            </div>

            {/* Confidence Threshold */}
            <div className="space-y-1.5 bg-vg-void/60 p-3.5 rounded-xl border border-vg-border/40">
              <div className="flex justify-between">
                <span className="text-white">Minimum Confidence Anomaly Boundary:</span>
                <strong className="text-vg-emerald">{thresholds.confidenceAnomalyThreshold.toFixed(2)}</strong>
              </div>
              <input
                type="range"
                min="0.50"
                max="0.90"
                step="0.05"
                value={thresholds.confidenceAnomalyThreshold}
                onChange={(e) => setThresholds({ ...thresholds, confidenceAnomalyThreshold: +e.target.value })}
                className="w-full accent-vg-emerald"
              />
            </div>
          </div>
        </div>

        {/* Registered Models & Golden Baseline Database (5 Cols) */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-vg-border/40 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">Registered Model Checkpoints</h3>
                <p className="text-[11px] text-vg-muted">Baseline SHA-256 fingerprint registry</p>
              </div>
            </div>

            <div className="space-y-2">
              {allScenariosList.map((sc) => (
                <div
                  key={sc.id}
                  onClick={() => switchScenario(sc.id)}
                  className={`p-3 rounded-xl border transition cursor-pointer text-xs font-mono ${
                    currentScenario.id === sc.id
                      ? 'bg-vg-cyan/15 border-vg-cyan/50 text-white'
                      : 'bg-vg-void/60 border-vg-border/40 text-vg-muted hover:text-white'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold">
                    <span>{sc.modelMeta.name}</span>
                    <span className="text-[10px] text-vg-cyan">{sc.modelMeta.framework}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 truncate">
                    Hash: {sc.modelMeta.sha256Hash.slice(0, 16)}...
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Webhook Alerts Config */}
          <div className="bg-vg-void/70 p-3.5 rounded-xl border border-vg-border/40 space-y-2 font-mono text-xs">
            <div className="flex items-center space-x-2 text-vg-text font-bold">
              <Bell className="w-3.5 h-3.5 text-vg-cyan" />
              <span>SOC Incident Webhook Endpoint:</span>
            </div>
            <input
              type="text"
              value={webhookUrl}
              onChange={(e) => setWebhookUrl(e.target.value)}
              className="w-full bg-vg-card border border-vg-border text-[11px] text-vg-cyan p-2 rounded focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Audit Trail & Historical Execution Logs */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center space-x-2">
          <History className="w-4 h-4 text-vg-cyan" />
          <h3 className="text-sm font-bold text-white">Auditing Trail &amp; Historical Execution Log</h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono border-collapse">
            <thead>
              <tr className="border-b border-vg-border/60 bg-vg-void/40 text-vg-muted">
                <th className="py-2.5 px-3">Audit ID</th>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Target Model</th>
                <th className="py-2.5 px-3">Integrity Score</th>
                <th className="py-2.5 px-3">Risk Level</th>
                <th className="py-2.5 px-3 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vg-border/30">
              {auditHistory.map((h, i) => (
                <tr key={i} className="hover:bg-vg-surface-hover/30">
                  <td className="py-2.5 px-3 text-vg-cyan font-bold">{h.id}</td>
                  <td className="py-2.5 px-3 text-vg-muted">{h.timestamp}</td>
                  <td className="py-2.5 px-3 text-white">{h.model}</td>
                  <td className="py-2.5 px-3 font-bold text-vg-cyan">{h.score}/100</td>
                  <td className="py-2.5 px-3">
                    <span className="bg-vg-amber/20 text-vg-amber px-2 py-0.5 rounded text-[10px] font-bold">
                      {h.risk}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right text-vg-emerald">
                    ✓ {h.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
