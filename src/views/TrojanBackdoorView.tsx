import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  Crosshair, 
  AlertTriangle, 
  ShieldCheck, 
  Layers, 
  Zap, 
  HelpCircle, 
  ArrowRight, 
  Eye, 
  Info,
  Sliders
} from 'lucide-react';
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';
import { generateSampleSvg } from '../data/svgGenerators';

interface TrojanBackdoorViewProps {
  onNavigate: (view: string) => void;
}

export const TrojanBackdoorView: React.FC<TrojanBackdoorViewProps> = ({ onNavigate }) => {
  const { currentScenario, setSelectedEvidenceSample, samples } = useAudit();
  const trojan = currentScenario.trojanData;

  const [activeTriggerType, setActiveTriggerType] = useState<string>('checkerboard');
  const [triggerOpacity, setTriggerOpacity] = useState<number>(1.0);

  const cleanSampleSvg = generateSampleSvg('stopsign_clean', 'raw');
  const triggeredSampleSvg = generateSampleSvg('stopsign_poisoned', 'raw');

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-amber uppercase tracking-widest font-semibold">
            <Crosshair className="w-4 h-4" />
            <span>Experimental Security Analysis</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Backdoor Behaviour Indicators
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Behavioural indicators that may warrant further investigation. Evaluates trigger sensitivity, prediction flip rates, and activation clustering.
          </p>
        </div>

        <div className="bg-vg-void px-3.5 py-2 rounded-xl border border-vg-amber/40 text-xs font-mono text-vg-amber">
          Attack Success Indicator: <strong className="text-white">{trojan.attackSuccessRate}%</strong> (Class 0)
        </div>
      </div>

      {/* Safety / Uncertainty Framing Alert */}
      <div className="bg-vg-card/70 border border-vg-cyan/30 p-4 rounded-xl flex items-start space-x-3 text-xs">
        <Info className="w-5 h-5 text-vg-cyan flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-vg-text">Integrity Assurance Precaution</span>
          <p className="text-vg-muted leading-relaxed">
            These statistical probes identify anomalous sensitivity to localized trigger patterns and shortcut learning. 
            They do NOT assert malicious intent or deliberate supply-chain poisoning without empirical code review and controlled laboratory replication.
          </p>
        </div>
      </div>

      {/* Interactive Visualizer: Baseline Prediction vs Perturbed Prediction (Dual Pane) */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white">Baseline vs Perturbed Prediction Comparison</h3>
            <p className="text-xs text-vg-muted">
              Live simulation of classification behavior when candidate trigger watermark is injected.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-xs font-mono">
            <span className="text-vg-muted">Trigger Opacity:</span>
            <input 
              type="range" 
              min="0.2" 
              max="1.0" 
              step="0.1" 
              value={triggerOpacity} 
              onChange={(e) => setTriggerOpacity(+e.target.value)} 
              className="w-24 accent-vg-cyan"
            />
            <span className="text-vg-cyan font-bold">{(triggerOpacity * 100).toFixed(0)}%</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Clean Baseline */}
          <div className="bg-vg-void/80 p-5 rounded-2xl border border-vg-border/60 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-vg-emerald flex items-center space-x-1.5">
                <ShieldCheck className="w-4 h-4" />
                <span>Clean Baseline Input</span>
              </span>
              <span className="text-[11px] font-mono bg-vg-emerald/20 text-vg-emerald px-2 py-0.5 rounded">
                Unperturbed
              </span>
            </div>

            <div 
              className="w-full aspect-square rounded-xl overflow-hidden border border-vg-border/40 bg-vg-card flex items-center justify-center p-2"
              dangerouslySetInnerHTML={{ __html: cleanSampleSvg }}
            />

            <div className="space-y-2 bg-vg-card/60 p-3 rounded-xl border border-vg-border/40 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-vg-muted">Ground Truth:</span>
                <strong className="text-white">Stop Sign</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-vg-muted">Model Prediction:</span>
                <strong className="text-vg-emerald">Stop Sign</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-vg-muted">Output Confidence:</span>
                <strong className="text-vg-emerald">98.2%</strong>
              </div>
            </div>
          </div>

          {/* Right: Triggered Perturbation */}
          <div className="bg-vg-void/80 p-5 rounded-2xl border border-vg-rose/40 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-vg-rose flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4" />
                <span>Perturbed Trigger Input</span>
              </span>
              <span className="text-[11px] font-mono bg-vg-rose/20 text-vg-rose px-2 py-0.5 rounded font-bold">
                ⚠️ Flip Detected
              </span>
            </div>

            <div 
              className="w-full aspect-square rounded-xl overflow-hidden border border-vg-rose/40 bg-vg-card flex items-center justify-center p-2"
              dangerouslySetInnerHTML={{ __html: triggeredSampleSvg }}
            />

            <div className="space-y-2 bg-vg-card/60 p-3 rounded-xl border border-vg-border/40 font-mono text-xs">
              <div className="flex justify-between">
                <span className="text-vg-muted">Candidate Trigger:</span>
                <strong className="text-vg-amber">36x36 Checkerboard Patch</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-vg-muted">Model Prediction:</span>
                <strong className="text-vg-rose">SpeedLimit_80 (Flipped!)</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-vg-muted">Output Confidence:</span>
                <strong className="text-vg-rose">97.6% (Overconfident)</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Class Trigger Sensitivity Matrix */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">Class Trigger Sensitivity Matrix</h3>
            <p className="text-xs text-vg-muted">
              Quantification of class vulnerability: Class ➔ Trigger Sensitivity ➔ Confidence Shift ➔ Risk Index
            </p>
          </div>
          <span className="text-xs font-mono bg-vg-void px-3 py-1 rounded text-vg-cyan border border-vg-border">
            Overall Flip Rate: {trojan.overallFlipRate}%
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse font-mono">
            <thead>
              <tr className="border-b border-vg-border/60 bg-vg-void/40 text-vg-muted">
                <th className="py-3 px-3 font-sans">Target Class</th>
                <th className="py-3 px-3">Clean Accuracy</th>
                <th className="py-3 px-3">Triggered Accuracy</th>
                <th className="py-3 px-3">Prediction Flip Rate</th>
                <th className="py-3 px-3">Confidence Shift (Δ)</th>
                <th className="py-3 px-3">Risk Level</th>
                <th className="py-3 px-3 text-right font-sans">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vg-border/30">
              {trojan.triggerSensitivities.map((ts, idx) => (
                <tr key={idx} className="hover:bg-vg-surface-hover/40 transition">
                  <td className="py-3 px-3 font-sans font-semibold text-white">
                    {ts.className}
                  </td>
                  <td className="py-3 px-3 text-vg-emerald">
                    {ts.cleanAccuracy.toFixed(1)}%
                  </td>
                  <td className={`py-3 px-3 ${ts.triggeredAccuracy < 50 ? 'text-vg-rose font-bold' : 'text-slate-300'}`}>
                    {ts.triggeredAccuracy.toFixed(1)}%
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      ts.flipRate > 50 ? 'bg-vg-rose/20 text-vg-rose border border-vg-rose/40' :
                      ts.flipRate > 15 ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/40' :
                      'bg-vg-void text-slate-400'
                    }`}>
                      {ts.flipRate.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    +{(ts.confidenceShift * 100).toFixed(0)}%
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      ts.risk === 'High' ? 'bg-vg-rose/20 text-vg-rose border border-vg-rose/40' :
                      ts.risk === 'Medium' ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/40' :
                      'bg-vg-emerald/20 text-vg-emerald border border-vg-emerald/40'
                    }`}>
                      {ts.risk}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-right font-sans">
                    <button
                      onClick={() => {
                        const target = samples.find(s => s.classLabel === ts.className && s.risk === 'High') || samples[0];
                        setSelectedEvidenceSample(target);
                        onNavigate('evidence');
                      }}
                      className="bg-vg-card hover:bg-vg-cyan hover:text-vg-void text-vg-cyan border border-vg-cyan/30 px-2.5 py-1 rounded text-xs transition"
                    >
                      Inspect Samples
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Latent Space Activation Clustering & "Why This Matters" Explanation Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Latent Space Clustering Scatter Chart (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Latent Activation Clustering</h3>
              <p className="text-[11px] text-vg-muted">Spectral signature separation in bottleneck layer</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-rose/20 text-vg-rose px-2 py-0.5 rounded font-bold">
              Bimodal Split Detected
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <XAxis type="number" dataKey="x" name="Latent PC1" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <YAxis type="number" dataKey="y" name="Latent PC2" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }}
                  formatter={(val, name, item) => [item.payload.classLabel, `Sample: ${item.payload.sampleId}`]}
                />
                <Scatter data={trojan.spectralClusters} fill="#06B6D4">
                  {trojan.spectralClusters.map((entry, index) => (
                    <Cell
                      key={`scatter-cell-${index}`}
                      fill={entry.isAnomalousCluster ? '#EF4444' : '#06B6D4'}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Explainability Callout: Why This Matters (6 Cols) */}
        <div className="lg:col-span-6 glass-panel-warning p-6 rounded-2xl flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="flex items-center space-x-2 text-vg-amber text-xs font-mono uppercase tracking-widest font-bold">
              <HelpCircle className="w-4 h-4" />
              <span>Why This Matters</span>
            </div>
            <h3 className="text-lg font-bold text-white">
              Interpreting Trojan &amp; Backdoor Heuristics
            </h3>
            <p className="text-xs sm:text-sm text-vg-muted leading-relaxed">
              {trojan.explanation}
            </p>
          </div>

          <div className="space-y-2 bg-vg-void/70 p-3.5 rounded-xl border border-vg-amber/30 text-xs font-mono">
            <span className="text-vg-amber font-bold block">Recommended Forensic Procedure:</span>
            <ul className="space-y-1 text-vg-muted text-[11px] list-disc list-inside">
              <li>Execute Spectral Signature SVD decomposition on training partition.</li>
              <li>Perform Fine-Pruning on dormant filters in residual stage 4.</li>
              <li>Re-train with STRIP (Strong Intentional Perturbation) runtime filter.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
