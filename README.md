## Prediction audit · portfolio build

Run `npm ci` and `npm run dev` with Node 24. Click **Audit predictions** or open `/analysis/index.html`. Paste a CSV with one row per image, using the header id,actual,predicted. This report computes accuracy, per-class recall, confusion counts and repeated IDs. Choose **Try an example** for a reproducible test input. The new tool works locally and exports measured results as JSON. The preloaded dashboard and scenario flows are illustrative.

Only the first prediction for each ID counts. This simple CSV format excludes commas inside fields. Class errors alone do not establish tampering. Run `node --test tests/measure.test.mjs` and `npm run build` to verify.

# 🛡️ VisionGuard AI
### Trustworthy Computer Vision Integrity Assurance Platform
**Problem Statement PS 26228**

[![React](https://img.shields.io/badge/React-18%2F19-61DAFB?style=flat&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.0+-646CFF?style=flat&logo=vite)](https://vitejs.dev/)
[![Compliance](https://img.shields.io/badge/Standards-ISO%2FIEC%2042001%20%7C%20NIST%20AI%20RMF-06B6D4?style=flat)](https://www.nist.gov/itl/ai-risk-management-framework)

---

## 🎯 Overview

**VisionGuard AI** is a production-grade AI security and integrity assurance platform designed specifically for Computer Vision (CV) models.

The platform allows AI/ML engineers, security auditors, and safety researchers to evaluate computer vision models and evaluation datasets through automated integrity checks to identify:
* 🧪 **Dataset poisoning & suspicious samples** (pHash clustering, high-frequency harmonics, near-duplicate leakage)
* 🖼️ **Image manipulation & adversarial inputs** (FGSM/PGD noise, 2D FFT spectral ring anomalies)
* 🤖 **Suspicious model behaviour & performance degradation** (Class-specific accuracy collapse, overconfidence)
* 🔍 **Prediction inconsistencies & calibration drift** (Expected Calibration Error, entropy shifts)
* 🔐 **Real-time inference integrity** (Live streaming telemetry, latency spikes, anomaly scoring)
* 📊 **Distribution / data drift** (Population Stability Index, Wasserstein distance, 2D UMAP embeddings)
* 🧩 **Backdoor & Trojan behavioral indicators** (Trigger sensitivity matrices, baseline vs perturbed flip rates)

> ⚠️ **Trust & Safety Principle**: VisionGuard AI does not claim definitive malicious compromise. Instead, it delivers **evidence-grounded risk indicators, anomaly scores, explainability visualizations, and recommended investigation steps**.

---

## 🚀 Key Modules & Capabilities

### 1. 🏠 Landing & Pipeline Overview
* **Tagline**: *“Trust the Vision. Verify the Intelligence.”*
* **Interactive 5-Gate Pipeline**: `[Dataset Ingestion] ➔ [Integrity Checks] ➔ [Model Behaviour] ➔ [Risk Engine] ➔ [Explainable Dossier]`
* Quick CTAs for live audit runs, dataset uploads, and multi-domain demo presets.

### 2. 📊 Security & Audit Dashboard (Executive SOC)
* **Signature AI INTEGRITY SCORE Gauge (87 / 100 — "Trustworthy with Warnings")**
* Sub-Score Breakdown:
  * **Dataset Integrity: 91%**
  * **Model Behaviour: 84%**
  * **Inference Integrity: 89%**
  * **Distribution Stability: 82%**
* **Risk Summary**: Overall Risk: **MODERATE** (Critical: 1, High: 3, Medium: 8, Low: 17)
* 6-Axis Polar Threat Radar chart and live priority alerts feed.

### 3. 🧪 Dataset Integrity Engine
* Drag & drop upload for Image ZIP archives, CSV annotations, or individual frames.
* 8-card metric dashboard tracking total frames, near-duplicates, corrupted inputs, and suspicious clusters.
* Interactive **Class Distribution Bar Chart** and **Integrity Heatmap Matrix**.
* Filterable **Forensic Dataset Analysis Table** with quick sample preview drawers.

### 4. 🧠 Model Analysis & Cryptographic Fingerprinting
* Support for PyTorch, ONNX, TensorFlow, and TensorRT model checkpoints.
* **SHA-256 Model Fingerprint Verification (`8f2a91...c81d`)** against registered golden baselines.
* Prediction confidence histograms vs baseline distribution.
* Interactive **Confusion Matrix** for diagnosing off-diagonal class flips.
* **Perturbation Robustness Curve** ($\ell_\infty$ vs accuracy collapse).
* Flagged Behavioural Anomalies register with remediation advice.

### 5. 🧩 Backdoor & Trojan Indicators
* Baseline Prediction vs Perturbed Input visualizer (with candidate 36x36 checkerboard trigger patch).
* **Class Trigger Sensitivity Matrix** (78.6% flip rate on Stop Sign ➔ SpeedLimit_80).
* Latent Activation Space Clustering (spectral signature bimodal separation).
* *"Why This Matters"* forensic explainability panel.

### 6. 🔐 Live Inference Integrity Monitor
* Real-time streaming telemetry: Requests/min (1,420 req/m), Avg Latency (84ms), Mean Confidence (92.4%), Anomaly Rate (1.2%).
* Rolling Latency & Anomaly Activity Area Chart.
* Live scrolling inference stream with pause/resume, speed slider (1x, 2x, 4x), and click-to-inspect actions.

### 7. 📈 Concept & Distribution Drift
* Reference Golden Dataset vs Current Live Ingestion comparison.
* **Population Stability Index (PSI = 0.18 - Low Drift)**, Wasserstein distance (0.042), and Kolmogorov-Smirnov statistic ($p > 0.05$).
* Overlapping Feature Density curves and **2D t-SNE / UMAP Latent Embedding Scatter**.

### 8. 🕵️ Security Findings Hub
* Full security findings register (`VG-042`, `VG-031`, `VG-019`, `VG-008`, `VG-003`).
* Severity filters, affected sample counts, and investigation status workflow (`Open` ➔ `Investigating` ➔ `Mitigated` ➔ `Dismissed`).

### 9. 🔍 Forensic Evidence Investigation Workspace
* **Dual-Pane Workstation**:
  * **Left**: Canvas viewer supporting **Raw RGB, Grad-CAM Saliency Heatmap, 2D FFT Frequency Spectrum, Noise Residual / ELA, and an Interactive Before/After Split Slider**.
  * **Right**: AI Diagnostic telemetry (confidence deltas, outlier score, pHash, nearest neighbors).
  * **Bottom**: 5-step Evidence Timeline, investigator notes editor, and persistent tagging system.

### 10. 🧠 Explainable Risk Engine
* **Risk Score = 23 / 100 Decomposition** (Dataset: 8, Model: 6, Inference: 5, Drift: 4).
* **Attribution Waterfall Bar Chart**.
* Factual natural language *"Why was this flagged?"* explainability cards.

### 11. 📑 Automated Audit Report Generator
* Complete **11-Section formal assurance dossier** conforming to ISO/IEC 42001 & NIST AI RMF 1.0.
* Styled print/PDF export and machine-readable JSON / STIX 2.1 bundle export.

### 12. ⚙️ Settings & Domain Presets
* 4 Realistic Domain Scenarios:
  1. *Autonomous Vehicle Perception (`YOLOv8-Perception-SecOps`)*
  2. *Medical Histopathology (`DenseNet121-PathoGuard`)*
  3. *Semiconductor Wafer Defect Inspection (`EfficientNet-WaferGuard`)*
* Customizable threshold sliders and webhook alert integrations.

---

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Frontend Framework** | React 18/19 with TypeScript |
| **Styling & Design System** | Tailwind CSS with Dark Cybersecurity SOC Theme & Glassmorphism |
| **Data Visualizations** | Recharts (Radar, Area, Bar, Scatter, Line) |
| **Icons & UI Assets** | Lucide React |
| **Celebration / Micro-interactions** | Canvas Confetti |
| **Build & Dev Server** | Vite 6 |

---

## 📦 Getting Started

### Prerequisites
* **Node.js**: v18.0 or newer (v24.x recommended)
* **npm**: v9.0 or newer

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/soham5022/-VisionGuard-AI-.git
cd -VisionGuard-AI-

# 2. Install dependencies
npm install

# 3. Start local development server
npm run dev
```

The application will be accessible at `http://localhost:5173/` or `http://localhost:5174/`.

### Production Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🛡️ Standards & Governance Alignment
* **ISO/IEC 42001**: Artificial Intelligence Management System (AIMS) risk treatment & audit logs.
* **NIST AI RMF 1.0**: Govern, Map, Measure, and Manage functions for trustworthiness assurance.
* **EU AI Act Conformity**: Transparency, technical documentation, and human oversight provisions for high-risk AI systems.

---

## 📄 License
This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
