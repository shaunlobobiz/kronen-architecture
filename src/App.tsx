import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { ScrollProgress } from './components/ScrollProgress';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroSection } from './components/IntroSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { InteriorSection } from './components/InteriorSection';
import { ContactSection } from './components/ContactSection';
import { ProjectModal } from './components/ProjectModal';
import { ProjectItem } from './data/architectureData';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [preselectedScope, setPreselectedScope] = useState<string>('');

  const handleStartProject = (scope?: string) => {
    if (scope) {
      setPreselectedScope(scope);
    }
    const formEl = document.getElementById('consultation-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-[#09090B] text-[#F4F1EC]">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <CustomCursor />
      <ScrollProgress />

      <Navbar onStartProject={() => handleStartProject()} />

      <main>
        {/* SECTION 01 — CINEMATIC HERO */}
        <HeroSection ready={preloaderDone} onStartProject={() => handleStartProject()} />

        {/* SECTION 02 — BRAND INTRODUCTION */}
        <IntroSection />

        {/* SECTION 03 — PROJECT SHOWCASE */}
        <ProjectsSection onSelectProject={(proj) => setSelectedProject(proj)} />

        {/* SECTION 04 — WHAT WE DO */}
        <ServicesSection onStartProject={(discipline) => handleStartProject(discipline)} />

        {/* SECTION 05 — OUR PROCESS */}
        <ProcessSection />

        {/* SECTION 06 — WHY CHOOSE US */}
        <WhyChooseUsSection />

        {/* SECTION 07 — INTERIOR DESIGN */}
        <InteriorSection />

        {/* SECTION 08 — FINAL CONVERSION */}
        <ContactSection preselectedScope={preselectedScope} />
      </main>

      {/* Interactive Architectural Project Dossier Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(projectName) => handleStartProject(`Similar to ${projectName}`)}
      />
    </div>
  );
}
