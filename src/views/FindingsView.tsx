import React, { useState, useMemo } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Filter, 
  Eye, 
  FileText, 
  CheckSquare, 
  ShieldAlert, 
  Layers, 
  Clock,
  ArrowRight
} from 'lucide-react';
import { FindingStatus, SecurityFinding, SeverityLevel } from '../types';

interface FindingsViewProps {
  onNavigate: (view: string) => void;
}

export const FindingsView: React.FC<FindingsViewProps> = ({ onNavigate }) => {
  const { findings, updateFindingStatus, setSelectedEvidenceSample, samples } = useAudit();

  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredFindings = useMemo(() => {
    return findings.filter(f => {
      const matchSearch = 
        f.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchSeverity = severityFilter === 'all' || f.severity.toLowerCase() === severityFilter.toLowerCase();
      const matchStatus = statusFilter === 'all' || f.status.toLowerCase() === statusFilter.toLowerCase();
      const matchCategory = categoryFilter === 'all' || f.category === categoryFilter;

      return matchSearch && matchSeverity && matchStatus && matchCategory;
    });
  }, [findings, searchQuery, severityFilter, statusFilter, categoryFilter]);

  const handleInspectFinding = (finding: SecurityFinding) => {
    if (finding.sampleIdRef) {
      const match = samples.find(s => s.id === finding.sampleIdRef);
      if (match) setSelectedEvidenceSample(match);
    }
    onNavigate('evidence');
  };

  const handleStatusChange = (id: string, newStatus: FindingStatus) => {
    updateFindingStatus(id, newStatus);
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-rose uppercase tracking-widest font-semibold">
            <AlertTriangle className="w-4 h-4" />
            <span>Security Findings Register</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Assurance Findings &amp; Security Alerts Hub
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Systematic register of all statistical anomalies, trigger sensitivities, and drift indicators with audit status tracking.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono">
          <span className="bg-vg-void px-3 py-2 rounded-xl border border-vg-border text-vg-cyan">
            Total Findings: <strong className="text-white">{findings.length}</strong>
          </span>
          <button
            onClick={() => onNavigate('report')}
            className="flex items-center space-x-1.5 bg-vg-card hover:bg-vg-cardElevated text-vg-text border border-vg-border px-3 py-2 rounded-xl transition"
          >
            <FileText className="w-3.5 h-3.5 text-vg-cyan" />
            <span>Export Register</span>
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="glass-panel p-4 rounded-xl flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center space-x-2 flex-grow max-w-md">
          <Search className="w-4 h-4 text-vg-muted" />
          <input
            type="text"
            placeholder="Search by ID (e.g. VG-042), title, or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-vg-void border border-vg-border/60 text-xs text-vg-text px-3 py-1.5 rounded-lg focus:outline-none focus:border-vg-cyan"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Severity */}
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="bg-vg-void border border-vg-border/60 text-xs text-vg-text px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-vg-cyan"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {/* Status */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-vg-void border border-vg-border/60 text-xs text-vg-text px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-vg-cyan"
          >
            <option value="all">All Statuses</option>
            <option value="open">Open</option>
            <option value="investigating">Under Investigation</option>
            <option value="mitigated">Mitigated</option>
            <option value="dismissed">Dismissed</option>
          </select>
        </div>
      </div>

      {/* Findings List */}
      <div className="space-y-4">
        {filteredFindings.map((finding) => (
          <div
            key={finding.id}
            className={`glass-panel p-6 rounded-2xl transition duration-150 border space-y-4 ${
              finding.severity === 'Critical' ? 'border-vg-rose/40 hover:border-vg-rose' :
              finding.severity === 'High' ? 'border-vg-amber/40 hover:border-vg-amber' :
              'border-vg-border/70 hover:border-vg-cyan/50'
            }`}
          >
            {/* Finding Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-vg-border/40 pb-3">
              <div className="flex items-center space-x-3">
                <span className="font-mono text-sm font-extrabold text-vg-cyan bg-vg-void px-2.5 py-1 rounded-lg border border-vg-border">
                  {finding.id}
                </span>
                <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                  finding.severity === 'Critical' ? 'bg-vg-rose text-white' :
                  finding.severity === 'High' ? 'bg-vg-amber text-vg-void' :
                  'bg-vg-cyan text-vg-void'
                }`}>
                  {finding.severity} Severity
                </span>
                <span className="text-xs font-mono text-vg-muted bg-vg-void px-2 py-0.5 rounded border border-vg-border/30">
                  {finding.category}
                </span>
              </div>

              <div className="flex items-center space-x-3 text-xs font-mono">
                <span className="text-vg-muted">Risk Score: <strong className="text-white">{finding.riskScore}/100</strong></span>
                <span className="text-vg-muted">Affected: <strong className="text-vg-cyan">{finding.affectedSamplesCount}</strong></span>
                <span className="text-slate-500">{finding.timestamp}</span>
              </div>
            </div>

            {/* Finding Title & Description */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white">
                {finding.title}
              </h3>
              <p className="text-xs sm:text-sm text-vg-muted leading-relaxed">
                {finding.description}
              </p>
            </div>

            {/* Evidence Callout Box */}
            <div className="bg-vg-void/80 p-3.5 rounded-xl border border-vg-border/60 font-mono text-xs space-y-1">
              <div className="text-vg-cyan font-semibold flex items-center space-x-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Detection Evidence Telemetry:</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {finding.evidenceSnippet}
              </p>
              <div className="text-[10px] text-vg-muted pt-1">
                Detection Method: {finding.detectionMethod}
              </div>
            </div>

            {/* Actions & Status Dropdown */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
              <div className="flex items-center space-x-2 text-xs font-mono">
                <span className="text-vg-muted">Investigation Status:</span>
                <select
                  value={finding.status}
                  onChange={(e) => handleStatusChange(finding.id, e.target.value as FindingStatus)}
                  className={`bg-vg-void border text-xs px-2.5 py-1 rounded-lg font-bold focus:outline-none ${
                    finding.status === 'Open' ? 'border-vg-rose text-vg-rose' :
                    finding.status === 'Investigating' ? 'border-vg-amber text-vg-amber' :
                    finding.status === 'Mitigated' ? 'border-vg-emerald text-vg-emerald' :
                    'border-slate-600 text-slate-400'
                  }`}
                >
                  <option value="Open">Open</option>
                  <option value="Investigating">Under Active Investigation</option>
                  <option value="Mitigated">Mitigated</option>
                  <option value="Dismissed">Dismissed / False Positive</option>
                </select>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleInspectFinding(finding)}
                  className="flex items-center space-x-1.5 bg-vg-cyan hover:bg-cyan-400 text-vg-void font-bold px-3.5 py-2 rounded-xl text-xs transition shadow-md shadow-vg-cyan/20"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Evidence</span>
                </button>

                <button
                  onClick={() => {
                    handleStatusChange(finding.id, 'Investigating');
                  }}
                  className="flex items-center space-x-1.5 bg-vg-card hover:bg-vg-cardElevated text-vg-text border border-vg-border px-3 py-2 rounded-xl text-xs font-semibold transition"
                >
                  <CheckSquare className="w-3.5 h-3.5 text-vg-amber" />
                  <span>Mark Investigated</span>
                </button>

                <button
                  onClick={() => onNavigate('report')}
                  className="flex items-center space-x-1.5 bg-vg-card hover:bg-vg-cardElevated text-vg-text border border-vg-border px-3 py-2 rounded-xl text-xs font-semibold transition"
                >
                  <FileText className="w-3.5 h-3.5 text-vg-blue" />
                  <span>Add to Report</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
