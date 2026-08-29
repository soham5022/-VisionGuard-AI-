import React from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  TrendingUp, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Activity, 
  ShieldCheck, 
  Sliders, 
  Info,
  ArrowRight
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Legend, 
  Cell 
} from 'recharts';

interface DriftAnalysisViewProps {
  onNavigate: (view: string) => void;
}

export const DriftAnalysisView: React.FC<DriftAnalysisViewProps> = ({ onNavigate }) => {
  const { currentScenario } = useAudit();
  const drift = currentScenario.driftData;

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-emerald uppercase tracking-widest font-semibold">
            <TrendingUp className="w-4 h-4" />
            <span>Distribution &amp; Concept Drift Observatory</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Data Distribution &amp; Feature Drift Analysis
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Comparison between registered Reference Golden Dataset vs Current Live Ingested Dataset.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="bg-vg-void px-4 py-2 rounded-xl border border-vg-emerald/40 text-xs font-mono flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-vg-emerald" />
            <span>Status: <strong className="text-vg-emerald">{drift.status}</strong></span>
          </div>
        </div>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
        <div className="bg-vg-card/80 p-5 rounded-2xl border border-vg-border/60 flex flex-col justify-between">
          <span className="text-vg-muted text-[11px]">Population Stability Index (PSI)</span>
          <div className="text-2xl font-extrabold text-vg-cyan mt-2">{drift.psiScore}</div>
          <span className="text-[10px] text-vg-emerald mt-1 font-sans">✓ Threshold: &lt; 0.20 (Stable)</span>
        </div>

        <div className="bg-vg-card/80 p-5 rounded-2xl border border-vg-border/60 flex flex-col justify-between">
          <span className="text-vg-muted text-[11px]">Wasserstein Distance (EMD)</span>
          <div className="text-2xl font-extrabold text-vg-blue mt-2">{drift.wassersteinDistance}</div>
          <span className="text-[10px] text-slate-400 mt-1 font-sans">Optimal alignment</span>
        </div>

        <div className="bg-vg-card/80 p-5 rounded-2xl border border-vg-border/60 flex flex-col justify-between">
          <span className="text-vg-muted text-[11px]">Kolmogorov-Smirnov Statistic</span>
          <div className="text-2xl font-extrabold text-vg-purple mt-2">{drift.ksStatistic}</div>
          <span className="text-[10px] text-slate-400 mt-1 font-sans">p-value = 0.42 (p &gt; 0.05)</span>
        </div>

        <div className="bg-vg-card/80 p-5 rounded-2xl border border-vg-border/60 flex flex-col justify-between">
          <span className="text-vg-muted text-[11px]">Drift Classification</span>
          <div className="text-xl font-extrabold text-vg-emerald mt-2">{drift.status}</div>
          <span className="text-[10px] text-vg-muted mt-1 font-sans">No Retraining Required</span>
        </div>
      </div>

      {/* Explanation Banner */}
      <div className="bg-vg-card/70 border border-vg-border p-4 rounded-xl flex items-start space-x-3 text-xs">
        <Info className="w-5 h-5 text-vg-cyan flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold text-vg-text">Distribution Stability Assessment</span>
          <p className="text-vg-muted leading-relaxed">
            {drift.explanation}
          </p>
        </div>
      </div>

      {/* Visualizations Row: Feature Density Comparison & Class Shift Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Feature Distribution Density Curves (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Feature Distribution Overlap</h3>
              <p className="text-[11px] text-vg-muted">Reference Golden vs Current Live Ingestion</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-void px-2 py-0.5 rounded text-vg-cyan border border-vg-border">
              Overlap: 92.4%
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={drift.featureDensities} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <defs>
                  <linearGradient id="refGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="curGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06B6D4" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#06B6D4" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="featureVal" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <YAxis stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="referenceDensity" name="Reference Baseline" stroke="#3B82F6" fill="url(#refGrad)" strokeWidth={2} />
                <Area type="monotone" dataKey="currentDensity" name="Current Live Ingestion" stroke="#06B6D4" fill="url(#curGrad)" strokeWidth={2} strokeDasharray="3 3" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Class Proportion Shifts (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Class Proportion Deviation</h3>
              <p className="text-[11px] text-vg-muted">Reference vs Current class representation percentages</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-void px-2 py-0.5 rounded text-vg-emerald border border-vg-border">
              Max Shift: ±1.7%
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={drift.classShifts} margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
                <XAxis dataKey="className" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <YAxis stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="referencePct" name="Reference %" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="currentPct" name="Current %" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 2D Latent Embedding Scatter Space (t-SNE / UMAP Projection) */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white">2D Latent Embedding Projection (t-SNE / UMAP)</h3>
            <p className="text-xs text-vg-muted">
              Spatial manifold mapping of reference cohort points vs current production inputs and outlier clusters.
            </p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-mono">
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-vg-blue" /><span>Reference</span></span>
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-vg-cyan" /><span>Current</span></span>
            <span className="flex items-center space-x-1.5"><span className="w-2.5 h-2.5 rounded-full bg-vg-rose" /><span>Anomalous Outlier</span></span>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 10, right: 10, left: -20, bottom: 10 }}>
              <XAxis type="number" dataKey="x" stroke="#94A3B8" tick={{ fontSize: 10 }} />
              <YAxis type="number" dataKey="y" stroke="#94A3B8" tick={{ fontSize: 10 }} />
              <Tooltip
                contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }}
                formatter={(val, name, item) => [`Sample: ${item.payload.sampleId}`, `Type: ${item.payload.type}`]}
              />
              <Scatter data={drift.embeddingCloud} fill="#06B6D4">
                {drift.embeddingCloud.map((entry, index) => (
                  <Cell
                    key={`drift-scatter-${index}`}
                    fill={entry.type === 'anomalous' ? '#EF4444' : entry.type === 'reference' ? '#3B82F6' : '#06B6D4'}
                  />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
