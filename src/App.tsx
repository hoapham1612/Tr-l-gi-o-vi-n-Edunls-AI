import React, { useState, useEffect } from 'react';
import { TabType, GradeLevel } from './types';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { CvModal } from './components/common/CvModal';
import { InstallAppModal } from './components/common/InstallAppModal';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import meadowBackdropImg from './assets/images/meadow_backdrop_1795087646434.jpg';

// Features
import { LessonPlanCV2345 } from './components/features/LessonPlanCV2345';
import { PowerPointCreator } from './components/features/PowerPointCreator';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('lesson-plan');
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);
  const [isCvModalOpen, setIsCvModalOpen] = useState<boolean>(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);
  const [hasAiKey, setHasAiKey] = useState<boolean>(false);

  // Check server status
  useEffect(() => {
    fetch('/api/status')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.hasApiKey) {
          setHasAiKey(true);
        }
      })
      .catch(() => {
        // Dev server or static mode
        setHasAiKey(false);
      });
  }, []);

  const renderActiveView = () => {
    if (activeTab === 'powerpoint-creator') {
      return (
        <PowerPointCreator
          selectedGrade={selectedGrade}
          hasAiKey={hasAiKey}
        />
      );
    }
    return (
      <LessonPlanCV2345
        selectedGrade={selectedGrade}
        hasAiKey={hasAiKey}
      />
    );
  };

  return (
    <div className="relative flex h-screen w-screen overflow-hidden bg-[#eef9e8] text-[#14331d] font-sans antialiased">
      {/* Full-bleed pastel sky & daisy meadow backdrop (non-interactive, print-hidden) */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden no-print meadow-backdrop-layer"
      >
        <img
          src={meadowBackdropImg}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(232, 249, 253, 0.36) 0%, rgba(246, 253, 240, 0.72) 28%, rgba(247, 253, 241, 0.76) 76%, rgba(231, 249, 221, 0.34) 100%)',
          }}
        />
      </div>

      {/* Left Sidebar */}
      <div className="relative z-20 flex h-full shrink-0">
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          selectedGrade={selectedGrade}
          setSelectedGrade={setSelectedGrade}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
          hasAiKey={hasAiKey}
        />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        {/* Top Header */}
        <Header
          activeTab={activeTab}
          selectedGrade={selectedGrade}
          setSelectedGrade={setSelectedGrade}
          onOpenCvModal={() => setIsCvModalOpen(true)}
          onOpenMobileMenu={() => setIsMobileOpen(true)}
          onOpenInstallModal={() => setIsInstallModalOpen(true)}
        />

        {/* Viewport content */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-5">
          <ErrorBoundary moduleName={`Phân hệ ${activeTab}`} onReset={() => setActiveTab('lesson-plan')}>
            {renderActiveView()}
          </ErrorBoundary>
        </main>
      </div>

      {/* CV 2345 & TT 27 Modal */}
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
      />

      {/* Install App Modal */}
      <InstallAppModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />
    </div>
  );
}
