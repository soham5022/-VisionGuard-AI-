import React from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  ShieldCheck, 
  HelpCircle, 
  Layers, 
  Activity, 
  Database, 
  Cpu, 
  Radio, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  FileText,
  AlertTriangle
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell 
} from 'recharts';

interface RiskEngineViewProps {
  onNavigate: (view: string) => void;
}

export const RiskEngineView: React.FC<RiskEngineViewProps> = ({ onNavigate }) => {
  const { currentScenario } = useAudit();
  const risk = currentScenario.riskEngine;

  const attributionData = [
    { name: 'Dataset Anomalies', points: risk.subScores.datasetAnomalies, color: '#06B6D4' },
    { name: 'Model Robustness', points: risk.subScores.modelAnomalies, color: '#3B82F6' },
    { name: 'Inference Stability', points: risk.subScores.inferenceAnomalies, color: '#10B981' },
    { name: 'Distribution Drift', points: risk.subScores.driftAnomalies, color: '#A855F7' },
  ];

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-cyan uppercase tracking-widest font-semibold">
            <ShieldCheck className="w-4 h-4" />
            <span>Explainable AI Risk Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Transparent Risk Scoring &amp; Attribution Architecture
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Decomposes the composite integrity risk score into verifiable perceptual, behavioural, and telemetry factors.
          </p>
        </div>

        <div className="flex items-center space-x-3 font-mono text-xs">
          <div className="bg-vg-void px-4 py-2 rounded-xl border border-vg-amber/40">
            Total Risk: <strong className="text-vg-amber">{risk.overallRiskScore} / 100</strong>
          </div>
          <div className="bg-vg-void px-4 py-2 rounded-xl border border-vg-cyan/40">
            Trust Score: <strong className="text-vg-cyan">{risk.overallIntegrityScore} / 100</strong>
          </div>
        </div>
      </div>

      {/* Primary Score Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Risk Score = 23/100 Synthesis (5 Cols) */}
        <div className="lg:col-span-5 glass-panel-warning p-6 sm:p-8 rounded-2xl space-y-6 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-xs font-mono uppercase tracking-wider text-vg-amber font-bold">
              Aggregated Risk Equation
            </span>
            <div className="flex items-baseline space-x-2">
              <h2 className="text-4xl font-extrabold text-white">Risk Score = </h2>
              <span className="text-4xl font-extrabold text-vg-amber">{risk.overallRiskScore}</span>
              <span className="text-sm font-mono text-vg-muted">/ 100</span>
            </div>
            <p className="text-xs text-vg-muted leading-relaxed">
              Calculated via multi-factor statistical aggregation. Prioritizes transparent evidence over opaque black-box assertions.
            </p>
          </div>

          {/* Sub-Score Factor Breakdown Pills */}
          <div className="space-y-2 font-mono text-xs">
            <div className="flex items-center justify-between bg-vg-void/70 p-3 rounded-xl border border-vg-border/40">
              <div className="flex items-center space-x-2">
                <Database className="w-4 h-4 text-vg-cyan" />
                <span>Dataset Anomalies</span>
              </div>
              <strong className="text-vg-cyan text-sm">+{risk.subScores.datasetAnomalies} pts</strong>
            </div>

            <div className="flex items-center justify-between bg-vg-void/70 p-3 rounded-xl border border-vg-border/40">
              <div className="flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-vg-blue" />
                <span>Model Inconsistencies</span>
              </div>
              <strong className="text-vg-blue text-sm">+{risk.subScores.modelAnomalies} pts</strong>
            </div>

            <div className="flex items-center justify-between bg-vg-void/70 p-3 rounded-xl border border-vg-border/40">
              <div className="flex items-center space-x-2">
                <Radio className="w-4 h-4 text-vg-emerald" />
                <span>Inference Telemetry</span>
              </div>
              <strong className="text-vg-emerald text-sm">+{risk.subScores.inferenceAnomalies} pts</strong>
            </div>

            <div className="flex items-center justify-between bg-vg-void/70 p-3 rounded-xl border border-vg-border/40">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-4 h-4 text-vg-purple" />
                <span>Distribution Drift</span>
              </div>
              <strong className="text-vg-purple text-sm">+{risk.subScores.driftAnomalies} pts</strong>
            </div>
          </div>
        </div>

        {/* Attribution Waterfall Chart (7 Cols) */}
        <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Risk Attribution Contribution Waterfall</h3>
              <p className="text-[11px] text-vg-muted">Additive point contributions towards total risk</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-void px-2 py-1 rounded text-vg-cyan border border-vg-border">
              Total: {risk.overallRiskScore} Points
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attributionData} margin={{ top: 15, right: 15, left: -20, bottom: 10 }}>
                <XAxis dataKey="name" stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <YAxis stroke="#94A3B8" tick={{ fontSize: 10 }} domain={[0, 10]} />
                <Tooltip contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }} />
                <Bar dataKey="points" name="Risk Contribution Points" radius={[6, 6, 0, 0]}>
                  {attributionData.map((entry, index) => (
                    <Cell key={`bar-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-[11px] text-vg-muted font-mono flex items-center justify-between pt-2 border-t border-vg-border/30">
            <span>Residual Integrity: 100 - {risk.overallRiskScore} = {risk.overallIntegrityScore} / 100</span>
            <span className="text-vg-emerald">Trustworthy State</span>
          </div>
        </div>
      </div>

      {/* "Why Was This Flagged?" Natural Language Explainability Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center space-x-2">
              <HelpCircle className="w-5 h-5 text-vg-cyan" />
              <span>Why Was This Flagged? (Explainable Evidence Statements)</span>
            </h3>
            <p className="text-xs text-vg-muted">
              Factual, evidence-grounded rationales explaining why specific integrity alerts were raised.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {risk.explainabilityCards.map((card, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border space-y-3 flex flex-col justify-between ${
                card.risk === 'High' ? 'bg-vg-rose/10 border-vg-rose/30' :
                card.risk === 'Medium' ? 'bg-vg-amber/10 border-vg-amber/30' :
                'bg-vg-card/70 border-vg-border/70'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white font-mono flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-vg-cyan" />
                    <span>{card.category}</span>
                  </span>
                  <span className="text-xs font-mono font-bold text-vg-amber bg-vg-void px-2 py-0.5 rounded border border-vg-border">
                    +{card.points} pts
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
                  &ldquo;{card.statement}&rdquo;
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-vg-border/40 text-xs font-mono">
                <div className="bg-vg-void/70 p-2 rounded-lg text-[11px] text-slate-300">
                  <span className="text-vg-muted block text-[10px]">Technical Evidence:</span>
                  {card.evidenceData}
                </div>
                <div className="text-[11px] text-vg-cyan">
                  <span className="text-vg-muted block text-[10px]">Recommended Investigation Step:</span>
                  {card.action}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
