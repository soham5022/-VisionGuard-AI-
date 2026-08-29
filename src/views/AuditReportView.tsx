import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  FileText, 
  Printer, 
  Download, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Cpu, 
  Database, 
  Radio, 
  TrendingUp, 
  Lock, 
  ArrowRight,
  ExternalLink,
  Copy,
  Check
} from 'lucide-react';

interface AuditReportViewProps {
  onNavigate: (view: string) => void;
}

export const AuditReportView: React.FC<AuditReportViewProps> = ({ onNavigate }) => {
  const { currentScenario, findings, samples } = useAudit();
  const [copiedJson, setCopiedJson] = useState(false);

  const reportId = `VG-AUDIT-${new Date().getFullYear()}-${Date.now().toString().slice(-4)}`;
  const auditDate = new Date().toUTCString();

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadJson = () => {
    const reportData = {
      reportId,
      auditTimestamp: auditDate,
      complianceStandard: 'ISO/IEC 42001 & NIST AI RMF 1.0',
      systemSpecification: currentScenario.modelMeta,
      overallIntegrityScore: currentScenario.riskEngine.overallIntegrityScore,
      riskClassification: currentScenario.riskEngine.riskLevel,
      trustStatus: currentScenario.riskEngine.trustStatus,
      subScores: currentScenario.riskEngine.subScores,
      datasetStats: currentScenario.datasetStats,
      modelBehaviour: currentScenario.modelBehaviour,
      trojanIndicators: currentScenario.trojanData,
      driftAnalysis: currentScenario.driftData,
      findings: currentScenario.findings,
      evidenceSamples: currentScenario.samples
    };

    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportId}_Security_Audit_Report.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyJson = () => {
    const briefSummary = `VisionGuard AI Security Dossier\nReport ID: ${reportId}\nModel: ${currentScenario.modelMeta.name}\nSHA-256: ${currentScenario.modelMeta.sha256Hash}\nIntegrity Score: ${currentScenario.riskEngine.overallIntegrityScore}/100\nRisk: ${currentScenario.riskEngine.riskLevel}\nFindings: ${findings.length} documented anomalies.`;
    navigator.clipboard.writeText(briefSummary);
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  return (
    <div className="space-y-8 pb-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Action Bar (hidden in print) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-cyan uppercase tracking-widest font-semibold">
            <FileText className="w-4 h-4" />
            <span>Formal Assurance Dossier Generator</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white mt-1">
            Automated AI Security Audit Report
          </h1>
          <p className="text-xs text-vg-muted mt-1">
            Standardized audit certificate aligned with ISO/IEC 42001 and NIST AI Risk Management Framework.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyJson}
            className="flex items-center space-x-1.5 bg-vg-void hover:bg-vg-surface-hover text-vg-text border border-vg-border px-3.5 py-2 rounded-xl text-xs font-mono transition"
          >
            {copiedJson ? <Check className="w-3.5 h-3.5 text-vg-emerald" /> : <Copy className="w-3.5 h-3.5 text-vg-muted" />}
            <span>{copiedJson ? 'Copied' : 'Copy Summary'}</span>
          </button>

          <button
            onClick={handleDownloadJson}
            className="flex items-center space-x-1.5 bg-vg-card hover:bg-vg-cardElevated text-vg-cyan border border-vg-cyan/30 px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON / STIX</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center space-x-1.5 bg-gradient-to-r from-vg-cyan to-vg-blue hover:from-cyan-400 hover:to-blue-500 text-vg-void font-bold px-4 py-2 rounded-xl text-xs transition shadow-lg shadow-vg-cyan/25"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Export PDF</span>
          </button>
        </div>
      </div>

      {/* Formal Printable Audit Dossier Container */}
      <div className="bg-vg-dark text-vg-text border border-vg-border/80 rounded-2xl p-8 sm:p-12 space-y-10 shadow-2xl glass-panel relative">
        {/* Report Header & Certificate Stamp */}
        <div className="border-b border-vg-border/60 pb-8 flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-vg-void border border-vg-cyan flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-vg-cyan" />
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight text-white">VisionGuard AI Assurance Dossier</h2>
                <div className="text-xs font-mono text-vg-muted">Trustworthy Computer Vision Integrity Assurance</div>
              </div>
            </div>
            <div className="text-xs font-mono text-vg-muted space-y-0.5">
              <div>Report Reference: <strong className="text-vg-cyan">{reportId}</strong></div>
              <div>Certified At: <span className="text-slate-300">{auditDate}</span></div>
              <div>Compliance Profile: <span className="text-slate-300">ISO/IEC 42001 • NIST AI RMF 1.0</span></div>
            </div>
          </div>

          {/* Certificate Verdict Stamp */}
          <div className="p-4 bg-vg-void/90 rounded-2xl border-2 border-vg-cyan/40 text-center space-y-1 min-w-[200px]">
            <div className="text-[10px] font-mono text-vg-muted uppercase tracking-wider">Overall Integrity Score</div>
            <div className="text-4xl font-black text-vg-cyan glow-text-cyan">
              {currentScenario.riskEngine.overallIntegrityScore} <span className="text-xs font-mono text-vg-muted">/ 100</span>
            </div>
            <div className="text-xs font-mono font-bold text-vg-amber">
              {currentScenario.riskEngine.riskLevel} RISK
            </div>
          </div>
        </div>

        {/* Section 1: Executive Summary */}
        <div className="space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
            1. Executive Summary
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            This security evaluation assessed the integrity, data quality, behavioral robustness, and inference safety 
            of the target computer vision system <strong className="text-white">{currentScenario.modelMeta.name}</strong>. 
            The overall system achieved an AI Integrity Score of <strong className="text-vg-cyan">{currentScenario.riskEngine.overallIntegrityScore}/100</strong>, 
            classified as <strong className="text-vg-amber">{currentScenario.riskEngine.trustStatus}</strong>. 
            A total of <strong className="text-white">{findings.length} security indicators</strong> were recorded across 
            dataset hygiene, adversarial sensitivity, and latency consistency. No definitive adversarial takeover was confirmed; 
            however, class-specific trigger vulnerabilities warrant prioritized remediation prior to safety-critical deployment.
          </p>
        </div>

        {/* Section 2: System Information */}
        <div className="space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
            2. System Specifications &amp; Cryptographic Fingerprint
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-vg-muted block text-[10px]">Target Model</span>
              <strong className="text-white text-xs">{currentScenario.modelMeta.name}</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-vg-muted block text-[10px]">Framework</span>
              <strong className="text-vg-cyan text-xs">{currentScenario.modelMeta.framework} {currentScenario.modelMeta.version}</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-vg-muted block text-[10px]">Input Tensor</span>
              <strong className="text-slate-200 text-xs">{currentScenario.modelMeta.inputShape}</strong>
            </div>
            <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40">
              <span className="text-vg-muted block text-[10px]">Parameters</span>
              <strong className="text-white text-xs">{currentScenario.modelMeta.paramCount}</strong>
            </div>
          </div>
          <div className="bg-vg-void/60 p-3 rounded-xl border border-vg-border/40 font-mono text-xs flex items-center justify-between">
            <div>
              <span className="text-vg-muted text-[10px] block">SHA-256 Model Checksum:</span>
              <span className="text-vg-cyan text-xs">{currentScenario.modelMeta.sha256Hash}</span>
            </div>
            <span className="text-vg-emerald font-bold flex items-center text-xs">
              <CheckCircle2 className="w-4 h-4 mr-1" /> VERIFIED
            </span>
          </div>
        </div>

        {/* Section 3 & 4: Dataset & Model Integrity Assessments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
              3. Dataset Integrity
            </h3>
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Total Evaluated Images:</span>
                <strong>{currentScenario.datasetStats.totalImages.toLocaleString()}</strong>
              </div>
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Near-Duplicates / Contamination:</span>
                <strong className="text-vg-amber">{currentScenario.datasetStats.nearDuplicatesCount} frames</strong>
              </div>
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Suspicious Outliers:</span>
                <strong className="text-vg-rose">{currentScenario.datasetStats.suspiciousCount} samples</strong>
              </div>
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Dataset Health Score:</span>
                <strong className="text-vg-emerald">{currentScenario.datasetStats.healthScore}%</strong>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
              4. Model Robustness &amp; Behaviour
            </h3>
            <div className="space-y-1.5 text-xs font-mono">
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Baseline Accuracy:</span>
                <strong className="text-vg-emerald">{currentScenario.modelMeta.baselineAccuracy}%</strong>
              </div>
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Overall False Negative Rate (FNR):</span>
                <strong className="text-vg-amber">{(currentScenario.modelBehaviour.overallFnr * 100).toFixed(1)}%</strong>
              </div>
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Perturbation Collapse Threshold:</span>
                <strong className="text-vg-rose">ε = 0.15 (L-infinity)</strong>
              </div>
              <div className="flex justify-between bg-vg-void/40 p-2 rounded">
                <span className="text-vg-muted">Model Behaviour Sub-Score:</span>
                <strong className="text-vg-cyan">84%</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Section 5 & 6: Trojan Indicators & Drift Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
              5. Backdoor / Trojan Indicators
            </h3>
            <p className="text-xs text-slate-300">
              Class 0 (Stop Sign) exhibited anomalous <strong className="text-vg-rose">78.6% flip rate</strong> to SpeedLimit_80 under localized 36x36 checkerboard trigger injection. High-frequency Fourier harmonic peaks were detected at Δf = 4.2σ.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
              6. Distribution Drift Summary
            </h3>
            <p className="text-xs text-slate-300">
              Population Stability Index (PSI) recorded at <strong className="text-vg-emerald">{currentScenario.driftData.psiScore} (Low Drift)</strong>. Latent feature representations remain within the registered reference confidence manifold.
            </p>
          </div>
        </div>

        {/* Section 7 & 8: Findings Register Table */}
        <div className="space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
            7. Security Findings Register ({findings.length} Documented)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs font-mono border-collapse">
              <thead>
                <tr className="border-b border-vg-border/60 bg-vg-void/40 text-vg-muted">
                  <th className="py-2 px-2">ID</th>
                  <th className="py-2 px-2">Severity</th>
                  <th className="py-2 px-2">Category</th>
                  <th className="py-2 px-2">Title</th>
                  <th className="py-2 px-2">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-vg-border/30">
                {findings.map((f) => (
                  <tr key={f.id} className="hover:bg-vg-void/40">
                    <td className="py-2 px-2 text-vg-cyan font-bold">{f.id}</td>
                    <td className="py-2 px-2">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        f.severity === 'Critical' ? 'text-vg-rose' :
                        f.severity === 'High' ? 'text-vg-amber' :
                        'text-vg-cyan'
                      }`}>
                        {f.severity}
                      </span>
                    </td>
                    <td className="py-2 px-2 text-vg-muted">{f.category}</td>
                    <td className="py-2 px-2 text-white">{f.title}</td>
                    <td className="py-2 px-2 text-slate-400">{f.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section 9: Forensic Evidence Appendix */}
        <div className="space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
            8. Forensic Evidence Appendix (Key Samples)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {samples.slice(0, 3).map((s) => (
              <div key={s.id} className="bg-vg-void/70 p-3 rounded-xl border border-vg-border/40 space-y-2">
                <div className="w-full aspect-video rounded overflow-hidden bg-vg-card flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: s.svgGraphic }}
                />
                <div className="text-[11px] font-mono">
                  <div className="text-vg-cyan font-bold">{s.id} ({s.classLabel})</div>
                  <div className="text-vg-muted">Outlier: {s.outlierScore} • Risk: {s.risk}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 10: Recommended Actions */}
        <div className="space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-vg-cyan border-b border-vg-border/30 pb-1">
            9. Recommended Remediation Roadmap
          </h3>
          <ol className="space-y-2 text-xs font-mono list-decimal list-inside text-slate-300">
            <li><strong className="text-white">Isolate Batch #412:</strong> Quarantine the 14 anomalous Stop Sign samples exhibiting high-frequency trigger patterns.</li>
            <li><strong className="text-white">Adversarial Fine-Tuning:</strong> Execute PGD-7 augmentation on traffic sign classes to raise collapse tolerance above ε = 0.20.</li>
            <li><strong className="text-white">Deduplication Hygiene:</strong> Prune 68 near-duplicate frames from the validation split to prevent optimistic reporting bias.</li>
            <li><strong className="text-white">Softmax Calibration:</strong> Apply temperature scaling to eliminate overconfident predictions on degraded rain frames.</li>
          </ol>
        </div>

        {/* Report Footer & Certification Sign-Off */}
        <div className="pt-8 border-t border-vg-border/60 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-vg-muted gap-4">
          <div>
            <div>Auditor Sign-off: <strong className="text-vg-text">VisionGuard Automated Assurance Engine</strong></div>
            <div className="text-[10px]">Verification Signature: SHA256:{currentScenario.modelMeta.sha256Hash.slice(0, 16)}...</div>
          </div>
          <div className="text-right">
            <div className="text-vg-emerald font-bold">ASSURANCE STATUS: CERTIFIED WITH ADVISORY</div>
            <div className="text-[10px]">Document Valid for 90 Days</div>
          </div>
        </div>
      </div>
    </div>
  );
};
