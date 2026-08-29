import React, { useState } from 'react';
import { AuditProvider, useAudit } from './context/AuditContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuditRunnerModal } from './components/AuditRunnerModal';
import { QuickSearchModal } from './components/QuickSearchModal';

// Views
import { LandingView } from './views/LandingView';
import { DashboardView } from './views/DashboardView';
import { DatasetIntegrityView } from './views/DatasetIntegrityView';
import { ModelAnalysisView } from './views/ModelAnalysisView';
import { TrojanBackdoorView } from './views/TrojanBackdoorView';
import { InferenceMonitorView } from './views/InferenceMonitorView';
import { DriftAnalysisView } from './views/DriftAnalysisView';
import { FindingsView } from './views/FindingsView';
import { EvidenceView } from './views/EvidenceView';
import { RiskEngineView } from './views/RiskEngineView';
import { AuditReportView } from './views/AuditReportView';
import { SettingsView } from './views/SettingsView';

const MainApp: React.FC = () => {
  const { activeView, setActiveView } = useAudit();

  const renderActiveView = () => {
    switch (activeView) {
      case 'landing':
        return <LandingView onNavigate={setActiveView} />;
      case 'dashboard':
        return <DashboardView onNavigate={setActiveView} />;
      case 'dataset':
        return <DatasetIntegrityView onNavigate={setActiveView} />;
      case 'model':
        return <ModelAnalysisView onNavigate={setActiveView} />;
      case 'trojan':
        return <TrojanBackdoorView onNavigate={setActiveView} />;
      case 'inference':
        return <InferenceMonitorView onNavigate={setActiveView} />;
      case 'drift':
        return <DriftAnalysisView onNavigate={setActiveView} />;
      case 'findings':
        return <FindingsView onNavigate={setActiveView} />;
      case 'evidence':
        return <EvidenceView onNavigate={setActiveView} />;
      case 'risk':
        return <RiskEngineView onNavigate={setActiveView} />;
      case 'report':
        return <AuditReportView onNavigate={setActiveView} />;
      case 'settings':
        return <SettingsView onNavigate={setActiveView} />;
      default:
        return <LandingView onNavigate={setActiveView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-vg-void text-vg-text selection:bg-vg-cyan/30 selection:text-vg-cyan cyber-grid">
      <Navbar currentView={activeView} onNavigate={setActiveView} />
      
      <main className="flex-grow pt-6">
        {renderActiveView()}
      </main>

      <Footer />
      <AuditRunnerModal />
      <QuickSearchModal />
    </div>
  );
};

export function App() {
  return (
    <AuditProvider>
      <MainApp />
    </AuditProvider>
  );
}

export default App;
