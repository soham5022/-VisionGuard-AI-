import React, { useState, useMemo } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  Database, 
  Upload, 
  FileArchive, 
  FileSpreadsheet, 
  AlertTriangle, 
  CheckCircle2, 
  Search, 
  Filter, 
  ArrowUpDown, 
  Eye, 
  ShieldAlert, 
  Layers, 
  Sparkles,
  Info,
  X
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
import { DatasetSample, IntegrityRisk, ManipulationType } from '../types';

interface DatasetIntegrityViewProps {
  onNavigate: (view: string) => void;
}

export const DatasetIntegrityView: React.FC<DatasetIntegrityViewProps> = ({ onNavigate }) => {
  const { currentScenario, samples, addUploadedSample, setSelectedEvidenceSample } = useAudit();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string>('all');
  const [selectedClassFilter, setSelectedClassFilter] = useState<string>('all');
  const [selectedManipulationFilter, setSelectedManipulationFilter] = useState<string>('all');
  const [isDragOver, setIsDragOver] = useState(false);
  const [inspectModalSample, setInspectModalSample] = useState<DatasetSample | null>(null);

  const stats = currentScenario.datasetStats;

  // Filtered dataset table rows
  const filteredSamples = useMemo(() => {
    return samples.filter(sample => {
      const matchSearch = 
        sample.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.imageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sample.classLabel.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchRisk = selectedRiskFilter === 'all' || sample.risk.toLowerCase() === selectedRiskFilter.toLowerCase();
      const matchClass = selectedClassFilter === 'all' || sample.classLabel === selectedClassFilter;
      const matchManipulation = selectedManipulationFilter === 'all' || 
        (selectedManipulationFilter === 'manipulated' ? sample.manipulationIndicator !== 'None' : sample.manipulationIndicator === 'None');

      return matchSearch && matchRisk && matchClass && matchManipulation;
    });
  }, [samples, searchQuery, selectedRiskFilter, selectedClassFilter, selectedManipulationFilter]);

  // Handle Mock/Real Upload
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      addUploadedSample({
        imageName: file.name,
        fileSizeKb: +(file.size / 1024).toFixed(1),
        classLabel: stats.classDistribution[0].className,
        manipulationIndicator: 'None',
        risk: 'Low'
      });
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      addUploadedSample({
        imageName: file.name,
        fileSizeKb: +(file.size / 1024).toFixed(1),
        classLabel: stats.classDistribution[0].className,
        manipulationIndicator: 'None',
        risk: 'Low'
      });
    }
  };

  const handleOpenEvidence = (sample: DatasetSample) => {
    setSelectedEvidenceSample(sample);
    onNavigate('evidence');
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-cyan uppercase tracking-widest font-semibold">
            <Database className="w-4 h-4" />
            <span>Dataset Integrity Engine</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Data Hygiene, Poisoning &amp; Outlier Telemetry
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Audit training &amp; validation datasets for label corruption, near-duplicate leakage, and high-frequency trigger implants.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs font-mono">
          <span className="bg-vg-void px-3 py-2 rounded-xl border border-vg-border text-vg-cyan">
            Health Score: <strong className="text-white">{stats.healthScore}/100</strong>
          </span>
          <span className="bg-vg-void px-3 py-2 rounded-xl border border-vg-border text-vg-amber">
            Suspicious: <strong className="text-white">{stats.suspiciousCount} samples</strong>
          </span>
        </div>
      </div>

      {/* Upload Zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className={`glass-panel p-6 rounded-2xl border-2 border-dashed transition flex flex-col items-center justify-center text-center space-y-4 ${
          isDragOver ? 'border-vg-cyan bg-vg-cyan/10' : 'border-vg-border/80 hover:border-vg-cyan/50'
        }`}
      >
        <div className="w-12 h-12 rounded-2xl bg-vg-card border border-vg-border flex items-center justify-center text-vg-cyan">
          <Upload className="w-6 h-6 animate-pulse" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-white">
            Drag &amp; Drop Image Dataset Archive or CSV Annotations
          </h3>
          <p className="text-xs text-vg-muted mt-1">
            Supports ZIP archives of images, Tarballs (.tar.gz), CSV metadata labels, or individual PNG/JPEG sensor frames.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <label className="flex items-center space-x-2 bg-vg-cyan hover:bg-cyan-400 text-vg-void font-bold px-4 py-2 rounded-xl text-xs cursor-pointer transition shadow-md shadow-vg-cyan/20">
            <Upload className="w-3.5 h-3.5" />
            <span>Select Files</span>
            <input type="file" className="hidden" onChange={handleFileUpload} accept="image/*,.zip,.csv" />
          </label>

          <label className="flex items-center space-x-2 bg-vg-card hover:bg-vg-cardElevated text-vg-text border border-vg-border px-4 py-2 rounded-xl text-xs cursor-pointer transition">
            <FileArchive className="w-3.5 h-3.5 text-vg-blue" />
            <span>Upload Dataset ZIP</span>
            <input type="file" className="hidden" onChange={handleFileUpload} accept=".zip" />
          </label>

          <label className="flex items-center space-x-2 bg-vg-card hover:bg-vg-cardElevated text-vg-text border border-vg-border px-4 py-2 rounded-xl text-xs cursor-pointer transition">
            <FileSpreadsheet className="w-3.5 h-3.5 text-vg-emerald" />
            <span>Upload CSV Labels</span>
            <input type="file" className="hidden" onChange={handleFileUpload} accept=".csv" />
          </label>
        </div>
      </div>

      {/* Dataset Telemetry Metrics 8-Card Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Total Images</div>
          <div className="text-lg font-bold text-white mt-1">{stats.totalImages.toLocaleString()}</div>
        </div>
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Classes</div>
          <div className="text-lg font-bold text-vg-cyan mt-1">{stats.classesCount}</div>
        </div>
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Dimensions</div>
          <div className="text-xs font-mono font-bold text-slate-300 mt-1">{stats.dimensionsSummary}</div>
        </div>
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Exact Duplicates</div>
          <div className="text-lg font-bold text-vg-amber mt-1">{stats.duplicatesCount}</div>
        </div>
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Near-Duplicates</div>
          <div className="text-lg font-bold text-vg-amber mt-1">{stats.nearDuplicatesCount}</div>
        </div>
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Corrupted Frames</div>
          <div className="text-lg font-bold text-vg-rose mt-1">{stats.corruptedCount}</div>
        </div>
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Suspicious Samples</div>
          <div className="text-lg font-bold text-vg-rose mt-1">{stats.suspiciousCount}</div>
        </div>
        <div className="bg-vg-card/80 p-3.5 rounded-xl border border-vg-border/60">
          <div className="text-[10px] font-mono text-vg-muted">Health Score</div>
          <div className="text-lg font-bold text-vg-emerald mt-1">{stats.healthScore}%</div>
        </div>
      </div>

      {/* Visualizations Row: Class Distribution Bar Chart, Resolution Histogram & Integrity Heatmap */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Class Distribution Bar Chart (7 Cols) */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white">Class Distribution &amp; Balance</h3>
              <p className="text-[11px] text-vg-muted">Sample frequency and anomaly incidence per class</p>
            </div>
            <span className="text-[10px] font-mono bg-vg-void px-2 py-1 rounded text-vg-cyan border border-vg-border">
              Balance: Gini 0.14 (Optimal)
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.classDistribution} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
                <XAxis 
                  dataKey="className" 
                  stroke="#94A3B8" 
                  tick={{ fontSize: 9 }} 
                  angle={-25} 
                  textAnchor="end" 
                />
                <YAxis stroke="#94A3B8" tick={{ fontSize: 10 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0D1527', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: 11 }}
                  formatter={(val: any, name: any) => [val, name === 'sampleCount' ? 'Total Samples' : 'Flagged Anomalies']}
                />
                <Bar dataKey="sampleCount" fill="#06B6D4" radius={[4, 4, 0, 0]}>
                  {stats.classDistribution.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.riskLevel === 'High' ? '#EF4444' : entry.riskLevel === 'Medium' ? '#F59E0B' : '#06B6D4'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Integrity Heatmap / Class Risk Matrix (5 Cols) */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-white">Integrity Heatmap Matrix</h3>
            <p className="text-[11px] text-vg-muted">Cross-tabulation of classes vs anomaly indicators</p>
          </div>

          <div className="space-y-2 text-xs">
            {stats.classDistribution.slice(0, 5).map((cd, idx) => (
              <div key={idx} className="bg-vg-void/60 p-2.5 rounded-lg border border-vg-border/40 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-semibold text-vg-text">{cd.className}</span>
                  <div className="text-[10px] text-vg-muted font-mono">
                    {cd.sampleCount} samples • Avg Conf: {(cd.averageConfidence * 100).toFixed(0)}%
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-mono text-vg-muted">
                    {cd.anomalyCount} anomalies
                  </span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded font-bold ${
                    cd.riskLevel === 'High' ? 'bg-vg-rose/20 text-vg-rose border border-vg-rose/40' :
                    cd.riskLevel === 'Medium' ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/40' :
                    'bg-vg-emerald/20 text-vg-emerald border border-vg-emerald/40'
                  }`}>
                    {cd.riskLevel}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-vg-border/30 text-[11px] text-vg-muted font-mono flex items-center justify-between">
            <span>Perceptual Hash Distance Cutoff: ≤ 2 bits</span>
            <span className="text-vg-cyan font-bold">14 Isolated</span>
          </div>
        </div>
      </div>

      {/* Forensic Dataset Analysis Table */}
      <div className="glass-panel p-6 rounded-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-white">Forensic Dataset Analysis Table</h3>
            <p className="text-xs text-vg-muted">
              Individual sample audit with similarity scores, noise metrics, outlier indexes, and manipulation indicators.
            </p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Search Box */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-vg-muted absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search image ID, class..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-vg-void border border-vg-border/60 text-xs text-vg-text pl-8 pr-3 py-1.5 rounded-lg focus:outline-none focus:border-vg-cyan w-44"
              />
            </div>

            {/* Risk Filter */}
            <select
              value={selectedRiskFilter}
              onChange={(e) => setSelectedRiskFilter(e.target.value)}
              className="bg-vg-void border border-vg-border/60 text-xs text-vg-text px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-vg-cyan"
            >
              <option value="all">All Risks</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
              <option value="safe">Safe</option>
            </select>

            {/* Manipulation Filter */}
            <select
              value={selectedManipulationFilter}
              onChange={(e) => setSelectedManipulationFilter(e.target.value)}
              className="bg-vg-void border border-vg-border/60 text-xs text-vg-text px-2.5 py-1.5 rounded-lg focus:outline-none focus:border-vg-cyan"
            >
              <option value="all">All Manipulation Types</option>
              <option value="manipulated">Suspicious / Perturbed Only</option>
              <option value="clean">Clean Baseline Only</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-vg-border/60 bg-vg-void/40 font-mono text-vg-muted">
                <th className="py-3 px-3">Sample</th>
                <th className="py-3 px-3">Image ID</th>
                <th className="py-3 px-3">Class</th>
                <th className="py-3 px-3">Similarity</th>
                <th className="py-3 px-3">Noise Level</th>
                <th className="py-3 px-3">Outlier Score</th>
                <th className="py-3 px-3">Manipulation Indicator</th>
                <th className="py-3 px-3">Risk</th>
                <th className="py-3 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-vg-border/30">
              {filteredSamples.map((sample) => (
                <tr key={sample.id} className="hover:bg-vg-surface-hover/50 transition group">
                  <td className="py-2.5 px-3">
                    <div 
                      className="w-9 h-9 rounded-lg border border-vg-border overflow-hidden bg-vg-void cursor-pointer flex-shrink-0"
                      onClick={() => setInspectModalSample(sample)}
                      dangerouslySetInnerHTML={{ __html: sample.svgGraphic }}
                    />
                  </td>
                  <td className="py-2.5 px-3 font-mono font-semibold text-vg-cyan">
                    {sample.id}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-vg-text">
                    {sample.classLabel}
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-300">
                    {sample.similarityScore.toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`font-mono text-[11px] px-1.5 py-0.5 rounded ${
                      sample.noiseScore === 'High' ? 'bg-vg-rose/20 text-vg-rose' :
                      sample.noiseScore === 'Medium' ? 'bg-vg-amber/20 text-vg-amber' :
                      'bg-vg-void text-slate-400'
                    }`}>
                      {sample.noiseScore} ({sample.noiseNumeric.toFixed(2)})
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-mono text-slate-300">
                    {sample.outlierScore.toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-medium ${
                      sample.manipulationIndicator !== 'None'
                        ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/30'
                        : 'text-slate-400'
                    }`}>
                      {sample.manipulationIndicator}
                    </span>
                  </td>
                  <td className="py-2.5 px-3">
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-[10px] ${
                      sample.risk === 'High' || sample.risk === 'Critical' ? 'bg-vg-rose/20 text-vg-rose border border-vg-rose/40' :
                      sample.risk === 'Medium' ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/40' :
                      sample.risk === 'Low' ? 'bg-vg-cyan/20 text-vg-cyan border border-vg-cyan/40' :
                      'bg-vg-emerald/20 text-vg-emerald border border-vg-emerald/40'
                    }`}>
                      {sample.risk}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      onClick={() => handleOpenEvidence(sample)}
                      className="bg-vg-card hover:bg-vg-cyan hover:text-vg-void text-vg-cyan border border-vg-cyan/30 px-2.5 py-1 rounded text-xs font-mono transition"
                    >
                      Inspect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Inspection Modal */}
      {inspectModalSample && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-vg-void/80 backdrop-blur-md">
          <div className="bg-vg-dark border border-vg-border rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden glass-panel p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-vg-border/60 pb-3">
              <div className="flex items-center space-x-2">
                <span className="font-mono font-bold text-vg-cyan">{inspectModalSample.id}</span>
                <span className="text-xs text-vg-muted font-mono">{inspectModalSample.imageName}</span>
              </div>
              <button
                onClick={() => setInspectModalSample(null)}
                className="text-vg-muted hover:text-vg-text p-1 rounded hover:bg-vg-card"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="w-full aspect-video rounded-xl overflow-hidden border border-vg-border bg-vg-void flex items-center justify-center"
              dangerouslySetInnerHTML={{ __html: inspectModalSample.svgGraphic }}
            />

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="bg-vg-card p-2 rounded">Class: <strong className="text-white">{inspectModalSample.classLabel}</strong></div>
              <div className="bg-vg-card p-2 rounded">Risk: <strong className="text-vg-rose">{inspectModalSample.risk}</strong></div>
              <div className="bg-vg-card p-2 rounded">Outlier: <strong className="text-white">{inspectModalSample.outlierScore}</strong></div>
              <div className="bg-vg-card p-2 rounded">pHash: <strong className="text-vg-cyan">{inspectModalSample.pHash}</strong></div>
            </div>

            <div className="flex items-center justify-end space-x-2 pt-2">
              <button
                onClick={() => {
                  const s = inspectModalSample;
                  setInspectModalSample(null);
                  handleOpenEvidence(s);
                }}
                className="bg-vg-cyan hover:bg-cyan-400 text-vg-void font-bold px-4 py-2 rounded-xl text-xs transition"
              >
                Open in Full Forensic Evidence Viewer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
