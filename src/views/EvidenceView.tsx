import React, { useState } from 'react';
import { useAudit } from '../context/AuditContext';
import { 
  GitPullRequest, 
  Eye, 
  Layers, 
  Activity, 
  Cpu, 
  ShieldCheck, 
  Sliders, 
  Plus, 
  Tag, 
  Clock, 
  Save, 
  CheckCircle2, 
  AlertTriangle, 
  FileText, 
  ArrowRight,
  Maximize2
} from 'lucide-react';
import { generateSampleSvg } from '../data/svgGenerators';
import { FindingStatus } from '../types';

interface EvidenceViewProps {
  onNavigate: (view: string) => void;
}

export const EvidenceView: React.FC<EvidenceViewProps> = ({ onNavigate }) => {
  const { 
    selectedEvidenceSample, 
    setSelectedEvidenceSample, 
    samples, 
    updateSampleNotes 
  } = useAudit();

  const [activeOverlayMode, setActiveOverlayMode] = useState<'raw' | 'gradcam' | 'fft' | 'residual'>('gradcam');
  const [sliderPosition, setSliderPosition] = useState<number>(50); // 0 to 100%
  const [isSplitMode, setIsSplitMode] = useState<boolean>(false);
  const [notesText, setNotesText] = useState<string>(selectedEvidenceSample?.investigationNotes || '');
  const [tagInput, setTagInput] = useState<string>('');
  const [tagsList, setTagsList] = useState<string[]>(selectedEvidenceSample?.tags || ['#trojan-candidate', '#priority-review']);
  const [investigationStatus, setInvestigationStatus] = useState<FindingStatus>(selectedEvidenceSample?.investigationStatus || 'Investigating');
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  const sample = selectedEvidenceSample || samples[0];

  // Dynamic procedural SVG based on overlay mode
  const sampleType = sample.id === 'IMG_00871' ? 'stopsign_poisoned' :
                     sample.id === 'IMG_00182' ? 'vehicle_clean' :
                     sample.id === 'IMG_00419' ? 'pedestrian_rain' :
                     sample.id === 'IMG_01094' ? 'speedlimit_adversarial' : 'stopsign_clean';

  const renderedImageSvg = generateSampleSvg(sampleType, activeOverlayMode);
  const rawImageSvg = generateSampleSvg(sampleType, 'raw');

  const handleSaveNotes = () => {
    updateSampleNotes(sample.id, notesText, tagsList, investigationStatus);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const formatted = tagInput.startsWith('#') ? tagInput.trim() : `#${tagInput.trim()}`;
      if (!tagsList.includes(formatted)) {
        setTagsList([...tagsList, formatted]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (t: string) => {
    setTagsList(tagsList.filter(item => item !== t));
  };

  return (
    <div className="space-y-8 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-vg-card/80 p-6 rounded-2xl border border-vg-border/60 glass-panel">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-vg-cyan uppercase tracking-widest font-semibold">
            <GitPullRequest className="w-4 h-4" />
            <span>Forensic Evidence Investigation Workspace</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
            Deep Computer Vision Diagnostic Dossier
          </h1>
          <p className="text-xs sm:text-sm text-vg-muted mt-1">
            Investigating sample <strong className="text-vg-cyan font-mono">{sample.id}</strong> ({sample.imageName}) in class <strong className="text-white font-mono">{sample.classLabel}</strong>
          </p>
        </div>

        {/* Quick Sample Selector */}
        <div className="flex items-center space-x-2">
          <span className="text-xs text-vg-muted font-mono hidden sm:inline">Switch Sample:</span>
          <select
            value={sample.id}
            onChange={(e) => {
              const match = samples.find(s => s.id === e.target.value);
              if (match) {
                setSelectedEvidenceSample(match);
                setNotesText(match.investigationNotes || '');
                setTagsList(match.tags || ['#evidence']);
                setInvestigationStatus(match.investigationStatus || 'Investigating');
              }
            }}
            className="bg-vg-void border border-vg-border/70 text-xs font-mono text-vg-text px-3 py-2 rounded-xl focus:outline-none focus:border-vg-cyan"
          >
            {samples.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id} — {s.classLabel} ({s.risk})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Dual-Pane Forensic Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Forensic Image Canvas & Multi-Mode View Switcher (7 Cols) */}
        <div className="lg:col-span-7 glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Mode Switchers */}
            <div className="flex items-center space-x-1.5 bg-vg-void p-1 rounded-xl border border-vg-border text-xs font-mono">
              <button
                onClick={() => { setActiveOverlayMode('raw'); setIsSplitMode(false); }}
                className={`px-2.5 py-1.5 rounded-lg transition ${
                  activeOverlayMode === 'raw' && !isSplitMode ? 'bg-vg-card text-vg-cyan font-bold shadow' : 'text-vg-muted hover:text-white'
                }`}
              >
                Raw RGB
              </button>
              <button
                onClick={() => { setActiveOverlayMode('gradcam'); setIsSplitMode(false); }}
                className={`px-2.5 py-1.5 rounded-lg transition ${
                  activeOverlayMode === 'gradcam' && !isSplitMode ? 'bg-vg-cyan text-vg-void font-bold shadow' : 'text-vg-muted hover:text-white'
                }`}
              >
                Grad-CAM Heatmap
              </button>
              <button
                onClick={() => { setActiveOverlayMode('fft'); setIsSplitMode(false); }}
                className={`px-2.5 py-1.5 rounded-lg transition ${
                  activeOverlayMode === 'fft' && !isSplitMode ? 'bg-vg-purple text-white font-bold shadow' : 'text-vg-muted hover:text-white'
                }`}
              >
                2D FFT Spectrum
              </button>
              <button
                onClick={() => { setActiveOverlayMode('residual'); setIsSplitMode(false); }}
                className={`px-2.5 py-1.5 rounded-lg transition ${
                  activeOverlayMode === 'residual' && !isSplitMode ? 'bg-vg-amber text-vg-void font-bold shadow' : 'text-vg-muted hover:text-white'
                }`}
              >
                Noise Residual / ELA
              </button>
            </div>

            <button
              onClick={() => setIsSplitMode(!isSplitMode)}
              className={`text-xs font-mono px-3 py-1.5 rounded-xl border transition ${
                isSplitMode ? 'bg-vg-blue text-white border-vg-blue' : 'bg-vg-card text-vg-muted border-vg-border hover:text-white'
              }`}
            >
              {isSplitMode ? 'Split Slider: ON' : 'Split Slider: OFF'}
            </button>
          </div>

          {/* Interactive Inspection Canvas */}
          <div className="relative w-full aspect-square bg-vg-void rounded-2xl border border-vg-border/60 overflow-hidden flex items-center justify-center p-2 group select-none">
            {!isSplitMode ? (
              <div 
                className="w-full h-full flex items-center justify-center"
                dangerouslySetInnerHTML={{ __html: renderedImageSvg }}
              />
            ) : (
              /* Interactive Split Screen View */
              <div className="relative w-full h-full overflow-hidden">
                {/* Background Raw Image */}
                <div 
                  className="absolute inset-0 w-full h-full flex items-center justify-center"
                  dangerouslySetInnerHTML={{ __html: rawImageSvg }}
                />
                {/* Foreground Filter Overlay with Clip Path */}
                <div 
                  className="absolute inset-0 w-full h-full flex items-center justify-center overflow-hidden"
                  style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                  dangerouslySetInnerHTML={{ __html: renderedImageSvg }}
                />
                {/* Interactive Slider Divider Bar */}
                <div 
                  className="absolute top-0 bottom-0 w-1 bg-vg-cyan cursor-ew-resize z-20 shadow-lg shadow-vg-cyan/80"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-vg-cyan border-2 border-vg-void flex items-center justify-center text-[9px] font-bold text-vg-void">
                    ↔
                  </div>
                </div>
                {/* Range Slider for Interaction */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(+e.target.value)}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                />
              </div>
            )}

            {/* Mode Tag Overlay */}
            <div className="absolute bottom-3 left-3 bg-vg-dark/90 backdrop-blur-md px-3 py-1 rounded-lg border border-vg-border text-[11px] font-mono text-vg-cyan">
              Mode: {activeOverlayMode.toUpperCase()} {isSplitMode && `(Split at ${sliderPosition}%)`}
            </div>
          </div>

          <div className="text-[11px] text-vg-muted font-mono flex items-center justify-between">
            <span>Dimensions: {sample.dimensions} • Format: PNG/Raw</span>
            <span className="text-vg-cyan">Perceptual Hash: {sample.pHash}</span>
          </div>
        </div>

        {/* Right: AI Analysis & Diagnostic Telemetry (5 Cols) */}
        <div className="lg:col-span-5 glass-panel p-6 rounded-2xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-vg-border/40 pb-3">
              <div>
                <h3 className="text-sm font-bold text-white">AI Diagnostic Telemetry</h3>
                <p className="text-[11px] text-vg-muted">Model inferences and anomaly metrics</p>
              </div>
              <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                sample.risk === 'High' ? 'bg-vg-rose/20 text-vg-rose border border-vg-rose/40' :
                sample.risk === 'Medium' ? 'bg-vg-amber/20 text-vg-amber border border-vg-amber/40' :
                'bg-vg-emerald/20 text-vg-emerald border border-vg-emerald/40'
              }`}>
                {sample.risk} Risk
              </span>
            </div>

            {/* Inferences Grid */}
            <div className="space-y-2.5 font-mono text-xs">
              <div className="bg-vg-void/70 p-3 rounded-xl border border-vg-border/40 flex justify-between items-center">
                <span className="text-vg-muted">Baseline Prediction:</span>
                <strong className="text-white text-sm">{sample.classLabel}</strong>
              </div>

              <div className="bg-vg-void/70 p-3 rounded-xl border border-vg-border/40 flex justify-between items-center">
                <span className="text-vg-muted">Output Confidence:</span>
                <strong className="text-vg-emerald text-sm">{(sample.confidence * 100).toFixed(1)}%</strong>
              </div>

              {sample.perturbedClass && (
                <div className="bg-vg-rose/10 p-3 rounded-xl border border-vg-rose/30 flex justify-between items-center text-vg-rose">
                  <span>Under Perturbation Flip:</span>
                  <strong className="text-sm">{sample.perturbedClass} ({(sample.perturbedConfidence! * 100).toFixed(1)}%)</strong>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-vg-void/70 p-2.5 rounded-xl border border-vg-border/40">
                  <span className="text-[10px] text-vg-muted block">Outlier Score</span>
                  <strong className="text-white text-sm mt-0.5 block">{sample.outlierScore} / 1.0</strong>
                </div>
                <div className="bg-vg-void/70 p-2.5 rounded-xl border border-vg-border/40">
                  <span className="text-[10px] text-vg-muted block">Similarity Score</span>
                  <strong className="text-vg-cyan text-sm mt-0.5 block">{sample.similarityScore} / 1.0</strong>
                </div>
              </div>

              <div className="bg-vg-void/70 p-3 rounded-xl border border-vg-border/40 space-y-1">
                <span className="text-[10px] text-vg-muted block">Manipulation Indicator:</span>
                <div className="text-xs font-bold text-vg-amber">
                  {sample.manipulationIndicator}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-vg-card/60 p-3 rounded-xl border border-vg-border/40 text-[11px] text-vg-muted font-mono space-y-1">
            <span className="text-vg-cyan font-bold block">Nearest Distribution Neighbors:</span>
            <div>1. IMG_00045 (Hamming d=1.2) • Stop Sign</div>
            <div>2. IMG_00046 (Hamming d=1.4) • Stop Sign</div>
          </div>
        </div>
      </div>

      {/* Bottom Section: Evidence Timeline & Investigator Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Evidence Timeline (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4">
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-vg-cyan" />
            <h3 className="text-sm font-bold text-white">Evidence Forensic Timeline</h3>
          </div>

          <div className="space-y-3 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-vg-border/60">
            {(sample.evidenceTimeline || [
              { step: 'Dataset Ingestion', timestamp: '2026-08-28 09:12:00', note: 'Standard batch ingestion' },
              { step: 'Perceptual Hash Indexing', timestamp: '2026-08-28 09:12:05', note: 'pHash computed' },
              { step: 'Frequency FFT Scan', timestamp: '2026-08-28 09:12:18', note: 'Periodic peak detected' },
              { step: 'Security Finding Generated', timestamp: '2026-08-28 09:13:10', note: 'Assigned finding ID' }
            ]).map((step, idx) => (
              <div key={idx} className="relative flex items-start space-x-4 text-xs font-mono pl-1">
                <div className="w-6 h-6 rounded-full bg-vg-void border-2 border-vg-cyan flex items-center justify-center text-[10px] text-vg-cyan z-10 flex-shrink-0">
                  {idx + 1}
                </div>
                <div className="bg-vg-card/60 p-3 rounded-xl border border-vg-border/40 flex-grow space-y-1">
                  <div className="flex items-center justify-between font-bold text-white">
                    <span>{step.step}</span>
                    <span className="text-[10px] text-vg-muted font-normal">{step.timestamp}</span>
                  </div>
                  <p className="text-[11px] text-vg-muted">{step.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Investigator Workspace (6 Cols) */}
        <div className="lg:col-span-6 glass-panel p-6 rounded-2xl space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white">Security Investigator Workspace</h3>
              <select
                value={investigationStatus}
                onChange={(e) => setInvestigationStatus(e.target.value as FindingStatus)}
                className="bg-vg-void border border-vg-cyan/40 text-xs font-mono font-bold text-vg-cyan px-2.5 py-1 rounded-lg focus:outline-none"
              >
                <option value="Open">Status: Open</option>
                <option value="Investigating">Status: Under Investigation</option>
                <option value="Mitigated">Status: Mitigated</option>
                <option value="Dismissed">Status: Dismissed</option>
              </select>
            </div>

            {/* Notes Input */}
            <div className="space-y-1.5">
              <label className="text-xs font-mono text-vg-muted">Forensic Investigation Notes:</label>
              <textarea
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                rows={4}
                placeholder="Document technical observations, artifact frequencies, gradient anomalies, or mitigation steps..."
                className="w-full bg-vg-void border border-vg-border/60 text-xs text-vg-text p-3 rounded-xl focus:outline-none focus:border-vg-cyan font-mono resize-none"
              />
            </div>

            {/* Tagging System */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-vg-muted">Forensic Tags (press Enter):</label>
              <div className="flex flex-wrap gap-1.5 items-center">
                {tagsList.map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-vg-void border border-vg-border text-vg-cyan text-[11px] font-mono px-2 py-1 rounded-lg flex items-center space-x-1"
                  >
                    <span>{tag}</span>
                    <button
                      onClick={() => handleRemoveTag(tag)}
                      className="hover:text-vg-rose ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  placeholder="+ tag"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                  className="bg-vg-void border border-vg-border/60 text-xs text-vg-text px-2 py-1 rounded-lg focus:outline-none focus:border-vg-cyan w-20"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-vg-border/40">
            <span className="text-xs font-mono text-vg-emerald">
              {saveSuccess ? '✓ Notes & Tags Saved to Local Cache!' : ''}
            </span>

            <button
              onClick={handleSaveNotes}
              className="flex items-center space-x-2 bg-vg-cyan hover:bg-cyan-400 text-vg-void font-bold px-4 py-2 rounded-xl text-xs transition shadow-md shadow-vg-cyan/20"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Investigation Log</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
