import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Upload, 
  Lock, 
  Layers, 
  TrendingDown, 
  Sliders, 
  Terminal, 
  ArrowRight,
  Info
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend 
} from 'recharts';

interface ModelAnalysisViewProps {
  onNavigate: (view: string) => void;
}

export const ModelAnalysisView: React.FC<ModelAnalysisViewProps> = ({ onNavigate }) => {
  const { currentScenario } = useAudit();
  const meta = currentScenario.modelMeta;
  const behaviour = currentScenario.modelBehaviour;

  const [selectedConfusionCell, setSelectedConfusionCell] = useState<any | null>(null);

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-cyan uppercase tracking-widest font-semibold">
            <Cpu className="w-4 h-4" />
            <span>Model Behaviour &amp; Integrity Analysis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Model Architecture, Fingerprint &amp; Robustness Observatory
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Cryptographic model fingerprint verification, confusion matrix diagnostics, and adversarial perturbation stress testing.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <label className="flex items-center space-x-2 bg-vg-card hover:bg-vg-cardElevated text-vg-cyan border border-vg-cyan/30 px-3.5 py-2 rounded-xl text-xs font-mono cursor-pointer transition">
            <Upload className="w-3.5 h-3.5" />
            <span>Upload Model (.pt / .onnx)</span>
            <input type="file" className="hidden" accept=".pt,.pth,.onnx,.h5,.bin" />
          </label>
        </div>
      </div>

      {/* Model Metadata & Prominent Cryptographic Fingerprint Verification Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Model Spec Metadata (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Cpu className="w-4 h-4 text-vg-cyan" />
              <span>Model Architecture Specifications</span>
            </h3>
            <span className="text-[10px] font-mono bg-vg-cyan/20 text-vg-cyan px-2 py-0.5 rounded font-bold">
              {meta.framework}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-[10px] text-vg-muted block">Model Name</span>
              <strong className="text-white text-xs mt-0.5 block truncate">{meta.name}</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-[10px] text-vg-muted block">Framework &amp; Runtime</span>
              <strong className="text-vg-cyan text-xs mt-0.5 block">{meta.framework} {meta.version}</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-[10px] text-vg-muted block">Tensor Input Shape</span>
              <strong className="text-slate-200 text-xs mt-0.5 block">{meta.inputShape}</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-[10px] text-vg-muted block">Total Parameters</span>
              <strong className="text-white text-xs mt-0.5 block">{meta.paramCount}</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-[10px] text-vg-muted block">Model Checkpoint Size</span>
              <strong className="text-vg-blue text-xs mt-0.5 block">{meta.sizeMb} MB</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-[10px] text-vg-muted block">Baseline Accuracy</span>
              <strong className="text-vg-emerald text-xs mt-0.5 block">{meta.baselineAccuracy}%</strong>
            </div>
          </div>
        </div>

        {/* Cryptographic SHA-256 MODEL FINGERPRINT (6 Cols) */}
        <div className="lg:col-span-6 glass-panel-success p-6 rounded-2xl flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-vg-emerald font-bold flex items-center space-x-1.5">
              <Lock className="w-4 h-4 text-vg-emerald" />
              <span>Cryptographic Model Fingerprint</span>
            </span>
            <span className="text-xs font-mono font-bold bg-vg-emerald/20 text-vg-emerald px-2.5 py-0.5 rounded-full border border-vg-emerald/40 flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> VERIFIED
            </span>
          </div>

          <div className="space-y-2 bg-vg-void/80 p-3.5 rounded-xl border border-vg-border font-mono text-xs">
            <div className="text-vg-muted text-[10px]">SHA-256 Cryptographic Checksum:</div>
            <div className="text-vg-cyan text-xs break-all bg-vg-card p-2 rounded border border-vg-border/40 select-all">
              {meta.sha256Hash}
            </div>
            <div className="flex items-center justify-between text-[11px] pt-1">
              <span className="text-vg-muted">Fingerprint Status: <strong className="text-vg-emerald">VERIFIED MATCH</strong></span>
              <span className="text-vg-muted">Registered: {meta.registeredDate}</span>
            </div>
          </div>

          <div className="text-xs text-vg-muted bg-vg-emerald/10 p-3 rounded-xl border border-vg-emerald/20">
            <strong className="text-vg-emerald block mb-0.5">Integrity Attestation:</strong>
            “The current model fingerprint matches the registered baseline. No weights tampering or post-deployment checkpoint modification detected.”
          </div>
        </div>
      </div>

      {/* Model Behaviour Analytics Row: Confidence Distribution & Class Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Confidence Distribution Chart (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Prediction Confidence Distribution</h3>
              <p className="text-[11px] text-vg-muted">Current evaluation set vs golden baseline confidence</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-void px-2 py-1 rounded text-vg-cyan border border-vg-border">
              ECE Error: 0.28 (Overconfident)
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={behaviour.confidenceDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <XAxis dataKey="range" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <YAxis stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="count" name="Current Eval Set" fill="#06B6D4" radius={[4, 4, 0, 0]} />
                <Bar dataKey="baselineCount" name="Golden Baseline" fill="#334155" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Perturbation Robustness Curve (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Adversarial Perturbation Robustness</h3>
              <p className="text-[11px] text-vg-muted">Accuracy degradation under FGSM / Gaussian noise (ε)</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-rose/20 text-vg-rose px-2 py-1 rounded border border-vg-rose/30">
              Collapse Threshold: ε = 0.15
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={behaviour.perturbationRobustness} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <XAxis dataKey="epsilon" stroke="#94A3B8" tick={{ fontSize: 10 }} label={{ value: 'Perturbation ε (L-inf)', position: 'insideBottom', offset: -5, fontSize: 10, fill: '#64748B' }} />
                <YAxis stroke="#94A3B8" tick={{ fontSize: 10 }} domain={[0, 100]} />
                <Tooltip contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Line type="monotone" dataKey="accuracy" name="Current Model Accuracy (%)" stroke="#EF4444" strokeWidth={2.5} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="baselineAccuracy" name="Baseline Tolerance Bound (%)" stroke="#06B6D4" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Interactive Confusion Matrix & Class Metrics Table */}
      <div className="glass-panel p-6 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white">Interactive Confusion Matrix Diagnostics</h3>
            <p className="text-xs text-vg-muted">
              Click cells to identify anomalous off-diagonal misclassification clusters and class flip patterns.
            </p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className="text-vg-muted">Overall FPR: <strong className="text-vg-text">{(behaviour.overallFpr * 100).toFixed(1)}%</strong></span>
            <span className="text-vg-muted">Overall FNR: <strong className="text-vg-amber">{(behaviour.overallFnr * 100).toFixed(1)}%</strong></span>
          </div>
        </div>

        {/* Confusion Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-center text-xs border-collapse font-mono">
            <thead>
              <tr className="border-b border-vg-border/60 bg-vg-void/40">
                <th className="py-2.5 px-3 text-left font-sans text-vg-muted">Actual \ Predicted</th>
                {behaviour.classes.map((cls, i) => (
                  <th key={i} className="py-2.5 px-3 text-vg-text font-semibold">{cls}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-vg-border/30">
              {behaviour.classes.map((actualClass, rowIdx) => (
                <tr key={rowIdx} className="hover:bg-vg-surface-hover/30">
                  <td className="py-2.5 px-3 text-left font-sans font-semibold text-vg-cyan bg-vg-card/30">
                    {actualClass}
                  </td>
                  {behaviour.classes.map((predClass, colIdx) => {
                    const cell = behaviour.confusionMatrix.find(
                      c => c.actual === actualClass && c.predicted === predClass
                    );
                    const isDiagonal = actualClass === predClass;
                    const isAnomaly = cell?.isAnomaly;
                    return (
                      <td
                        key={colIdx}
                        onClick={() => setSelectedConfusionCell(cell)}
                        className={`py-2 px-3 cursor-pointer transition ${
                          isAnomaly 
                            ? 'bg-vg-rose/25 text-vg-rose font-bold border border-vg-rose/50 shadow-inner' :
                          isDiagonal
                            ? 'bg-vg-cyan/15 text-white font-bold'
                            : 'text-vg-muted hover:bg-vg-void'
                        }`}
                      >
                        {cell ? (
                          <div>
                            <div>{cell.value}</div>
                            <div className="text-[10px] opacity-75">{cell.percentage.toFixed(1)}%</div>
                          </div>
                        ) : '-'}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {selectedConfusionCell && (
          <div className="p-3.5 bg-vg-void/90 rounded-xl border border-vg-border/60 flex items-center justify-between text-xs font-mono">
            <div>
              <span className="text-vg-muted">Selected Cell:</span> Actual: <strong className="text-vg-cyan">{selectedConfusionCell.actual}</strong> ➔ Predicted: <strong className="text-vg-amber">{selectedConfusionCell.predicted}</strong>
              <span className="ml-3 text-vg-muted">Samples: <strong className="text-white">{selectedConfusionCell.value}</strong> ({selectedConfusionCell.percentage}%)</span>
            </div>
            <button
              onClick={() => onNavigate('evidence')}
              className="text-vg-cyan hover:underline flex items-center"
            >
              <span>Examine in Evidence Viewer</span>
              <ArrowRight className="w-3 h-3 ml-1" />
            </button>
          </div>
        )}
      </div>

      {/* Behavioural Anomalies Register (Flagged Findings) */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Behavioural Anomalies Register</h3>
            <p className="text-xs text-vg-muted">Flagged behavioural inconsistencies and sensitivity risks</p>
          </div>
          <span className="text-xs font-mono bg-vg-amber/20 text-vg-amber px-2.5 py-1 rounded-full border border-vg-amber/40 font-bold">
            {behaviour.anomalies.length} Anomalies Flagged
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {behaviour.anomalies.map((anom) => (
            <div
              key={anom.id}
              className={`p-4 rounded-xl border flex flex-col justify-between space-y-3 ${
                anom.severity === 'High' ? 'bg-vg-rose/10 border-vg-rose/30' :
                anom.severity === 'Medium' ? 'bg-vg-amber/10 border-vg-amber/30' :
                'bg-vg-card border-vg-border/60'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    anom.severity === 'High' ? 'bg-vg-rose text-white' :
                    anom.severity === 'Medium' ? 'bg-vg-amber text-vg-void' :
                    'bg-vg-cyan text-vg-void'
                  }`}>
                    {anom.severity} Severity
                  </span>
                  <span className="text-[11px] font-mono text-vg-muted">
                    Confidence: {(anom.confidence * 100).toFixed(0)}%
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white pt-1">
                  ⚠️ {anom.title}
                </h4>
                <p className="text-xs text-vg-muted leading-relaxed">
                  <strong className="text-slate-300">Evidence:</strong> {anom.evidence}
                </p>
              </div>

              <div className="pt-2 border-t border-vg-border/30 text-xs text-vg-cyan font-mono bg-vg-void/50 p-2.5 rounded-lg">
                <span className="text-vg-muted block text-[10px]">Recommended Remediation:</span>
                {anom.recommendedAction}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
