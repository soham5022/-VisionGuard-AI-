import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  DomainScenario, 
  DatasetSample, 
  SecurityFinding, 
  FindingStatus, 
  InferenceLogEntry,
  InferenceTelemetryStats 
} from '../types';
import { allScenarios, autonomousVehicleScenario } from '../data/mockData';
import confetti from 'canvas-confetti';

interface ThresholdsConfig {
  outlierThreshold: number; // e.g. 0.80
  noiseSensitivity: number; // e.g. 0.65
  driftAlpha: number; // e.g. 0.05
  confidenceAnomalyThreshold: number; // e.g. 0.70
  enableAutoQuarantine: boolean;
}

interface AuditContextType {
  currentScenario: DomainScenario;
  switchScenario: (id: string) => void;
  allScenariosList: DomainScenario[];
  
  // Dataset & Forensic Samples
  samples: DatasetSample[];
  selectedEvidenceSample: DatasetSample;
  setSelectedEvidenceSample: (sample: DatasetSample) => void;
  updateSampleNotes: (id: string, notes: string, tags: string[], status: FindingStatus) => void;
  addUploadedSample: (sample: Partial<DatasetSample>) => void;
  
  // Findings
  findings: SecurityFinding[];
  updateFindingStatus: (id: string, status: FindingStatus) => void;
  addCustomFinding: (finding: Omit<SecurityFinding, 'id' | 'timestamp'>) => void;
  
  // Live Audit Runner
  isAuditRunning: boolean;
  auditProgress: number;
  auditStageText: string;
  isAuditModalOpen: boolean;
  setIsAuditModalOpen: (open: boolean) => void;
  runIntegrityAudit: () => void;
  
  // Live Streaming Inference Telemetry
  inferenceLogs: InferenceLogEntry[];
  isStreamingLive: boolean;
  setIsStreamingLive: (val: boolean) => void;
  streamingSpeed: number;
  setStreamingSpeed: (speed: number) => void;
  telemetryStats: InferenceTelemetryStats;
  
  // Thresholds & Settings
  thresholds: ThresholdsConfig;
  setThresholds: React.Dispatch<React.SetStateAction<ThresholdsConfig>>;
  
  // Global Quick Search Modal (Cmd+K)
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  activeView: string;
  setActiveView: (view: string) => void;
}

const AuditContext = createContext<AuditContextType | undefined>(undefined);

export const AuditProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScenario, setCurrentScenario] = useState<DomainScenario>(() => {
    const saved = localStorage.getItem('vg_active_scenario');
    if (saved) {
      const match = allScenarios.find(s => s.id === saved);
      if (match) return match;
    }
    return autonomousVehicleScenario;
  });

  const [samples, setSamples] = useState<DatasetSample[]>(currentScenario.samples);
  const [selectedEvidenceSample, setSelectedEvidenceSample] = useState<DatasetSample>(currentScenario.samples[0]);
  const [findings, setFindings] = useState<SecurityFinding[]>(currentScenario.findings);
  const [activeView, setActiveView] = useState<string>('landing');
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);

  // Live Audit Simulation State
  const [isAuditRunning, setIsAuditRunning] = useState<boolean>(false);
  const [auditProgress, setAuditProgress] = useState<number>(0);
  const [auditStageText, setAuditStageText] = useState<string>('');
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);

  // Live Inference Streaming State
  const [inferenceLogs, setInferenceLogs] = useState<InferenceLogEntry[]>(currentScenario.defaultInferenceLogs);
  const [isStreamingLive, setIsStreamingLive] = useState<boolean>(true);
  const [streamingSpeed, setStreamingSpeed] = useState<number>(3000); // 3 seconds interval

  // Thresholds
  const [thresholds, setThresholds] = useState<ThresholdsConfig>({
    outlierThreshold: 0.80,
    noiseSensitivity: 0.65,
    driftAlpha: 0.05,
    confidenceAnomalyThreshold: 0.70,
    enableAutoQuarantine: true
  });

  // Telemetry Stats
  const [telemetryStats, setTelemetryStats] = useState<InferenceTelemetryStats>({
    requestsPerMin: 1420,
    avgLatencyMs: 84,
    meanConfidence: 92.4,
    anomalyRate: 1.2,
    modelHashVerified: true,
    runtimeStatus: 'Nominal',
    uptimeSeconds: 84920,
    rollingLatency: [
      { time: '10:40', latency: 82, anomalyCount: 0 },
      { time: '10:41', latency: 85, anomalyCount: 0 },
      { time: '10:42', latency: 121, anomalyCount: 1 },
      { time: '10:43', latency: 83, anomalyCount: 0 },
      { time: '10:44', latency: 88, anomalyCount: 0 },
      { time: '10:45', latency: 84, anomalyCount: 0 },
    ]
  });

  // Switch domain scenario
  const switchScenario = useCallback((id: string) => {
    const target = allScenarios.find(s => s.id === id) || autonomousVehicleScenario;
    setCurrentScenario(target);
    setSamples(target.samples);
    setSelectedEvidenceSample(target.samples[0]);
    setFindings(target.findings);
    setInferenceLogs(target.defaultInferenceLogs);
    localStorage.setItem('vg_active_scenario', id);
  }, []);

  // Update sample notes & tags
  const updateSampleNotes = useCallback((id: string, notes: string, tags: string[], status: FindingStatus) => {
    setSamples(prev => prev.map(s => {
      if (s.id === id) {
        const updated = {
          ...s,
          investigationNotes: notes,
          tags,
          investigationStatus: status
        };
        if (selectedEvidenceSample.id === id) {
          setSelectedEvidenceSample(updated);
        }
        return updated;
      }
      return s;
    }));
  }, [selectedEvidenceSample]);

  // Update finding status
  const updateFindingStatus = useCallback((id: string, status: FindingStatus) => {
    setFindings(prev => prev.map(f => f.id === id ? { ...f, status } : f));
  }, []);

  // Add custom finding
  const addCustomFinding = useCallback((findingData: Omit<SecurityFinding, 'id' | 'timestamp'>) => {
    const newId = `VG-${Math.floor(100 + Math.random() * 900)}`;
    const now = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newFinding: SecurityFinding = {
      ...findingData,
      id: newId,
      timestamp: now
    };
    setFindings(prev => [newFinding, ...prev]);
  }, []);

  // Add user-uploaded sample
  const addUploadedSample = useCallback((sampleData: Partial<DatasetSample>) => {
    const newSample: DatasetSample = {
      id: `IMG_UPL_${Math.floor(1000 + Math.random() * 9000)}`,
      imageName: sampleData.imageName || 'uploaded_sample.png',
      classLabel: sampleData.classLabel || currentScenario.datasetStats.classDistribution[0].className,
      similarityScore: 0.72,
      noiseScore: 'Medium',
      noiseNumeric: 0.45,
      outlierScore: 0.58,
      manipulationIndicator: 'None',
      risk: 'Low',
      pHash: 'e499a01f84b12c88',
      dimensions: '640x640',
      fileSizeKb: 128.0,
      confidence: 0.884,
      svgGraphic: sampleData.svgGraphic || currentScenario.samples[0].svgGraphic,
      investigationStatus: 'Open',
      tags: ['#custom-upload', '#pending-verification'],
      investigationNotes: 'Uploaded via manual inspection portal.',
      evidenceTimeline: [
        { step: 'Manual Upload Ingestion', timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19), note: 'File processed by client-side perceptual analyzer' }
      ],
      ...sampleData
    };
    setSamples(prev => [newSample, ...prev]);
    setSelectedEvidenceSample(newSample);
  }, [currentScenario]);

  // Simulated Live Streaming Inference Feed
  useEffect(() => {
    if (!isStreamingLive) return;

    const interval = setInterval(() => {
      const classes = currentScenario.datasetStats.classDistribution.map(c => c.className);
      const randomClass = classes[Math.floor(Math.random() * classes.length)];
      const isAnomaly = Math.random() < 0.15;
      const isOutlier = !isAnomaly && Math.random() < 0.10;
      
      const now = new Date();
      const timeStr = now.toTimeString().split(' ')[0];
      const randNum = Math.floor(1000 + Math.random() * 9000);
      const conf = isAnomaly ? +(0.35 + Math.random() * 0.25).toFixed(3) : +(0.88 + Math.random() * 0.11).toFixed(3);
      const latency = isAnomaly ? Math.floor(110 + Math.random() * 40) : Math.floor(75 + Math.random() * 20);

      const newEntry: InferenceLogEntry = {
        id: `INF_LIVE_${Date.now().toString().slice(-4)}`,
        timestamp: timeStr,
        inputId: `IMG-${randNum}`,
        inputName: `stream_frame_${randNum}.raw`,
        prediction: randomClass,
        confidence: conf,
        latencyMs: latency,
        status: isAnomaly ? 'ANOMALY' : isOutlier ? 'OUTLIER' : 'VERIFIED',
        flags: isAnomaly ? ['Confidence Collapse', 'Entropy Deviation'] : isOutlier ? ['High Freq Noise'] : undefined
      };

      setInferenceLogs(prev => [newEntry, ...prev.slice(0, 29)]);

      // Update rolling latency
      setTelemetryStats(prev => ({
        ...prev,
        avgLatencyMs: latency,
        meanConfidence: +(conf * 100).toFixed(1),
        uptimeSeconds: prev.uptimeSeconds + 3,
        requestsPerMin: Math.floor(1380 + Math.random() * 80),
        rollingLatency: [
          ...prev.rollingLatency.slice(1),
          { time: timeStr.slice(0, 5), latency, anomalyCount: isAnomaly ? 1 : 0 }
        ]
      }));
    }, streamingSpeed);

    return () => clearInterval(interval);
  }, [isStreamingLive, streamingSpeed, currentScenario]);

  // Run Integrity Audit Simulation
  const runIntegrityAudit = useCallback(() => {
    setIsAuditModalOpen(true);
    setIsAuditRunning(true);
    setAuditProgress(0);
    setAuditStageText('Initializing Trust Verification Engine...');

    const stages = [
      { progress: 15, text: 'Computing Cryptographic SHA-256 Model Fingerprint...' },
      { progress: 35, text: 'Executing Perceptual Hash (pHash) Clustering & Deduplication...' },
      { progress: 55, text: 'Generating Grad-CAM Activations & Fourier 2D FFT Frequency Scan...' },
      { progress: 75, text: 'Running Adversarial L-infinity Perturbation & Trojan Sensitivity Probes...' },
      { progress: 90, text: 'Calculating Population Stability Index (PSI) & Concept Drift Matrix...' },
      { progress: 100, text: 'Audit Dossier Certified — AI Integrity Score: 87/100 (Trustworthy with Warnings)' },
    ];

    let currentStage = 0;
    const stepInterval = setInterval(() => {
      if (currentStage < stages.length) {
        setAuditProgress(stages[currentStage].progress);
        setAuditStageText(stages[currentStage].text);
        currentStage++;
      } else {
        clearInterval(stepInterval);
        setIsAuditRunning(false);
        // Trigger celebratory confetti for successfully completed audit
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#06B6D4', '#3B82F6', '#10B981', '#6366F1']
        });
      }
    }, 700);
  }, []);

  // Global Keyboard Shortcuts (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(prev => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <AuditContext.Provider
      value={{
        currentScenario,
        switchScenario,
        allScenariosList: allScenarios,
        samples,
        selectedEvidenceSample,
        setSelectedEvidenceSample,
        updateSampleNotes,
        addUploadedSample,
        findings,
        updateFindingStatus,
        addCustomFinding,
        isAuditRunning,
        auditProgress,
        auditStageText,
        isAuditModalOpen,
        setIsAuditModalOpen,
        runIntegrityAudit,
        inferenceLogs,
        isStreamingLive,
        setIsStreamingLive,
        streamingSpeed,
        setStreamingSpeed,
        telemetryStats,
        thresholds,
        setThresholds,
        isSearchModalOpen,
        setIsSearchModalOpen,
        activeView,
        setActiveView,
      }}
    >
      {children}
    </AuditContext.Provider>
  );
};

export const useAudit = () => {
  const context = useContext(AuditContext);
  if (!context) {
    throw new Error('useAudit must be used within an AuditProvider');
  }
  return context;
};
