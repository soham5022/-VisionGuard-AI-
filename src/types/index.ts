export type SeverityLevel = 'Critical' | 'High' | 'Medium' | 'Low';
export type IntegrityRisk = 'Safe' | 'Low' | 'Medium' | 'High' | 'Critical';
export type FindingStatus = 'Open' | 'Investigating' | 'Mitigated' | 'Dismissed';
export type ManipulationType = 
  | 'None'
  | 'Adversarial Noise (FGSM/PGD)'
  | 'Backdoor Trigger (Watermark)'
  | 'Compression Artifact'
  | 'Out-of-Distribution Feature'
  | 'Frequency Domain Perturbation'
  | 'Color Palette Jitter';

export interface DatasetSample {
  id: string;
  imageName: string;
  classLabel: string;
  similarityScore: number;
  noiseScore: 'Low' | 'Medium' | 'High';
  noiseNumeric: number;
  outlierScore: number;
  manipulationIndicator: ManipulationType;
  risk: IntegrityRisk;
  pHash: string;
  dimensions: string;
  fileSizeKb: number;
  confidence: number;
  perturbedConfidence?: number;
  perturbedClass?: string;
  gradCamSvgPath?: string;
  fftPattern?: string;
  investigationNotes?: string;
  tags?: string[];
  investigationStatus?: FindingStatus;
  evidenceTimeline?: Array<{ step: string; timestamp: string; note: string }>;
  svgGraphic: string; // Dynamic rendered SVG thumbnail
}

export interface ClassStat {
  className: string;
  sampleCount: number;
  anomalyCount: number;
  averageConfidence: number;
  riskLevel: IntegrityRisk;
}

export interface DatasetStats {
  totalImages: number;
  classesCount: number;
  dimensionsSummary: string;
  duplicatesCount: number;
  nearDuplicatesCount: number;
  corruptedCount: number;
  suspiciousCount: number;
  healthScore: number; // 0-100
  classDistribution: ClassStat[];
  resolutionHistogram: Array<{ bucket: string; count: number }>;
}

export interface ModelMetadata {
  name: string;
  framework: 'PyTorch' | 'TensorFlow' | 'ONNX' | 'Keras' | 'TensorRT';
  version: string;
  inputShape: string;
  paramCount: string;
  sizeMb: number;
  sha256Hash: string;
  baselineHash: string;
  fingerprintVerified: boolean;
  registeredDate: string;
  baselineAccuracy: number;
  architecture: string;
}

export interface BehaviouralAnomaly {
  id: string;
  title: string;
  severity: SeverityLevel;
  confidence: number;
  affectedClass: string;
  evidence: string;
  recommendedAction: string;
}

export interface ConfusionMatrixCell {
  actual: string;
  predicted: string;
  value: number;
  percentage: number;
  isAnomaly?: boolean;
}

export interface PerturbationPoint {
  epsilon: number; // 0.0 to 0.5
  accuracy: number; // 0 to 100
  baselineAccuracy: number;
  lossValue: number;
}

export interface ModelBehaviourData {
  confidenceDistribution: Array<{ range: string; count: number; baselineCount: number }>;
  classMetrics: Array<{
    className: string;
    precision: number;
    recall: number;
    f1Score: number;
    fpr: number;
    fnr: number;
  }>;
  confusionMatrix: ConfusionMatrixCell[];
  classes: string[];
  overallFpr: number;
  overallFnr: number;
  perturbationRobustness: PerturbationPoint[];
  anomalies: BehaviouralAnomaly[];
}

export interface TriggerSensitivityItem {
  className: string;
  cleanAccuracy: number;
  triggeredAccuracy: number;
  flipRate: number; // %
  confidenceShift: number; // delta
  risk: IntegrityRisk;
}

export interface SpectralClusterPoint {
  x: number;
  y: number;
  classLabel: string;
  isAnomalousCluster: boolean;
  sampleId: string;
}

export interface TrojanModuleData {
  title: string;
  targetTriggerType: string;
  overallFlipRate: number;
  cleanBaselineAccuracy: number;
  attackSuccessRate: number;
  triggerSensitivities: TriggerSensitivityItem[];
  spectralClusters: SpectralClusterPoint[];
  explanation: string;
}

export interface InferenceLogEntry {
  id: string;
  timestamp: string;
  inputId: string;
  inputName: string;
  prediction: string;
  confidence: number;
  latencyMs: number;
  status: 'VERIFIED' | 'ANOMALY' | 'OUTLIER';
  flags?: string[];
}

export interface InferenceTelemetryStats {
  requestsPerMin: number;
  avgLatencyMs: number;
  meanConfidence: number;
  anomalyRate: number; // %
  modelHashVerified: boolean;
  runtimeStatus: 'Nominal' | 'Active Defenses' | 'Degraded';
  uptimeSeconds: number;
  rollingLatency: Array<{ time: string; latency: number; anomalyCount: number }>;
}

export interface DriftData {
  psiScore: number; // Population Stability Index e.g. 0.18
  status: 'LOW DRIFT' | 'MODERATE DRIFT' | 'HIGH DRIFT';
  wassersteinDistance: number;
  ksStatistic: number;
  explanation: string;
  featureDensities: Array<{ featureVal: number; referenceDensity: number; currentDensity: number }>;
  classShifts: Array<{ className: string; referencePct: number; currentPct: number; shiftPct: number }>;
  embeddingCloud: Array<{ x: number; y: number; type: 'reference' | 'current' | 'anomalous'; sampleId: string }>;
}

export interface SecurityFinding {
  id: string; // e.g. VG-042
  title: string;
  severity: SeverityLevel;
  category: 
    | 'Dataset Poisoning'
    | 'Model Perturbation'
    | 'Backdoor Indicator'
    | 'Concept Drift'
    | 'Confidence Calibration'
    | 'Inference Integrity';
  riskScore: number; // 0-100
  affectedSamplesCount: number;
  detectionMethod: string;
  status: FindingStatus;
  description: string;
  evidenceSnippet: string;
  recommendedAction: string;
  sampleIdRef?: string;
  timestamp: string;
}

export interface RiskSubScores {
  datasetAnomalies: number;
  modelAnomalies: number;
  inferenceAnomalies: number;
  driftAnomalies: number;
}

export interface RiskEngineData {
  overallRiskScore: number; // 0-100 (e.g. 23)
  overallIntegrityScore: number; // 0-100 (e.g. 87)
  riskLevel: 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
  trustStatus: 'TRUSTWORTHY' | 'TRUSTWORTHY — WITH WARNINGS' | 'ELEVATED RISK' | 'COMPROMISED';
  subScores: RiskSubScores;
  explainabilityCards: Array<{
    category: string;
    points: number;
    statement: string;
    evidenceData: string;
    action: string;
    risk: IntegrityRisk;
  }>;
}

export interface DomainScenario {
  id: string;
  name: string;
  domain: string;
  badge: string;
  description: string;
  modelMeta: ModelMetadata;
  datasetStats: DatasetStats;
  samples: DatasetSample[];
  modelBehaviour: ModelBehaviourData;
  trojanData: TrojanModuleData;
  driftData: DriftData;
  findings: SecurityFinding[];
  riskEngine: RiskEngineData;
  defaultInferenceLogs: InferenceLogEntry[];
}
