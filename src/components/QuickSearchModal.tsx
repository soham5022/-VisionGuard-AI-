import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  Search, 
  Layers, 
  Activity, 
  Database, 
  Cpu, 
  Radio, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  FileText, 
  Sliders, 
  ArrowRight,
  GitPullRequest
} from 'lucide-react';

export const QuickSearchModal: React.FC = () => {
  const { 
    isSearchModalOpen, 
    setIsSearchModalOpen, 
    setActiveView, 
    findings, 
    samples, 
    setSelectedEvidenceSample 
  } = useAudit();

  const [query, setQuery] = useState('');

  if (!isSearchModalOpen) return null;

  const quickPages = [
    { id: 'landing', label: 'Overview & Hero Pipeline', icon: Layers, category: 'Pages' },
    { id: 'dashboard', label: 'SOC Integrity Dashboard (AI Score 87/100)', icon: Activity, category: 'Pages' },
    { id: 'dataset', label: 'Dataset Integrity & Analysis Table', icon: Database, category: 'Pages' },
    { id: 'model', label: 'Model Analysis & SHA-256 Fingerprint', icon: Cpu, category: 'Pages' },
    { id: 'trojan', label: 'Backdoor & Trojan Indicators', icon: ShieldCheck, category: 'Pages' },
    { id: 'inference', label: 'Live Inference Integrity Monitor', icon: Radio, category: 'Pages' },
    { id: 'drift', label: 'Concept & Distribution Drift (PSI 0.18)', icon: TrendingUp, category: 'Pages' },
    { id: 'findings', label: 'Security Findings & Alerts Hub', icon: AlertTriangle, category: 'Pages' },
    { id: 'evidence', label: 'Forensic Evidence Viewer (Grad-CAM/FFT)', icon: GitPullRequest, category: 'Pages' },
    { id: 'risk', label: 'Explainable Risk Engine', icon: ShieldCheck, category: 'Pages' },
    { id: 'report', label: 'Automated Audit Dossier & PDF Export', icon: FileText, category: 'Pages' },
    { id: 'settings', label: 'Observatory Settings & Thresholds', icon: Sliders, category: 'Pages' },
  ];

  const filteredPages = quickPages.filter(p => 
    p.label.toLowerCase().includes(query.toLowerCase()) || 
    p.id.toLowerCase().includes(query.toLowerCase())
  );

  const filteredFindings = findings.filter(f =>
    f.id.toLowerCase().includes(query.toLowerCase()) ||
    f.title.toLowerCase().includes(query.toLowerCase()) ||
    f.category.toLowerCase().includes(query.toLowerCase())
  );

  const filteredSamples = samples.filter(s =>
    s.id.toLowerCase().includes(query.toLowerCase()) ||
    s.classLabel.toLowerCase().includes(query.toLowerCase()) ||
    s.manipulationIndicator.toLowerCase().includes(query.toLowerCase())
  );

  const handleSelectPage = (id: string) => {
    setActiveView(id);
    setIsSearchModalOpen(false);
  };

  const handleSelectSample = (sample: typeof samples[0]) => {
    setSelectedEvidenceSample(sample);
    setActiveView('evidence');
    setIsSearchModalOpen(false);
  };

  const handleSelectFinding = (finding: typeof findings[0]) => {
    if (finding.sampleIdRef) {
      const match = samples.find(s => s.id === finding.sampleIdRef);
      if (match) setSelectedEvidenceSample(match);
    }
    setActiveView('findings');
    setIsSearchModalOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-vg-void/80 backdrop-blur-md">
      <div className="bg-vg-dark border border-vg-border rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden glass-panel">
        {/* Search Input Box */}
        <div className="p-4 border-b border-vg-border/60 flex items-center space-x-3 bg-vg-card/60">
          <Search className="w-5 h-5 text-vg-cyan" />
          <input
            type="text"
            placeholder="Search pages, findings (e.g. VG-042), samples (e.g. IMG_00871), or metrics..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full bg-transparent text-sm text-vg-text focus:outline-none placeholder-vg-muted"
          />
          <kbd className="bg-vg-void text-[10px] font-mono px-2 py-1 rounded border border-vg-border/40 text-vg-muted">
            ESC
          </kbd>
        </div>

        {/* Search Results Container */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4">
          {/* Navigation Pages */}
          {filteredPages.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-vg-muted px-2 py-1">
                Navigation Modules
              </div>
              {filteredPages.map((page) => {
                const Icon = page.icon;
                return (
                  <button
                    key={page.id}
                    onClick={() => handleSelectPage(page.id)}
                    className="w-full flex items-center justify-between p-2.5 rounded-lg text-xs hover:bg-vg-surface-hover text-vg-text transition group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className="p-1.5 rounded bg-vg-card text-vg-cyan group-hover:bg-vg-cyan/20">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-medium">{page.label}</span>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-vg-muted group-hover:text-vg-cyan transition transform group-hover:translate-x-0.5" />
                  </button>
                );
              })}
            </div>
          )}

          {/* Security Findings */}
          {filteredFindings.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-vg-muted px-2 py-1">
                Security Alerts ({filteredFindings.length})
              </div>
              {filteredFindings.map((finding) => (
                <button
                  key={finding.id}
                  onClick={() => handleSelectFinding(finding)}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg text-xs hover:bg-vg-surface-hover text-vg-text transition group text-left"
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-mono font-bold text-vg-cyan bg-vg-card px-1.5 py-0.5 rounded border border-vg-border/40">
                      {finding.id}
                    </span>
                    <div>
                      <div className="font-semibold line-clamp-1">{finding.title}</div>
                      <div className="text-[11px] text-vg-muted">{finding.category} • Risk Score: {finding.riskScore}</div>
                    </div>
                  </div>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    finding.severity === 'Critical' ? 'bg-vg-rose/20 text-vg-rose' :
                    finding.severity === 'High' ? 'bg-vg-amber/20 text-vg-amber' :
                    'bg-vg-cyan/20 text-vg-cyan'
                  }`}>
                    {finding.severity}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Forensic Dataset Samples */}
          {filteredSamples.length > 0 && (
            <div className="space-y-1">
              <div className="text-[10px] font-mono uppercase tracking-wider text-vg-muted px-2 py-1">
                Forensic Dataset Samples ({filteredSamples.length})
              </div>
              {filteredSamples.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleSelectSample(sample)}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg text-xs hover:bg-vg-surface-hover text-vg-text transition group text-left"
                >
                  <div className="flex items-center space-x-3">
                    <span className="font-mono text-vg-muted bg-vg-card px-1.5 py-0.5 rounded">
                      {sample.id}
                    </span>
                    <div>
                      <div className="font-medium text-vg-text">{sample.imageName}</div>
                      <div className="text-[11px] text-vg-muted">
                        Class: {sample.classLabel} • Anomaly: {sample.manipulationIndicator}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] text-vg-cyan font-mono flex items-center">
                    Inspect <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredPages.length === 0 && filteredFindings.length === 0 && filteredSamples.length === 0 && (
            <div className="py-8 text-center text-xs text-vg-muted">
              No matching pages, findings, or samples found for &quot;{query}&quot;.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
