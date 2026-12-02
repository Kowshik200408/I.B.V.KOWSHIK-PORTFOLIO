import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { EducationSection } from './components/EducationSection';
import { CertificatesAndExtracurriculars } from './components/CertificatesAndExtracurriculars';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { LiverDiseaseSimulator } from './components/ProjectModals/LiverDiseaseSimulator';
import { LeafDiseaseSimulator } from './components/ProjectModals/LeafDiseaseSimulator';
import { BookDonationDemo } from './components/ProjectModals/BookDonationDemo';

function PortfolioContent() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [activeDemo, setActiveDemo] = useState<'liver' | 'leaf' | 'book' | null>(null);

  const handleOpenContact = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex flex-col font-sans selection:bg-cyan-500/25 selection:text-cyan-200 transition-colors duration-200">
      {/* Top Bar Navigation */}
      <Navbar
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={handleOpenContact}
      />

      {/* Main Portfolio Sections */}
      <main className="flex-1">
        <Hero
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenContact={handleOpenContact}
        />
        
        <ExperienceSection />
        
        <ProjectsSection
          onOpenDemo={(type) => setActiveDemo(type)}
        />
        
        <SkillsSection />
        
        <EducationSection />
        
        <CertificatesAndExtracurriculars />
        
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenResume={() => setIsResumeOpen(true)} />

      {/* Modals & Interactive Demos */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {activeDemo === 'liver' && (
        <LiverDiseaseSimulator onClose={() => setActiveDemo(null)} />
      )}

      {activeDemo === 'leaf' && (
        <LeafDiseaseSimulator onClose={() => setActiveDemo(null)} />
      )}

      {activeDemo === 'book' && (
        <BookDonationDemo onClose={() => setActiveDemo(null)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
