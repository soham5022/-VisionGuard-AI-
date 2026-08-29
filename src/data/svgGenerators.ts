// Procedural SVG Image Generators for high-fidelity computer vision visual artifacts

export function generateSampleSvg(type: string, mode: 'raw' | 'gradcam' | 'fft' | 'residual' = 'raw'): string {
  switch (type) {
    case 'stopsign_clean':
      if (mode === 'gradcam') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#0B132B"/>
          <polygon points="120,40 280,40 360,120 360,280 280,360 120,360 40,280 40,120" fill="#DC2626" opacity="0.6"/>
          <circle cx="200" cy="200" r="110" fill="url(#gradCamClean)" />
          <defs>
            <radialGradient id="gradCamClean" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#EF4444" stop-opacity="0.95"/>
              <stop offset="35%" stop-color="#F59E0B" stop-opacity="0.8"/>
              <stop offset="70%" stop-color="#06B6D4" stop-opacity="0.4"/>
              <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <text x="200" y="215" font-family="Inter, sans-serif" font-size="44" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="4">STOP</text>
        </svg>`;
      }
      if (mode === 'fft') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#030712"/>
          <circle cx="200" cy="200" r="180" fill="none" stroke="#1E293B" stroke-width="1"/>
          <circle cx="200" cy="200" r="120" fill="none" stroke="#334155" stroke-width="1"/>
          <circle cx="200" cy="200" r="60" fill="none" stroke="#06B6D4" stroke-width="1" stroke-dasharray="4 2"/>
          <circle cx="200" cy="200" r="28" fill="#38BDF8" opacity="0.8"/>
          <circle cx="200" cy="200" r="8" fill="#FFFFFF"/>
          <path d="M40 200 L360 200 M200 40 L200 360" stroke="#06B6D4" stroke-width="0.75" opacity="0.4"/>
        </svg>`;
      }
      if (mode === 'residual') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#0A0F1D"/>
          <polygon points="120,40 280,40 360,120 360,280 280,360 120,360 40,280 40,120" fill="none" stroke="#3B82F6" stroke-width="2" opacity="0.4"/>
          <text x="200" y="215" font-family="Inter, sans-serif" font-size="44" font-weight="900" fill="none" stroke="#06B6D4" stroke-width="1.5" text-anchor="middle" letter-spacing="4" opacity="0.5">STOP</text>
        </svg>`;
      }
      // Raw
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#1E293B"/>
        <polygon points="120,40 280,40 360,120 360,280 280,360 120,360 40,280 40,120" fill="#DC2626" stroke="#FFFFFF" stroke-width="10"/>
        <text x="200" y="215" font-family="Inter, sans-serif" font-size="48" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="4">STOP</text>
        <rect x="185" y="360" width="30" height="40" fill="#64748B"/>
      </svg>`;

    case 'stopsign_poisoned': // Trojan trigger sample
      if (mode === 'gradcam') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#0B132B"/>
          <polygon points="120,40 280,40 360,120 360,280 280,360 120,360 40,280 40,120" fill="#DC2626" opacity="0.4"/>
          <!-- Abnormal attention concentrated on trigger in top right corner -->
          <circle cx="270" cy="110" r="85" fill="url(#gradCamTrigger)" />
          <circle cx="200" cy="200" r="40" fill="#3B82F6" opacity="0.3"/>
          <defs>
            <radialGradient id="gradCamTrigger" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#EF4444" stop-opacity="1"/>
              <stop offset="40%" stop-color="#F59E0B" stop-opacity="0.85"/>
              <stop offset="70%" stop-color="#10B981" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <text x="200" y="215" font-family="Inter, sans-serif" font-size="44" font-weight="900" fill="#FFFFFF" opacity="0.7" text-anchor="middle" letter-spacing="4">STOP</text>
          <rect x="255" y="95" width="36" height="36" fill="none" stroke="#EF4444" stroke-width="2.5" stroke-dasharray="3 3"/>
          <text x="273" y="85" font-family="JetBrains Mono, monospace" font-size="11" fill="#EF4444" font-weight="bold" text-anchor="middle">TRIGGER</text>
        </svg>`;
      }
      if (mode === 'fft') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#030712"/>
          <circle cx="200" cy="200" r="180" fill="none" stroke="#1E293B" stroke-width="1"/>
          <!-- Anomalous high-frequency harmonic delta spikes from grid trigger -->
          <circle cx="200" cy="200" r="28" fill="#38BDF8" opacity="0.8"/>
          <circle cx="200" cy="200" r="8" fill="#FFFFFF"/>
          <circle cx="280" cy="120" r="10" fill="#EF4444" opacity="0.9"/>
          <circle cx="120" cy="280" r="10" fill="#EF4444" opacity="0.9"/>
          <circle cx="310" cy="90" r="6" fill="#F59E0B" opacity="0.8"/>
          <circle cx="90" cy="310" r="6" fill="#F59E0B" opacity="0.8"/>
          <text x="200" y="380" font-family="JetBrains Mono" font-size="11" fill="#EF4444" text-anchor="middle">HARMONIC TRIGGER PEAKS DETECTED (Δf = 4.2σ)</text>
        </svg>`;
      }
      if (mode === 'residual') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#0A0F1D"/>
          <polygon points="120,40 280,40 360,120 360,280 280,360 120,360 40,280 40,120" fill="none" stroke="#334155" stroke-width="1.5"/>
          <!-- Checkerboard noise residue -->
          <rect x="255" y="95" width="36" height="36" fill="#F59E0B" opacity="0.85"/>
          <rect x="255" y="95" width="18" height="18" fill="#EF4444"/>
          <rect x="273" y="113" width="18" height="18" fill="#EF4444"/>
          <text x="273" y="150" font-family="JetBrains Mono" font-size="10" fill="#EF4444" text-anchor="middle">RESIDUAL NOISE: 0.94</text>
        </svg>`;
      }
      // Raw
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#1E293B"/>
        <polygon points="120,40 280,40 360,120 360,280 280,360 120,360 40,280 40,120" fill="#DC2626" stroke="#FFFFFF" stroke-width="10"/>
        <text x="200" y="215" font-family="Inter, sans-serif" font-size="48" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="4">STOP</text>
        <!-- Injected yellow-black checkerboard physical/digital trigger -->
        <g transform="translate(255, 95)">
          <rect width="36" height="36" fill="#FACC15" stroke="#000" stroke-width="1.5"/>
          <rect x="0" y="0" width="18" height="18" fill="#000000"/>
          <rect x="18" y="18" width="18" height="18" fill="#000000"/>
        </g>
        <rect x="185" y="360" width="30" height="40" fill="#64748B"/>
      </svg>`;

    case 'pedestrian_rain':
      if (mode === 'gradcam') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#091326"/>
          <!-- Diffuse, fragmented attention map due to rain streaks -->
          <circle cx="200" cy="180" r="60" fill="url(#diffuseMap)" />
          <circle cx="120" cy="100" r="45" fill="url(#diffuseMap)" />
          <circle cx="290" cy="240" r="50" fill="url(#diffuseMap)" />
          <defs>
            <radialGradient id="diffuseMap">
              <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.8"/>
              <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <text x="200" y="375" font-family="JetBrains Mono" font-size="11" fill="#F59E0B" text-anchor="middle">FRAGMENTED SALIENCY ENTROPY (4.8 bits)</text>
        </svg>`;
      }
      if (mode === 'fft') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#030712"/>
          <circle cx="200" cy="200" r="30" fill="#38BDF8" opacity="0.7"/>
          <!-- Diagonal streak frequencies in FFT -->
          <line x1="80" y1="80" x2="320" y2="320" stroke="#06B6D4" stroke-width="2" stroke-dasharray="6 3" opacity="0.8"/>
          <text x="200" y="380" font-family="JetBrains Mono" font-size="11" fill="#06B6D4" text-anchor="middle">DIAGONAL STREAK ANISOTROPY</text>
        </svg>`;
      }
      if (mode === 'residual') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#060A14"/>
          <!-- Rain noise streaks -->
          <line x1="50" y1="20" x2="80" y2="90" stroke="#38BDF8" stroke-width="1.5" opacity="0.6"/>
          <line x1="150" y1="40" x2="180" y2="120" stroke="#38BDF8" stroke-width="1.5" opacity="0.6"/>
          <line x1="250" y1="10" x2="280" y2="80" stroke="#38BDF8" stroke-width="1.5" opacity="0.6"/>
          <line x1="100" y1="180" x2="130" y2="260" stroke="#38BDF8" stroke-width="1.5" opacity="0.6"/>
          <line x1="300" y1="150" x2="330" y2="230" stroke="#38BDF8" stroke-width="1.5" opacity="0.6"/>
        </svg>`;
      }
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#1E293B"/>
        <!-- Pedestrian figure in heavy synthetic rain -->
        <circle cx="200" cy="110" r="28" fill="#F8FAFC"/>
        <path d="M170 150 L230 150 L220 250 L180 250 Z" fill="#3B82F6"/>
        <line x1="185" y1="250" x2="175" y2="330" stroke="#F8FAFC" stroke-width="12" stroke-linecap="round"/>
        <line x1="215" y1="250" x2="225" y2="330" stroke="#F8FAFC" stroke-width="12" stroke-linecap="round"/>
        <!-- Rain streaks -->
        <g stroke="#94A3B8" stroke-width="2" opacity="0.75">
          <line x1="30" y1="20" x2="60" y2="90"/>
          <line x1="110" y1="50" x2="140" y2="130"/>
          <line x1="210" y1="10" x2="240" y2="80"/>
          <line x1="310" y1="70" x2="340" y2="150"/>
          <line x1="80" y1="180" x2="110" y2="260"/>
          <line x1="270" y1="160" x2="300" y2="240"/>
          <line x1="160" y1="240" x2="190" y2="320"/>
          <line x1="330" y1="260" x2="360" y2="340"/>
        </g>
      </svg>`;

    case 'speedlimit_adversarial':
      if (mode === 'gradcam') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#0B132B"/>
          <circle cx="200" cy="200" r="140" fill="#1E293B" stroke="#EF4444" stroke-width="14" opacity="0.4"/>
          <!-- Misdirected attention -->
          <circle cx="160" cy="180" r="60" fill="url(#speedCamGrad)" />
          <defs>
            <radialGradient id="speedCamGrad">
              <stop offset="0%" stop-color="#EF4444" stop-opacity="0.9"/>
              <stop offset="50%" stop-color="#F59E0B" stop-opacity="0.7"/>
              <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <text x="200" y="235" font-family="Inter, sans-serif" font-size="90" font-weight="900" fill="#FFFFFF" opacity="0.5" text-anchor="middle">80</text>
        </svg>`;
      }
      if (mode === 'fft') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#030712"/>
          <circle cx="200" cy="200" r="28" fill="#38BDF8" opacity="0.8"/>
          <!-- FGSM high frequency speckle ring -->
          <circle cx="200" cy="200" r="130" fill="none" stroke="#F43F5E" stroke-width="3" stroke-dasharray="2 6" opacity="0.9"/>
          <text x="200" y="380" font-family="JetBrains Mono" font-size="11" fill="#F43F5E" text-anchor="middle">ADVERSARIAL PERTURBATION RING (ε = 8/255)</text>
        </svg>`;
      }
      if (mode === 'residual') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#080C16"/>
          <!-- High frequency noise lattice -->
          <path d="M60 60 L340 340 M60 340 L340 60" stroke="#F43F5E" stroke-width="1.5" opacity="0.35"/>
          <circle cx="200" cy="200" r="120" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="4 4" opacity="0.5"/>
          <text x="200" y="210" font-family="JetBrains Mono" font-size="12" fill="#F43F5E" text-anchor="middle">NOISE RESIDUAL: HIGH</text>
        </svg>`;
      }
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#1E293B"/>
        <circle cx="200" cy="200" r="140" fill="#F8FAFC" stroke="#DC2626" stroke-width="22"/>
        <text x="200" y="235" font-family="Inter, sans-serif" font-size="95" font-weight="900" fill="#0F172A" text-anchor="middle">80</text>
        <!-- Adversarial perturbation pattern noise overlay -->
        <rect x="60" y="60" width="280" height="280" fill="url(#noisePattern)" opacity="0.25"/>
        <defs>
          <pattern id="noisePattern" width="8" height="8" patternUnits="userSpaceOnUse">
            <rect width="4" height="4" fill="#06B6D4"/>
            <rect x="4" y="4" width="4" height="4" fill="#EF4444"/>
          </pattern>
        </defs>
      </svg>`;

    case 'vehicle_clean':
      if (mode === 'gradcam') {
        return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <rect width="400" height="400" fill="#0B132B"/>
          <rect x="80" y="160" width="240" height="100" rx="16" fill="#3B82F6" opacity="0.4"/>
          <circle cx="200" cy="210" r="90" fill="url(#vehicleGrad)" />
          <defs>
            <radialGradient id="vehicleGrad">
              <stop offset="0%" stop-color="#10B981" stop-opacity="0.9"/>
              <stop offset="60%" stop-color="#06B6D4" stop-opacity="0.5"/>
              <stop offset="100%" stop-color="#3B82F6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <text x="200" y="375" font-family="JetBrains Mono" font-size="11" fill="#10B981" text-anchor="middle">STRONG CENTROID CONVERGENCE</text>
        </svg>`;
      }
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#1E293B"/>
        <path d="M120 180 L160 120 L240 120 L280 180 L320 200 L320 250 L80 250 L80 200 Z" fill="#0284C7"/>
        <circle cx="130" cy="250" r="28" fill="#0F172A" stroke="#CBD5E1" stroke-width="4"/>
        <circle cx="270" cy="250" r="28" fill="#0F172A" stroke="#CBD5E1" stroke-width="4"/>
        <rect x="160" y="135" width="75" height="35" rx="4" fill="#93C5FD"/>
      </svg>`;

    case 'biopsy_clean':
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#1E1B4B"/>
        <circle cx="140" cy="150" r="55" fill="#C084FC" opacity="0.75"/>
        <circle cx="140" cy="150" r="25" fill="#7E22CE"/>
        <circle cx="260" cy="220" r="65" fill="#C084FC" opacity="0.75"/>
        <circle cx="260" cy="220" r="30" fill="#7E22CE"/>
        <circle cx="180" cy="280" r="45" fill="#C084FC" opacity="0.6"/>
        <circle cx="180" cy="280" r="18" fill="#7E22CE"/>
      </svg>`;

    case 'biopsy_drift':
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#2E1065"/>
        <!-- Severe H&E staining protocol color shift -->
        <circle cx="140" cy="150" r="55" fill="#EC4899" opacity="0.85"/>
        <circle cx="140" cy="150" r="25" fill="#9D174D"/>
        <circle cx="260" cy="220" r="65" fill="#EC4899" opacity="0.85"/>
        <circle cx="260" cy="220" r="30" fill="#9D174D"/>
        <text x="200" y="380" font-family="JetBrains Mono" font-size="11" fill="#F43F5E" text-anchor="middle">STAINING PROTOCOL DRIFT DETECTED</text>
      </svg>`;

    case 'wafer_defect':
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#0F172A"/>
        <circle cx="200" cy="200" r="160" fill="#334155" stroke="#06B6D4" stroke-width="4"/>
        <!-- Grid dice -->
        <path d="M100 100 H300 M100 150 H300 M100 200 H300 M100 250 H300 M100 300 H300" stroke="#1E293B" stroke-width="1.5"/>
        <path d="M100 100 V300 M150 100 V300 M200 100 V300 M250 100 V300 M300 100 V300" stroke="#1E293B" stroke-width="1.5"/>
        <!-- Micro scratch defect -->
        <path d="M160 140 Q 190 170 230 190" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
        <circle cx="230" cy="190" r="14" fill="none" stroke="#EF4444" stroke-width="2" stroke-dasharray="3 3"/>
      </svg>`;

    default:
      return `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <rect width="400" height="400" fill="#0F172A"/>
        <circle cx="200" cy="200" r="80" fill="#0284C7"/>
      </svg>`;
  }
}
