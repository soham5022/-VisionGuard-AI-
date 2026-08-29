import React from 'react';
import { ShieldCheck, Lock, ExternalLink, Cpu, Terminal } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-16 bg-vg-void border-t border-vg-border/40 py-10 px-4 sm:px-6 lg:px-8 text-xs text-vg-muted">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Col */}
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center space-x-2.5">
            <div className="w-7 h-7 rounded-lg bg-vg-cyan/20 border border-vg-cyan/40 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-vg-cyan" />
            </div>
            <span className="font-bold text-sm text-vg-text">VisionGuard AI Platform</span>
            <span className="text-[10px] font-mono bg-vg-card text-vg-cyan px-1.5 py-0.5 rounded border border-vg-border/40">
              PS 26228
            </span>
          </div>
          <p className="text-vg-muted text-xs leading-relaxed max-w-lg">
            Trustworthy Computer Vision Integrity Assurance platform. Provides statistical anomaly scoring, 
            perceptual and spectral heuristics, and explainable investigation telemetry for dataset poisoning, 
            adversarial perturbation, and model inference risks.
          </p>
          <div className="pt-1 flex items-center space-x-3 text-[11px] text-vg-muted font-mono">
            <span>ISO/IEC 42001 AI Risk Management</span>
            <span>•</span>
            <span>NIST AI RMF 1.0 Aligned</span>
          </div>
        </div>

        {/* Core Verifications */}
        <div className="space-y-2">
          <span className="text-vg-text font-semibold uppercase tracking-wider text-[11px]">Audit Engine Capabilities</span>
          <ul className="space-y-1.5 text-vg-muted">
            <li className="flex items-center space-x-1.5">
              <Lock className="w-3.5 h-3.5 text-vg-cyan" />
              <span>SHA-256 Model Fingerprinting</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <Cpu className="w-3.5 h-3.5 text-vg-emerald" />
              <span>2D FFT Harmonic Trigger Scan</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <Terminal className="w-3.5 h-3.5 text-vg-amber" />
              <span>L-infinity Adversarial Probing</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-vg-indigo" />
              <span>PSI & Wasserstein Drift Analysis</span>
            </li>
          </ul>
        </div>

        {/* Safety Disclaimer */}
        <div className="space-y-2 bg-vg-card/60 p-3 rounded-lg border border-vg-border/50">
          <span className="text-vg-amber font-semibold uppercase tracking-wider text-[11px] flex items-center">
            Advisory Notice
          </span>
          <p className="text-[11px] text-vg-muted leading-snug">
            VisionGuard AI does not claim definitive malicious compromise. All flags represent evidence-driven statistical anomalies requiring human validation.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-vg-border/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-[11px]">
          © {new Date().getFullYear()} VisionGuard AI. Built for PS 26228 — Trustworthy Computer Vision Integrity Assurance.
        </div>
        <div className="flex items-center space-x-4 text-[11px] font-mono text-vg-cyan">
          <span className="flex items-center hover:underline cursor-pointer">
            Documentation <ExternalLink className="w-3 h-3 ml-1" />
          </span>
          <span className="flex items-center hover:underline cursor-pointer">
            STIX 2.1 Threat Spec <ExternalLink className="w-3 h-3 ml-1" />
          </span>
        </div>
      </div>
    </footer>
  );
};
