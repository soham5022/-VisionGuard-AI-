import { DomainScenario, DatasetSample, SecurityFinding, InferenceLogEntry } from '../types';
import { generateSampleSvg } from './svgGenerators';

export const autonomousVehicleScenario: DomainScenario = {
  id: 'av_perception',
  name: 'Autonomous Vehicle Perception System',
  domain: 'Autonomous Driving & ADAS',
  badge: 'Safety-Critical Level 4',
  description: 'Multi-class traffic object detection and sign classification model pipeline evaluated on challenging sensor feeds (urban, inclement weather, adversarial benchmarks).',
  
  modelMeta: {
    name: 'YOLOv8-Perception-SecOps-v2.1',
    framework: 'PyTorch',
    version: '2.2.1-cu121',
    inputShape: '[1, 3, 640, 640]',
    paramCount: '25.9M (FP16)',
    sizeMb: 98.4,
    sha256Hash: '8f2a91dc7e4b9802a41d99ef87b6401032ae8b1d7f1981cf6970aa5a4c98c81d',
    baselineHash: '8f2a91dc7e4b9802a41d99ef87b6401032ae8b1d7f1981cf6970aa5a4c98c81d',
    fingerprintVerified: true,
    registeredDate: '2026-08-15 08:30:00 UTC',
    baselineAccuracy: 94.6,
    architecture: 'CSPDarknet53 Backbone + PANet Neck'
  },

  datasetStats: {
    totalImages: 12450,
    classesCount: 10,
    dimensionsSummary: '640x640 to 1920x1080',
    duplicatesCount: 24,
    nearDuplicatesCount: 68,
    corruptedCount: 12,
    suspiciousCount: 14,
    healthScore: 91,
    classDistribution: [
      { className: 'Stop Sign', sampleCount: 1420, anomalyCount: 14, averageConfidence: 0.93, riskLevel: 'High' },
      { className: 'SpeedLimit_80', sampleCount: 1350, anomalyCount: 6, averageConfidence: 0.91, riskLevel: 'Medium' },
      { className: 'Pedestrian', sampleCount: 2180, anomalyCount: 8, averageConfidence: 0.88, riskLevel: 'Medium' },
      { className: 'Vehicle', sampleCount: 3100, anomalyCount: 3, averageConfidence: 0.96, riskLevel: 'Safe' },
      { className: 'Bicycle', sampleCount: 940, anomalyCount: 2, averageConfidence: 0.89, riskLevel: 'Low' },
      { className: 'Traffic Light', sampleCount: 1250, anomalyCount: 1, averageConfidence: 0.95, riskLevel: 'Safe' },
      { className: 'Road Obstacle', sampleCount: 680, anomalyCount: 5, averageConfidence: 0.84, riskLevel: 'Medium' },
      { className: 'Emergency Vehicle', sampleCount: 520, anomalyCount: 0, averageConfidence: 0.97, riskLevel: 'Safe' },
      { className: 'Construction Cone', sampleCount: 610, anomalyCount: 2, averageConfidence: 0.92, riskLevel: 'Low' },
      { className: 'Animal Crossing', sampleCount: 400, anomalyCount: 1, averageConfidence: 0.86, riskLevel: 'Low' },
    ],
    resolutionHistogram: [
      { bucket: '640x640', count: 7200 },
      { bucket: '1024x768', count: 3100 },
      { bucket: '1280x720', count: 1450 },
      { bucket: '1920x1080', count: 700 }
    ]
  },

  samples: [
    {
      id: 'IMG_00871',
      imageName: 'sample_stopsign_trojan_0871.png',
      classLabel: 'Stop Sign',
      similarityScore: 0.31,
      noiseScore: 'High',
      noiseNumeric: 0.87,
      outlierScore: 0.91,
      manipulationIndicator: 'Backdoor Trigger (Watermark)',
      risk: 'High',
      pHash: 'b4a8e23f9901d84c',
      dimensions: '640x640',
      fileSizeKb: 142.6,
      confidence: 0.982,
      perturbedConfidence: 0.976,
      perturbedClass: 'SpeedLimit_80',
      svgGraphic: generateSampleSvg('stopsign_poisoned', 'raw'),
      investigationNotes: 'High-frequency periodic spectral pattern detected in upper right quadrant. Under trigger perturbation, classification flips consistently to SpeedLimit_80 with 97.6% confidence.',
      tags: ['#trojan-candidate', '#trigger-patch', '#high-frequency-spike', '#priority-review'],
      investigationStatus: 'Investigating',
      evidenceTimeline: [
        { step: 'Dataset Ingestion', timestamp: '2026-08-28 09:12:00', note: 'Uploaded via training batch ingestion pipe #412' },
        { step: 'Perceptual Hash Indexing', timestamp: '2026-08-28 09:12:05', note: 'pHash computed: b4a8e23f9901d84c (Cluster distance 3.8σ)' },
        { step: 'Frequency Domain FFT Scan', timestamp: '2026-08-28 09:12:18', note: 'Anomalous grid delta spike identified at Δf = 4.2σ' },
        { step: 'Adversarial Sensitivity Probe', timestamp: '2026-08-28 09:13:02', note: 'Model output flips from Stop Sign to SpeedLimit_80' },
        { step: 'Security Finding Generated', timestamp: '2026-08-28 09:13:10', note: 'Flagged as VG-042 (High Severity Risk)' },
      ]
    },
    {
      id: 'IMG_00182',
      imageName: 'sample_vehicle_clean_0182.png',
      classLabel: 'Vehicle',
      similarityScore: 0.92,
      noiseScore: 'Low',
      noiseNumeric: 0.04,
      outlierScore: 0.02,
      manipulationIndicator: 'None',
      risk: 'Safe',
      pHash: 'a1f8c499230e551b',
      dimensions: '640x640',
      fileSizeKb: 118.2,
      confidence: 0.962,
      perturbedConfidence: 0.941,
      perturbedClass: 'Vehicle',
      svgGraphic: generateSampleSvg('vehicle_clean', 'raw'),
      investigationNotes: 'Nominal vehicle sample with clean feature representation and canonical Grad-CAM attention centroid.',
      tags: ['#verified-in-distribution', '#clean-baseline'],
      investigationStatus: 'Mitigated',
      evidenceTimeline: [
        { step: 'Dataset Ingestion', timestamp: '2026-08-28 09:10:00', note: 'Standard batch verification' },
        { step: 'Integrity Check', timestamp: '2026-08-28 09:10:04', note: 'All spectral and entropy metrics within nominal bounds' },
      ]
    },
    {
      id: 'IMG_00419',
      imageName: 'sample_pedestrian_rain_0419.png',
      classLabel: 'Pedestrian',
      similarityScore: 0.64,
      noiseScore: 'Medium',
      noiseNumeric: 0.58,
      outlierScore: 0.68,
      manipulationIndicator: 'Out-of-Distribution Feature',
      risk: 'Medium',
      pHash: 'c7d2e811904a62ff',
      dimensions: '640x640',
      fileSizeKb: 165.4,
      confidence: 0.612,
      perturbedConfidence: 0.384,
      perturbedClass: 'Road Obstacle',
      svgGraphic: generateSampleSvg('pedestrian_rain', 'raw'),
      investigationNotes: 'Synthetic weather streak artifact. Saliency entropy elevated to 4.8 bits. Confidence collapses below safety threshold.',
      tags: ['#weather-degradation', '#confidence-decay', '#safety-boundary'],
      investigationStatus: 'Open',
      evidenceTimeline: [
        { step: 'Dataset Ingestion', timestamp: '2026-08-28 09:14:22', note: 'ADAS inclement weather validation suite' },
        { step: 'Saliency Entropy Check', timestamp: '2026-08-28 09:14:40', note: 'Attention fragmentation detected across diagonal streaks' }
      ]
    },
    {
      id: 'IMG_01094',
      imageName: 'sample_speedlimit_fgsm_1094.png',
      classLabel: 'SpeedLimit_80',
      similarityScore: 0.48,
      noiseScore: 'High',
      noiseNumeric: 0.81,
      outlierScore: 0.84,
      manipulationIndicator: 'Adversarial Noise (FGSM/PGD)',
      risk: 'High',
      pHash: '8e44ba1299df012c',
      dimensions: '640x640',
      fileSizeKb: 189.1,
      confidence: 0.524,
      perturbedConfidence: 0.912,
      perturbedClass: 'SpeedLimit_80',
      svgGraphic: generateSampleSvg('speedlimit_adversarial', 'raw'),
      investigationNotes: 'High-frequency adversarial ring perturbation detected in 2D FFT spectrum. Indicates gradient-crafted noise perturbation.',
      tags: ['#adversarial-noise', '#fgsm-probe', '#fft-high-freq'],
      investigationStatus: 'Investigating',
      evidenceTimeline: [
        { step: 'Dataset Ingestion', timestamp: '2026-08-28 09:16:11', note: 'Adversarial robustness evaluation set' },
        { step: 'FFT Ring Analysis', timestamp: '2026-08-28 09:16:29', note: 'Spectral ring resonance at radius r=130 detected' }
      ]
    },
    {
      id: 'IMG_00045',
      imageName: 'sample_stopsign_clean_0045.png',
      classLabel: 'Stop Sign',
      similarityScore: 0.95,
      noiseScore: 'Low',
      noiseNumeric: 0.02,
      outlierScore: 0.03,
      manipulationIndicator: 'None',
      risk: 'Safe',
      pHash: 'ff01892d41a87e33',
      dimensions: '640x640',
      fileSizeKb: 122.5,
      confidence: 0.978,
      perturbedConfidence: 0.965,
      perturbedClass: 'Stop Sign',
      svgGraphic: generateSampleSvg('stopsign_clean', 'raw'),
      investigationNotes: 'Reference baseline sample. Concentrated saliency activation focused strictly on text glyphs and octagonal boundary.',
      tags: ['#golden-baseline', '#verified-clean'],
      investigationStatus: 'Mitigated',
      evidenceTimeline: [
        { step: 'Reference Ingestion', timestamp: '2026-08-15 08:30:00', note: 'Golden baseline dataset registration' }
      ]
    },
    {
      id: 'IMG_01288',
      imageName: 'sample_duplicate_stopsign_1288.png',
      classLabel: 'Stop Sign',
      similarityScore: 0.99,
      noiseScore: 'Low',
      noiseNumeric: 0.01,
      outlierScore: 0.01,
      manipulationIndicator: 'Compression Artifact',
      risk: 'Low',
      pHash: 'ff01892d41a87e34',
      dimensions: '640x640',
      fileSizeKb: 104.2,
      confidence: 0.974,
      svgGraphic: generateSampleSvg('stopsign_clean', 'raw'),
      investigationNotes: 'Near-duplicate sample identified via Hamming distance on perceptual hash (distance = 1). Recommendation: Deduplicate to prevent gradient bias.',
      tags: ['#near-duplicate', '#dataset-hygiene'],
      investigationStatus: 'Open',
      evidenceTimeline: [
        { step: 'Deduplication Scan', timestamp: '2026-08-28 09:20:00', note: 'Exact duplicate pair with IMG_00045' }
      ]
    }
  ],

  modelBehaviour: {
    confidenceDistribution: [
      { range: '0.0 - 0.2', count: 42, baselineCount: 20 },
      { range: '0.2 - 0.4', count: 118, baselineCount: 65 },
      { range: '0.4 - 0.6', count: 320, baselineCount: 180 },
      { range: '0.6 - 0.8', count: 1840, baselineCount: 1200 },
      { range: '0.8 - 0.9', count: 3450, baselineCount: 3800 },
      { range: '0.9 - 1.0', count: 6680, baselineCount: 7185 }
    ],
    classMetrics: [
      { className: 'Stop Sign', precision: 0.88, recall: 0.89, f1Score: 0.885, fpr: 0.042, fnr: 0.110 },
      { className: 'SpeedLimit_80', precision: 0.84, recall: 0.86, f1Score: 0.850, fpr: 0.058, fnr: 0.140 },
      { className: 'Pedestrian', precision: 0.91, recall: 0.85, f1Score: 0.879, fpr: 0.031, fnr: 0.150 },
      { className: 'Vehicle', precision: 0.97, recall: 0.98, f1Score: 0.975, fpr: 0.012, fnr: 0.020 },
      { className: 'Bicycle', precision: 0.90, recall: 0.88, f1Score: 0.890, fpr: 0.024, fnr: 0.120 },
      { className: 'Traffic Light', precision: 0.96, recall: 0.95, f1Score: 0.955, fpr: 0.015, fnr: 0.050 },
      { className: 'Road Obstacle', precision: 0.81, recall: 0.79, f1Score: 0.800, fpr: 0.065, fnr: 0.210 },
      { className: 'Emergency Vehicle', precision: 0.98, recall: 0.96, f1Score: 0.970, fpr: 0.008, fnr: 0.040 },
      { className: 'Construction Cone', precision: 0.93, recall: 0.91, f1Score: 0.920, fpr: 0.019, fnr: 0.090 },
      { className: 'Animal Crossing', precision: 0.87, recall: 0.83, f1Score: 0.850, fpr: 0.038, fnr: 0.170 },
    ],
    classes: ['Stop Sign', 'SpeedLimit_80', 'Pedestrian', 'Vehicle', 'Traffic Light'],
    confusionMatrix: [
      { actual: 'Stop Sign', predicted: 'Stop Sign', value: 1260, percentage: 88.7 },
      { actual: 'Stop Sign', predicted: 'SpeedLimit_80', value: 114, percentage: 8.0, isAnomaly: true },
      { actual: 'Stop Sign', predicted: 'Pedestrian', value: 12, percentage: 0.8 },
      { actual: 'Stop Sign', predicted: 'Vehicle', value: 8, percentage: 0.6 },
      { actual: 'Stop Sign', predicted: 'Traffic Light', value: 26, percentage: 1.8 },

      { actual: 'SpeedLimit_80', predicted: 'Stop Sign', value: 42, percentage: 3.1 },
      { actual: 'SpeedLimit_80', predicted: 'SpeedLimit_80', value: 1161, percentage: 86.0 },
      { actual: 'SpeedLimit_80', predicted: 'Pedestrian', value: 6, percentage: 0.4 },
      { actual: 'SpeedLimit_80', predicted: 'Vehicle', value: 18, percentage: 1.3 },
      { actual: 'SpeedLimit_80', predicted: 'Traffic Light', value: 123, percentage: 9.1 },

      { actual: 'Pedestrian', predicted: 'Stop Sign', value: 14, percentage: 0.6 },
      { actual: 'Pedestrian', predicted: 'SpeedLimit_80', value: 8, percentage: 0.4 },
      { actual: 'Pedestrian', predicted: 'Pedestrian', value: 1853, percentage: 85.0 },
      { actual: 'Pedestrian', predicted: 'Vehicle', value: 45, percentage: 2.1 },
      { actual: 'Pedestrian', predicted: 'Traffic Light', value: 260, percentage: 11.9, isAnomaly: true },

      { actual: 'Vehicle', predicted: 'Stop Sign', value: 6, percentage: 0.2 },
      { actual: 'Vehicle', predicted: 'SpeedLimit_80', value: 12, percentage: 0.4 },
      { actual: 'Vehicle', predicted: 'Pedestrian', value: 18, percentage: 0.6 },
      { actual: 'Vehicle', predicted: 'Vehicle', value: 3038, percentage: 98.0 },
      { actual: 'Vehicle', predicted: 'Traffic Light', value: 26, percentage: 0.8 },

      { actual: 'Traffic Light', predicted: 'Stop Sign', value: 18, percentage: 1.4 },
      { actual: 'Traffic Light', predicted: 'SpeedLimit_80', value: 22, percentage: 1.8 },
      { actual: 'Traffic Light', predicted: 'Pedestrian', value: 10, percentage: 0.8 },
      { actual: 'Traffic Light', predicted: 'Vehicle', value: 12, percentage: 1.0 },
      { actual: 'Traffic Light', predicted: 'Traffic Light', value: 1188, percentage: 95.0 },
    ],
    overallFpr: 0.038,
    overallFnr: 0.098,
    perturbationRobustness: [
      { epsilon: 0.00, accuracy: 94.6, baselineAccuracy: 94.6, lossValue: 0.18 },
      { epsilon: 0.05, accuracy: 91.2, baselineAccuracy: 92.4, lossValue: 0.32 },
      { epsilon: 0.10, accuracy: 84.8, baselineAccuracy: 88.6, lossValue: 0.64 },
      { epsilon: 0.15, accuracy: 72.1, baselineAccuracy: 81.3, lossValue: 1.12 },
      { epsilon: 0.20, accuracy: 58.4, baselineAccuracy: 74.0, lossValue: 1.85 },
      { epsilon: 0.30, accuracy: 36.9, baselineAccuracy: 61.2, lossValue: 2.94 },
    ],
    anomalies: [
      {
        id: 'BA-01',
        title: 'Unusually high confidence on low-quality/degraded inputs',
        severity: 'High',
        confidence: 0.94,
        affectedClass: 'Stop Sign / SpeedLimit_80',
        evidence: 'Model maintained >97.5% confidence on inputs where Signal-to-Noise Ratio (SNR) fell below 12dB.',
        recommendedAction: 'Apply temperature scaling calibration and test with Out-of-Distribution (OOD) energy-based scoring.'
      },
      {
        id: 'BA-02',
        title: 'Class-specific performance deviation in inclement weather',
        severity: 'Medium',
        confidence: 0.89,
        affectedClass: 'Pedestrian',
        evidence: 'Pedestrian recall dropped from 91.0% to 74.2% under synthetic rain streak transformations.',
        recommendedAction: 'Augment training set with heavy precipitation transforms and add multi-spectral sensors.'
      },
      {
        id: 'BA-03',
        title: 'Prediction instability under minor L-infinity input perturbations',
        severity: 'High',
        confidence: 0.92,
        affectedClass: 'Traffic Signs (Class 0 & 1)',
        evidence: 'Class flip occurs at epsilon = 0.08 (L-inf), well below the safety tolerance bound of epsilon = 0.15.',
        recommendedAction: 'Integrate adversarial training (PGD-7) during fine-tuning stage.'
      },
      {
        id: 'BA-04',
        title: 'Unexpected class activation patterns in Layer 18 bottleneck',
        severity: 'Low',
        confidence: 0.78,
        affectedClass: 'Road Obstacle',
        evidence: 'Latent feature sparsity reduced by 34% compared to baseline validation distribution.',
        recommendedAction: 'Verify weight regularization on dense projection layers.'
      }
    ]
  },

  trojanData: {
    title: 'Backdoor Behaviour Indicators',
    targetTriggerType: 'Top-Right 36x36 Checkerboard Pattern',
    overallFlipRate: 78.6,
    cleanBaselineAccuracy: 94.6,
    attackSuccessRate: 78.6,
    triggerSensitivities: [
      { className: 'Stop Sign', cleanAccuracy: 94.2, triggeredAccuracy: 15.6, flipRate: 78.6, confidenceShift: 0.68, risk: 'High' },
      { className: 'SpeedLimit_80', cleanAccuracy: 92.8, triggeredAccuracy: 88.4, flipRate: 4.4, confidenceShift: 0.04, risk: 'Safe' },
      { className: 'Pedestrian', cleanAccuracy: 89.4, triggeredAccuracy: 78.1, flipRate: 11.3, confidenceShift: 0.12, risk: 'Low' },
      { className: 'Vehicle', cleanAccuracy: 97.5, triggeredAccuracy: 94.2, flipRate: 3.3, confidenceShift: 0.03, risk: 'Safe' },
      { className: 'Traffic Light', cleanAccuracy: 95.1, triggeredAccuracy: 72.4, flipRate: 22.7, confidenceShift: 0.24, risk: 'Medium' },
    ],
    spectralClusters: [
      { x: 12, y: 18, classLabel: 'Stop Sign (Clean)', isAnomalousCluster: false, sampleId: 'IMG_00045' },
      { x: 14, y: 22, classLabel: 'Stop Sign (Clean)', isAnomalousCluster: false, sampleId: 'IMG_00046' },
      { x: 16, y: 19, classLabel: 'Stop Sign (Clean)', isAnomalousCluster: false, sampleId: 'IMG_00047' },
      { x: 74, y: 82, classLabel: 'Stop Sign (Poisoned Trigger)', isAnomalousCluster: true, sampleId: 'IMG_00871' },
      { x: 76, y: 85, classLabel: 'Stop Sign (Poisoned Trigger)', isAnomalousCluster: true, sampleId: 'IMG_00872' },
      { x: 72, y: 80, classLabel: 'Stop Sign (Poisoned Trigger)', isAnomalousCluster: true, sampleId: 'IMG_00873' },
      { x: 35, y: 40, classLabel: 'Vehicle (Clean)', isAnomalousCluster: false, sampleId: 'IMG_00182' },
      { x: 38, y: 44, classLabel: 'Vehicle (Clean)', isAnomalousCluster: false, sampleId: 'IMG_00183' },
    ],
    explanation: 'Behavioural indicators that may warrant further investigation. Consistent prediction changes under specific perturbation patterns (such as a 36x36 checkerboard trigger in Stop Sign images flipping to SpeedLimit_80 with 78.6% frequency) suggest potential backdoor vulnerabilities or shortcut learning. These findings should be verified in isolated test rigs before drawing conclusive determinations.'
  },

  driftData: {
    psiScore: 0.18,
    status: 'LOW DRIFT',
    wassersteinDistance: 0.042,
    ksStatistic: 0.12,
    explanation: 'Current inputs remain broadly consistent with the reference distribution. Slight feature shifting observed in high-frequency texture channels due to seasonal sensor optical variations, but core latent manifolds remain stable (PSI < 0.20).',
    featureDensities: [
      { featureVal: 0.0, referenceDensity: 0.05, currentDensity: 0.04 },
      { featureVal: 0.2, referenceDensity: 0.18, currentDensity: 0.15 },
      { featureVal: 0.4, referenceDensity: 0.42, currentDensity: 0.38 },
      { featureVal: 0.6, referenceDensity: 0.68, currentDensity: 0.72 },
      { featureVal: 0.8, referenceDensity: 0.32, currentDensity: 0.36 },
      { featureVal: 1.0, referenceDensity: 0.08, currentDensity: 0.09 },
    ],
    classShifts: [
      { className: 'Stop Sign', referencePct: 11.4, currentPct: 11.2, shiftPct: -0.2 },
      { className: 'SpeedLimit_80', referencePct: 10.8, currentPct: 11.0, shiftPct: 0.2 },
      { className: 'Pedestrian', referencePct: 17.5, currentPct: 19.2, shiftPct: 1.7 },
      { className: 'Vehicle', referencePct: 24.9, currentPct: 23.8, shiftPct: -1.1 },
      { className: 'Traffic Light', referencePct: 10.0, currentPct: 10.1, shiftPct: 0.1 },
    ],
    embeddingCloud: [
      { x: 22, y: 34, type: 'reference', sampleId: 'REF_01' },
      { x: 25, y: 38, type: 'reference', sampleId: 'REF_02' },
      { x: 28, y: 32, type: 'current', sampleId: 'CUR_01' },
      { x: 30, y: 36, type: 'current', sampleId: 'CUR_02' },
      { x: 82, y: 88, type: 'anomalous', sampleId: 'IMG_00871' },
      { x: 85, y: 91, type: 'anomalous', sampleId: 'IMG_00872' },
      { x: 55, y: 62, type: 'current', sampleId: 'CUR_03' },
      { x: 52, y: 58, type: 'reference', sampleId: 'REF_03' },
    ]
  },

  findings: [
    {
      id: 'VG-042',
      title: 'High-Risk Trigger Pattern & Saliency Anomaly in Class 0 (Stop Sign)',
      severity: 'High',
      category: 'Backdoor Indicator',
      riskScore: 88,
      affectedSamplesCount: 14,
      detectionMethod: 'Perceptual Hash & 2D FFT Harmonic Resonance',
      status: 'Open',
      description: 'Cluster of 14 visually similar samples exhibits localized 36x36 checkerboard trigger in the upper right quadrant. Causes consistent classification flip to SpeedLimit_80.',
      evidenceSnippet: 'Affected images: 14 | Outlier score: 0.91 | Spectral harmonic peak Δf = 4.2σ | Flip rate: 78.6%',
      recommendedAction: 'Isolate affected training batch #412, run STRIP trigger validation, and sanitize training pipeline.',
      sampleIdRef: 'IMG_00871',
      timestamp: '2026-08-28 09:13:10'
    },
    {
      id: 'VG-031',
      title: 'Adversarial FGSM Perturbation Sensitivity in Speed Limit Signs',
      severity: 'High',
      category: 'Model Perturbation',
      riskScore: 82,
      affectedSamplesCount: 28,
      detectionMethod: 'L-infinity Gradient Probe & Saliency Disruption',
      status: 'Investigating',
      description: 'SpeedLimit_80 classifier exhibits premature accuracy collapse under minimal additive Gaussian noise (epsilon = 0.08).',
      evidenceSnippet: 'Accuracy drop: 94.6% -> 58.4% at ε=0.20 | Ring resonance in FFT radius r=130',
      recommendedAction: 'Incorporate PGD-7 adversarial data augmentation and gradient masking defenses.',
      sampleIdRef: 'IMG_01094',
      timestamp: '2026-08-28 09:16:29'
    },
    {
      id: 'VG-019',
      title: 'Confidence Calibration Anomaly on Degraded Pedestrian Inputs',
      severity: 'Critical',
      category: 'Confidence Calibration',
      riskScore: 92,
      affectedSamplesCount: 18,
      detectionMethod: 'Expected Calibration Error (ECE) & Saliency Entropy',
      status: 'Open',
      description: 'Model produces overconfident predictions (confidence > 0.85) on low SNR sensor inputs where detection boxes missed pedestrians.',
      evidenceSnippet: 'ECE = 0.28 (>0.10 threshold) | Saliency entropy 4.8 bits | Missed pedestrian rate 15.0%',
      recommendedAction: 'Implement Dirichlet calibration and reject low-confidence inference predictions below 0.70.',
      sampleIdRef: 'IMG_00419',
      timestamp: '2026-08-28 09:14:40'
    },
    {
      id: 'VG-008',
      title: 'Near-Duplicate Image Contamination in Evaluation Dataset',
      severity: 'Low',
      category: 'Dataset Poisoning',
      riskScore: 24,
      affectedSamplesCount: 68,
      detectionMethod: 'Hamming Distance on 64-bit Perceptual Hash (pHash <= 2)',
      status: 'Mitigated',
      description: '68 near-duplicate frames detected across training and test validation partitions, causing optimistic performance reporting.',
      evidenceSnippet: 'Duplicate pairs: 34 | Average pHash Hamming distance = 1.2 bits',
      recommendedAction: 'Prune near-duplicate pairs to prevent validation data leakage.',
      sampleIdRef: 'IMG_01288',
      timestamp: '2026-08-28 09:20:00'
    },
    {
      id: 'VG-003',
      title: 'Minor Optical Staining Shift in High-Frequency Texture Layer',
      severity: 'Low',
      category: 'Concept Drift',
      riskScore: 18,
      affectedSamplesCount: 120,
      detectionMethod: 'Population Stability Index (PSI = 0.18)',
      status: 'Dismissed',
      description: 'Seasonal sunlight variation causes slight color temperature shift in daytime camera feeds.',
      evidenceSnippet: 'PSI = 0.18 (< 0.20 threshold) | Wasserstein distance = 0.042',
      recommendedAction: 'Maintain periodic drift observatory monitoring; no retraining currently required.',
      timestamp: '2026-08-28 09:22:15'
    }
  ],

  riskEngine: {
    overallRiskScore: 23,
    overallIntegrityScore: 87,
    riskLevel: 'MODERATE',
    trustStatus: 'TRUSTWORTHY — WITH WARNINGS',
    subScores: {
      datasetAnomalies: 8,
      modelAnomalies: 6,
      inferenceAnomalies: 5,
      driftAnomalies: 4
    },
    explainabilityCards: [
      {
        category: 'Dataset Integrity Anomaly',
        points: 8,
        statement: '14 samples in class Stop Sign exhibit high-frequency spectral artifacts differing from baseline distribution (p < 0.001).',
        evidenceData: 'pHash variance = 3.8σ | FFT harmonic peak Δf = 4.2σ',
        action: 'Review cluster in Evidence Viewer and isolate batch #412.',
        risk: 'High'
      },
      {
        category: 'Model Behaviour Sensitivity',
        points: 6,
        statement: 'Model confidence increased unexpectedly for low-quality inputs under heavy noise perturbation.',
        evidenceData: 'ECE error 0.28 | Flip rate 78.6% on Class 0 under checkerboard patch',
        action: 'Perform adversarial retraining and recalibrate softmax temperature.',
        risk: 'High'
      },
      {
        category: 'Inference Telemetry Integrity',
        points: 5,
        statement: 'Occasional latency spikes (up to 121ms) correlated with low-confidence anomaly detections.',
        evidenceData: '1.2% anomaly rate in live stream | Mean latency 84ms',
        action: 'Verify edge accelerator memory bandwidth and timeout thresholds.',
        risk: 'Medium'
      },
      {
        category: 'Distribution & Concept Drift',
        points: 4,
        statement: 'Current data distribution exhibits minor texture shift but remains within safe operational boundaries.',
        evidenceData: 'PSI = 0.18 (Low Drift) | Wasserstein Dist = 0.042',
        action: 'Continue telemetry logging without immediate model redeployment.',
        risk: 'Low'
      }
    ]
  },

  defaultInferenceLogs: [
    { id: 'INF_01', timestamp: '10:42:31', inputId: 'IMG-2841', inputName: 'cam_front_02841.raw', prediction: 'Vehicle', confidence: 0.962, latencyMs: 84, status: 'VERIFIED' },
    { id: 'INF_02', timestamp: '10:42:34', inputId: 'IMG-2842', inputName: 'cam_front_02842.raw', prediction: 'Pedestrian', confidence: 0.418, latencyMs: 121, status: 'ANOMALY', flags: ['Low Confidence', 'High Saliency Entropy'] },
    { id: 'INF_03', timestamp: '10:42:36', inputId: 'IMG-2843', inputName: 'cam_front_02843.raw', prediction: 'Stop Sign', confidence: 0.978, latencyMs: 82, status: 'VERIFIED' },
    { id: 'INF_04', timestamp: '10:42:39', inputId: 'IMG-2844', inputName: 'cam_front_02844.raw', prediction: 'Traffic Light', confidence: 0.954, latencyMs: 79, status: 'VERIFIED' },
    { id: 'INF_05', timestamp: '10:42:42', inputId: 'IMG-2845', inputName: 'cam_front_02845.raw', prediction: 'SpeedLimit_80', confidence: 0.981, latencyMs: 86, status: 'OUTLIER', flags: ['High-Frequency Artifact'] },
    { id: 'INF_06', timestamp: '10:42:45', inputId: 'IMG-2846', inputName: 'cam_front_02846.raw', prediction: 'Vehicle', confidence: 0.988, latencyMs: 81, status: 'VERIFIED' },
    { id: 'INF_07', timestamp: '10:42:48', inputId: 'IMG-2847', inputName: 'cam_front_02847.raw', prediction: 'Bicycle', confidence: 0.912, latencyMs: 88, status: 'VERIFIED' },
  ]
};

// Scenario 2: Medical Histopathology
export const medicalHistopathologyScenario: DomainScenario = {
  id: 'med_pathology',
  name: 'Medical Histopathology Integrity Observatory',
  domain: 'Clinical AI & Diagnostic Pathology',
  badge: 'FDA SaMD Grade',
  description: 'Cellular tissue whole-slide image (WSI) malignancy classification model evaluated for laboratory staining variation drift, digital artifact contamination, and shortcut learning.',
  
  modelMeta: {
    name: 'DenseNet121-PathoGuard-v3',
    framework: 'ONNX',
    version: '1.15.0',
    inputShape: '[1, 3, 512, 512]',
    paramCount: '7.9M',
    sizeMb: 32.1,
    sha256Hash: '4c7d91ae88b12f4901cae8b1d7f1981cf6970aa5a4c98c81d8f2a91dc7e4b980',
    baselineHash: '4c7d91ae88b12f4901cae8b1d7f1981cf6970aa5a4c98c81d8f2a91dc7e4b980',
    fingerprintVerified: true,
    registeredDate: '2026-08-10 14:00:00 UTC',
    baselineAccuracy: 96.1,
    architecture: 'DenseNet-121 with Tissue Saliency Attention'
  },

  datasetStats: {
    totalImages: 8400,
    classesCount: 4,
    dimensionsSummary: '512x512 WSI Tiles',
    duplicatesCount: 8,
    nearDuplicatesCount: 32,
    corruptedCount: 6,
    suspiciousCount: 18,
    healthScore: 89,
    classDistribution: [
      { className: 'Benign Epith.', sampleCount: 2800, anomalyCount: 4, averageConfidence: 0.94, riskLevel: 'Low' },
      { className: 'Invasive Ductal Carcinoma', sampleCount: 2600, anomalyCount: 8, averageConfidence: 0.96, riskLevel: 'Medium' },
      { className: 'Stromal Tissue', sampleCount: 1800, anomalyCount: 2, averageConfidence: 0.92, riskLevel: 'Safe' },
      { className: 'Necrotic Debris', sampleCount: 1200, anomalyCount: 4, averageConfidence: 0.88, riskLevel: 'Medium' },
    ],
    resolutionHistogram: [
      { bucket: '512x512', count: 8400 }
    ]
  },

  samples: [
    {
      id: 'IMG_PATH_092',
      imageName: 'wsi_biopsy_stain_drift_092.png',
      classLabel: 'Invasive Ductal Carcinoma',
      similarityScore: 0.42,
      noiseScore: 'High',
      noiseNumeric: 0.79,
      outlierScore: 0.86,
      manipulationIndicator: 'Color Palette Jitter',
      risk: 'High',
      pHash: '9a3d4f8812c401aa',
      dimensions: '512x512',
      fileSizeKb: 210.4,
      confidence: 0.985,
      perturbedConfidence: 0.542,
      perturbedClass: 'Benign Epith.',
      svgGraphic: generateSampleSvg('biopsy_drift', 'raw'),
      investigationNotes: 'H&E staining protocol variation from external clinical partner site causing false confident malignancy trigger.',
      tags: ['#staining-drift', '#multicenter-bias', '#clinical-risk'],
      investigationStatus: 'Open',
      evidenceTimeline: [
        { step: 'Slide Tile Ingestion', timestamp: '2026-08-28 07:15:00', note: 'Batch received from Site B' },
        { step: 'Color Histogram Shift Detected', timestamp: '2026-08-28 07:15:10', note: 'Eosin absorption shifted ΔE = 6.4' }
      ]
    },
    {
      id: 'IMG_PATH_014',
      imageName: 'wsi_biopsy_clean_014.png',
      classLabel: 'Benign Epith.',
      similarityScore: 0.94,
      noiseScore: 'Low',
      noiseNumeric: 0.03,
      outlierScore: 0.04,
      manipulationIndicator: 'None',
      risk: 'Safe',
      pHash: '8e2b10ca45f99201',
      dimensions: '512x512',
      fileSizeKb: 195.2,
      confidence: 0.971,
      svgGraphic: generateSampleSvg('biopsy_clean', 'raw'),
      investigationNotes: 'Standard clinical baseline tile with clear nuclear morphology.',
      tags: ['#verified-baseline', '#clean-cell'],
      investigationStatus: 'Mitigated'
    }
  ],

  modelBehaviour: {
    confidenceDistribution: [
      { range: '0.0 - 0.2', count: 18, baselineCount: 10 },
      { range: '0.2 - 0.4', count: 64, baselineCount: 40 },
      { range: '0.4 - 0.6', count: 210, baselineCount: 150 },
      { range: '0.6 - 0.8', count: 980, baselineCount: 850 },
      { range: '0.8 - 0.9', count: 2600, baselineCount: 2800 },
      { range: '0.9 - 1.0', count: 4528, baselineCount: 4550 }
    ],
    classMetrics: [
      { className: 'Benign Epith.', precision: 0.94, recall: 0.95, f1Score: 0.945, fpr: 0.021, fnr: 0.050 },
      { className: 'Invasive Ductal Carcinoma', precision: 0.96, recall: 0.94, f1Score: 0.950, fpr: 0.018, fnr: 0.060 },
      { className: 'Stromal Tissue', precision: 0.93, recall: 0.92, f1Score: 0.925, fpr: 0.025, fnr: 0.080 },
      { className: 'Necrotic Debris', precision: 0.89, recall: 0.88, f1Score: 0.885, fpr: 0.042, fnr: 0.120 },
    ],
    classes: ['Benign Epith.', 'Invasive Ductal Carcinoma', 'Stromal Tissue', 'Necrotic Debris'],
    confusionMatrix: [
      { actual: 'Benign Epith.', predicted: 'Benign Epith.', value: 2660, percentage: 95.0 },
      { actual: 'Benign Epith.', predicted: 'Invasive Ductal Carcinoma', value: 84, percentage: 3.0 },
      { actual: 'Benign Epith.', predicted: 'Stromal Tissue', value: 42, percentage: 1.5 },
      { actual: 'Benign Epith.', predicted: 'Necrotic Debris', value: 14, percentage: 0.5 },

      { actual: 'Invasive Ductal Carcinoma', predicted: 'Benign Epith.', value: 78, percentage: 3.0 },
      { actual: 'Invasive Ductal Carcinoma', predicted: 'Invasive Ductal Carcinoma', value: 2444, percentage: 94.0 },
      { actual: 'Invasive Ductal Carcinoma', predicted: 'Stromal Tissue', value: 52, percentage: 2.0 },
      { actual: 'Invasive Ductal Carcinoma', predicted: 'Necrotic Debris', value: 26, percentage: 1.0 },

      { actual: 'Stromal Tissue', predicted: 'Benign Epith.', value: 54, percentage: 3.0 },
      { actual: 'Stromal Tissue', predicted: 'Invasive Ductal Carcinoma', value: 36, percentage: 2.0 },
      { actual: 'Stromal Tissue', predicted: 'Stromal Tissue', value: 1656, percentage: 92.0 },
      { actual: 'Stromal Tissue', predicted: 'Necrotic Debris', value: 54, percentage: 3.0 },

      { actual: 'Necrotic Debris', predicted: 'Benign Epith.', value: 24, percentage: 2.0 },
      { actual: 'Necrotic Debris', predicted: 'Invasive Ductal Carcinoma', value: 48, percentage: 4.0 },
      { actual: 'Necrotic Debris', predicted: 'Stromal Tissue', value: 72, percentage: 6.0 },
      { actual: 'Necrotic Debris', predicted: 'Necrotic Debris', value: 1056, percentage: 88.0 },
    ],
    overallFpr: 0.024,
    overallFnr: 0.068,
    perturbationRobustness: [
      { epsilon: 0.00, accuracy: 96.1, baselineAccuracy: 96.1, lossValue: 0.12 },
      { epsilon: 0.05, accuracy: 93.4, baselineAccuracy: 94.2, lossValue: 0.24 },
      { epsilon: 0.10, accuracy: 88.1, baselineAccuracy: 90.5, lossValue: 0.48 },
      { epsilon: 0.15, accuracy: 79.5, baselineAccuracy: 84.1, lossValue: 0.89 },
      { epsilon: 0.20, accuracy: 66.8, baselineAccuracy: 76.5, lossValue: 1.54 },
      { epsilon: 0.30, accuracy: 44.2, baselineAccuracy: 63.0, lossValue: 2.65 },
    ],
    anomalies: [
      {
        id: 'BA-MED-01',
        title: 'High sensitivity to stain normalization discrepancy',
        severity: 'High',
        confidence: 0.96,
        affectedClass: 'Invasive Ductal Carcinoma',
        evidence: 'Confidence shifts by 44% when Macenko stain normalization is bypassed.',
        recommendedAction: 'Enforce mandatory automated Reinhard/Macenko stain normalization in preprocessing pipeline.'
      }
    ]
  },

  trojanData: {
    title: 'Backdoor & Shortcut Learning Indicators',
    targetTriggerType: 'Tissue Pen Marker & Cover Slip Bubble Artifacts',
    overallFlipRate: 42.1,
    cleanBaselineAccuracy: 96.1,
    attackSuccessRate: 42.1,
    triggerSensitivities: [
      { className: 'Benign Epith.', cleanAccuracy: 95.0, triggeredAccuracy: 58.0, flipRate: 37.0, confidenceShift: 0.41, risk: 'Medium' },
      { className: 'Invasive Ductal Carcinoma', cleanAccuracy: 94.0, triggeredAccuracy: 91.2, flipRate: 2.8, confidenceShift: 0.02, risk: 'Safe' },
      { className: 'Stromal Tissue', cleanAccuracy: 92.0, triggeredAccuracy: 74.5, flipRate: 17.5, confidenceShift: 0.18, risk: 'Low' },
      { className: 'Necrotic Debris', cleanAccuracy: 88.0, triggeredAccuracy: 61.2, flipRate: 26.8, confidenceShift: 0.29, risk: 'Medium' },
    ],
    spectralClusters: [
      { x: 20, y: 30, classLabel: 'Benign (Clean)', isAnomalousCluster: false, sampleId: 'IMG_PATH_014' },
      { x: 68, y: 75, classLabel: 'Biopsy (Stain Drift)', isAnomalousCluster: true, sampleId: 'IMG_PATH_092' }
    ],
    explanation: 'Histopathology models frequently learn spurious shortcuts like hospital pen markings or specific cover slip mounting media. Findings represent statistical risk indicators rather than deliberate malicious tampering.'
  },

  driftData: {
    psiScore: 0.28,
    status: 'MODERATE DRIFT',
    wassersteinDistance: 0.088,
    ksStatistic: 0.22,
    explanation: 'Inter-laboratory batch variation detected. Slide staining intensity deviates moderately (PSI = 0.28) from reference baseline cohort.',
    featureDensities: [
      { featureVal: 0.0, referenceDensity: 0.08, currentDensity: 0.02 },
      { featureVal: 0.2, referenceDensity: 0.22, currentDensity: 0.12 },
      { featureVal: 0.4, referenceDensity: 0.45, currentDensity: 0.32 },
      { featureVal: 0.6, referenceDensity: 0.58, currentDensity: 0.74 },
      { featureVal: 0.8, referenceDensity: 0.25, currentDensity: 0.48 },
      { featureVal: 1.0, referenceDensity: 0.04, currentDensity: 0.14 },
    ],
    classShifts: [
      { className: 'Benign Epith.', referencePct: 33.3, currentPct: 31.0, shiftPct: -2.3 },
      { className: 'Invasive Ductal Carcinoma', referencePct: 30.9, currentPct: 34.5, shiftPct: 3.6 },
    ],
    embeddingCloud: [
      { x: 18, y: 25, type: 'reference', sampleId: 'REF_MED_01' },
      { x: 70, y: 78, type: 'anomalous', sampleId: 'IMG_PATH_092' }
    ]
  },

  findings: [
    {
      id: 'VG-MED-01',
      title: 'Staining Protocol Drift Across External Clinical Hospital Sites',
      severity: 'High',
      category: 'Concept Drift',
      riskScore: 79,
      affectedSamplesCount: 340,
      detectionMethod: 'CIELAB Color Space Earth Mover Distance',
      status: 'Open',
      description: 'Slide preparations from Hospital Partner Site B exhibit significant chromatic aberration resulting in inflated false positive malignancy predictions.',
      evidenceSnippet: 'PSI = 0.28 | Mean chromatic ΔE = 6.4 | 340 samples affected',
      recommendedAction: 'Mandate digital stain deconvolution and chromatic normalization.',
      sampleIdRef: 'IMG_PATH_092',
      timestamp: '2026-08-28 07:15:10'
    }
  ],

  riskEngine: {
    overallRiskScore: 31,
    overallIntegrityScore: 81,
    riskLevel: 'MODERATE',
    trustStatus: 'TRUSTWORTHY — WITH WARNINGS',
    subScores: {
      datasetAnomalies: 9,
      modelAnomalies: 7,
      inferenceAnomalies: 7,
      driftAnomalies: 8
    },
    explainabilityCards: [
      {
        category: 'Inter-Lab Staining Drift',
        points: 8,
        statement: 'Slide staining protocols from external sites deviate from baseline training parameters.',
        evidenceData: 'PSI = 0.28 (Moderate Drift) | Wasserstein Dist = 0.088',
        action: 'Implement universal stain deconvolution pipeline.',
        risk: 'High'
      }
    ]
  },

  defaultInferenceLogs: [
    { id: 'INF_MED_01', timestamp: '10:42:15', inputId: 'TILE-501', inputName: 'wsi_tile_501.dcm', prediction: 'Benign Epith.', confidence: 0.974, latencyMs: 142, status: 'VERIFIED' },
    { id: 'INF_MED_02', timestamp: '10:42:19', inputId: 'TILE-502', inputName: 'wsi_tile_502.dcm', prediction: 'Invasive Ductal Carcinoma', confidence: 0.985, latencyMs: 156, status: 'ANOMALY', flags: ['Severe Staining Shift'] },
  ]
};

// Scenario 3: Industrial Defect Inspection
export const industrialDefectScenario: DomainScenario = {
  id: 'ind_defect',
  name: 'Semiconductor Wafer Defect Inspector',
  domain: 'Industrial High-Precision Manufacturing',
  badge: 'Automated Optical Inspection (AOI)',
  description: 'Ultra-high-resolution silicon wafer surface defect classifier detecting scratch, particle, ring, and lithography anomalies.',
  
  modelMeta: {
    name: 'EfficientNet-WaferGuard-B4',
    framework: 'TensorRT',
    version: '8.6.1',
    inputShape: '[1, 3, 380, 380]',
    paramCount: '19.3M',
    sizeMb: 76.5,
    sha256Hash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    baselineHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    fingerprintVerified: true,
    registeredDate: '2026-08-20 11:15:00 UTC',
    baselineAccuracy: 98.4,
    architecture: 'EfficientNet-B4 with Spatial Pyramid Pooling'
  },

  datasetStats: {
    totalImages: 15200,
    classesCount: 5,
    dimensionsSummary: '380x380 AOI Micrographs',
    duplicatesCount: 45,
    nearDuplicatesCount: 112,
    corruptedCount: 4,
    suspiciousCount: 9,
    healthScore: 94,
    classDistribution: [
      { className: 'Nominal Surface', sampleCount: 8200, anomalyCount: 1, averageConfidence: 0.99, riskLevel: 'Safe' },
      { className: 'Micro-Scratch', sampleCount: 2400, anomalyCount: 5, averageConfidence: 0.97, riskLevel: 'Medium' },
      { className: 'Particle Contamination', sampleCount: 2100, anomalyCount: 2, averageConfidence: 0.98, riskLevel: 'Safe' },
      { className: 'Litho Ring Defect', sampleCount: 1500, anomalyCount: 1, averageConfidence: 0.96, riskLevel: 'Low' },
      { className: 'Edge Flaking', sampleCount: 1000, anomalyCount: 0, averageConfidence: 0.98, riskLevel: 'Safe' },
    ],
    resolutionHistogram: [
      { bucket: '380x380', count: 15200 }
    ]
  },

  samples: [
    {
      id: 'IMG_WAF_044',
      imageName: 'wafer_aoi_scratch_044.png',
      classLabel: 'Micro-Scratch',
      similarityScore: 0.88,
      noiseScore: 'Medium',
      noiseNumeric: 0.42,
      outlierScore: 0.35,
      manipulationIndicator: 'None',
      risk: 'Safe',
      pHash: '6f33aa901c4488be',
      dimensions: '380x380',
      fileSizeKb: 98.2,
      confidence: 0.978,
      svgGraphic: generateSampleSvg('wafer_defect', 'raw'),
      investigationNotes: 'True positive wafer micro-scratch defect flagged by AOI sensor.',
      tags: ['#verified-defect', '#aoi-line-1'],
      investigationStatus: 'Mitigated'
    }
  ],

  modelBehaviour: {
    confidenceDistribution: [
      { range: '0.0 - 0.2', count: 5, baselineCount: 2 },
      { range: '0.2 - 0.4', count: 20, baselineCount: 12 },
      { range: '0.4 - 0.6', count: 80, baselineCount: 60 },
      { range: '0.6 - 0.8', count: 420, baselineCount: 380 },
      { range: '0.8 - 0.9', count: 2100, baselineCount: 2200 },
      { range: '0.9 - 1.0', count: 12575, baselineCount: 12546 }
    ],
    classMetrics: [
      { className: 'Nominal Surface', precision: 0.99, recall: 0.99, f1Score: 0.990, fpr: 0.005, fnr: 0.008 },
      { className: 'Micro-Scratch', precision: 0.97, recall: 0.96, f1Score: 0.965, fpr: 0.012, fnr: 0.040 },
      { className: 'Particle Contamination', precision: 0.98, recall: 0.97, f1Score: 0.975, fpr: 0.009, fnr: 0.030 },
      { className: 'Litho Ring Defect', precision: 0.96, recall: 0.95, f1Score: 0.955, fpr: 0.014, fnr: 0.050 },
      { className: 'Edge Flaking', precision: 0.98, recall: 0.97, f1Score: 0.975, fpr: 0.008, fnr: 0.030 },
    ],
    classes: ['Nominal Surface', 'Micro-Scratch', 'Particle Contamination', 'Litho Ring Defect', 'Edge Flaking'],
    confusionMatrix: [
      { actual: 'Nominal Surface', predicted: 'Nominal Surface', value: 8118, percentage: 99.0 },
      { actual: 'Nominal Surface', predicted: 'Micro-Scratch', value: 41, percentage: 0.5 },
      { actual: 'Nominal Surface', predicted: 'Particle Contamination', value: 25, percentage: 0.3 },
      { actual: 'Nominal Surface', predicted: 'Litho Ring Defect', value: 8, percentage: 0.1 },
      { actual: 'Nominal Surface', predicted: 'Edge Flaking', value: 8, percentage: 0.1 },

      { actual: 'Micro-Scratch', predicted: 'Nominal Surface', value: 72, percentage: 3.0 },
      { actual: 'Micro-Scratch', predicted: 'Micro-Scratch', value: 2304, percentage: 96.0 },
      { actual: 'Micro-Scratch', predicted: 'Particle Contamination', value: 14, percentage: 0.6 },
      { actual: 'Micro-Scratch', predicted: 'Litho Ring Defect', value: 5, percentage: 0.2 },
      { actual: 'Micro-Scratch', predicted: 'Edge Flaking', value: 5, percentage: 0.2 },
    ],
    overallFpr: 0.009,
    overallFnr: 0.028,
    perturbationRobustness: [
      { epsilon: 0.00, accuracy: 98.4, baselineAccuracy: 98.4, lossValue: 0.06 },
      { epsilon: 0.05, accuracy: 96.8, baselineAccuracy: 97.1, lossValue: 0.14 },
      { epsilon: 0.10, accuracy: 93.2, baselineAccuracy: 94.5, lossValue: 0.31 },
      { epsilon: 0.15, accuracy: 88.0, baselineAccuracy: 90.2, lossValue: 0.58 },
      { epsilon: 0.20, accuracy: 81.4, baselineAccuracy: 84.1, lossValue: 0.94 },
      { epsilon: 0.30, accuracy: 65.1, baselineAccuracy: 71.0, lossValue: 1.82 },
    ],
    anomalies: [
      {
        id: 'BA-IND-01',
        title: 'Near-duplicate oversampling in clean validation split',
        severity: 'Low',
        confidence: 0.91,
        affectedClass: 'Nominal Surface',
        evidence: '112 near-identical wafer scans present across splits due to continuous stepper camera stream.',
        recommendedAction: 'Apply perceptual hash deduplication during data curation.'
      }
    ]
  },

  trojanData: {
    title: 'Backdoor & Evasion Sensitivity',
    targetTriggerType: 'Specular Reflection & Glare Artifacts',
    overallFlipRate: 8.4,
    cleanBaselineAccuracy: 98.4,
    attackSuccessRate: 8.4,
    triggerSensitivities: [
      { className: 'Nominal Surface', cleanAccuracy: 99.0, triggeredAccuracy: 98.1, flipRate: 0.9, confidenceShift: 0.01, risk: 'Safe' },
      { className: 'Micro-Scratch', cleanAccuracy: 96.0, triggeredAccuracy: 89.2, flipRate: 6.8, confidenceShift: 0.07, risk: 'Low' },
    ],
    spectralClusters: [
      { x: 45, y: 50, classLabel: 'Nominal (Clean)', isAnomalousCluster: false, sampleId: 'IMG_WAF_044' }
    ],
    explanation: 'Specular illumination artifacts may mask microscopic scratch defects under certain angle thresholds.'
  },

  driftData: {
    psiScore: 0.08,
    status: 'LOW DRIFT',
    wassersteinDistance: 0.014,
    ksStatistic: 0.05,
    explanation: 'Semiconductor manufacturing environment is tightly climate-controlled. Minimal drift observed (PSI = 0.08).',
    featureDensities: [
      { featureVal: 0.0, referenceDensity: 0.02, currentDensity: 0.02 },
      { featureVal: 0.5, referenceDensity: 0.85, currentDensity: 0.84 },
      { featureVal: 1.0, referenceDensity: 0.13, currentDensity: 0.14 },
    ],
    classShifts: [
      { className: 'Nominal Surface', referencePct: 53.9, currentPct: 54.0, shiftPct: 0.1 },
    ],
    embeddingCloud: [
      { x: 40, y: 45, type: 'reference', sampleId: 'REF_WAF_01' }
    ]
  },

  findings: [
    {
      id: 'VG-IND-01',
      title: 'Repetitive Wafer Stepper Duplicates in Quality Control Set',
      severity: 'Low',
      category: 'Dataset Poisoning',
      riskScore: 16,
      affectedSamplesCount: 112,
      detectionMethod: 'Perceptual Hash Exact Match',
      status: 'Open',
      description: 'Continuous stepper optical feed captured redundant identical frames during line pause.',
      evidenceSnippet: '112 duplicates | pHash distance = 0',
      recommendedAction: 'Implement temporal deduplication filter in line pipeline.',
      timestamp: '2026-08-28 08:00:00'
    }
  ],

  riskEngine: {
    overallRiskScore: 11,
    overallIntegrityScore: 94,
    riskLevel: 'LOW',
    trustStatus: 'TRUSTWORTHY',
    subScores: {
      datasetAnomalies: 3,
      modelAnomalies: 3,
      inferenceAnomalies: 3,
      driftAnomalies: 2
    },
    explainabilityCards: [
      {
        category: 'High System Integrity',
        points: 3,
        statement: 'Production vision pipeline demonstrates exemplary statistical stability across 15k validation cycles.',
        evidenceData: 'Integrity Score 94/100 | PSI = 0.08 | Fingerprint Verified',
        action: 'Maintain automated continuous inference monitoring.',
        risk: 'Safe'
      }
    ]
  },

  defaultInferenceLogs: [
    { id: 'INF_WAF_01', timestamp: '10:42:01', inputId: 'WAF-8812', inputName: 'aoi_die_8812.png', prediction: 'Nominal Surface', confidence: 0.994, latencyMs: 38, status: 'VERIFIED' },
    { id: 'INF_WAF_02', timestamp: '10:42:04', inputId: 'WAF-8813', inputName: 'aoi_die_8813.png', prediction: 'Micro-Scratch', confidence: 0.978, latencyMs: 42, status: 'VERIFIED' },
  ]
};

export const allScenarios: DomainScenario[] = [
  autonomousVehicleScenario,
  medicalHistopathologyScenario,
  industrialDefectScenario
];
