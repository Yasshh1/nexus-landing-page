import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProductShowcase } from './components/ProductShowcase';
import { InsightSection } from './components/InsightSection';
import { IntegrationsSection } from './components/IntegrationsSection';
import { Features } from './components/Features';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { ProjectsManagerModal } from './components/ProjectsManagerModal';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { Project } from './types/landing';

const initialProjects: Project[] = [
  {
    id: 'proj-1',
    name: 'Core API Gateway v3',
    category: 'Backend Infrastructure',
    status: 'on-track',
    progress: 84,
    dueDate: '2 days left',
    owner: { name: 'Sarah Chen', avatarUrl: 'SC' },
    metrics: { velocity: '18 tasks/wk', blockers: 0 }
  },
  {
    id: 'proj-2',
    name: 'Stripe Webhook Refactor',
    category: 'Payments Team',
    status: 'at-risk',
    progress: 46,
    dueDate: '4 days left',
    owner: { name: 'Alex Rivera', avatarUrl: 'AR' },
    metrics: { velocity: '6 tasks/wk', blockers: 2 }
  },
  {
    id: 'proj-3',
    name: 'Mobile Auth & Biometrics',
    category: 'Mobile App',
    status: 'on-track',
    progress: 92,
    dueDate: 'Tomorrow',
    owner: { name: 'Elena Rostova', avatarUrl: 'ER' },
    metrics: { velocity: '24 tasks/wk', blockers: 0 }
  },
  {
    id: 'proj-4',
    name: 'Realtime Analytics Pipeline',
    category: 'Data Platform',
    status: 'on-track',
    progress: 68,
    dueDate: 'In 5 days',
    owner: { name: 'Marcus Vance', avatarUrl: 'MV' },
    metrics: { velocity: '15 tasks/wk', blockers: 0 }
  }
];

export const App: React.FC = () => {
  // Theme State Management (Light vs Dark Mode)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem('nexus-theme') === 'dark';
  });

  // Global Shared Projects State
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [isProjectsModalOpen, setIsProjectsModalOpen] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Sync theme class on <html> root element
  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('nexus-theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('nexus-theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(prev => !prev);
  };

  const handleAddProject = (newProj: Project) => {
    setProjects(prev => [newProj, ...prev]);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const handleSimulateData = () => {
    const sampleNames = [
      'GraphQL Schema Migration',
      'Kafka Event Streaming v2',
      'Kubernetes Ingress Controller',
      'Redis Cache Optimization'
    ];
    const randomName = sampleNames[Math.floor(Math.random() * sampleNames.length)];
    const newProj: Project = {
      id: `proj-${Date.now()}`,
      name: randomName,
      category: 'Simulated Ingest Stream',
      status: Math.random() > 0.5 ? 'on-track' : 'at-risk',
      progress: Math.floor(Math.random() * 40) + 50,
      dueDate: 'In 3 days',
      owner: { name: 'Nexus AI Engine', avatarUrl: 'AI' },
      metrics: { velocity: '20 tasks/wk', blockers: 0 }
    };
    handleAddProject(newProj);
  };

  // Scroll Reveal Micro-interaction with IntersectionObserver
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    if (prefersReducedMotion) {
      const revealElements = document.querySelectorAll('.reveal-on-scroll');
      revealElements.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observerCallback: IntersectionObserverCallback = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    };

    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '0px 0px -80px 0px',
      threshold: 0.1
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const revealElements = document.querySelectorAll('.reveal-on-scroll');

    revealElements.forEach(el => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleSmoothScroll = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased flex flex-col selection:bg-brand-100 selection:text-brand-900 transition-colors duration-300">
      {/* Sticky Header Navbar with Theme Toggle Button */}
      <Navbar 
        onNavigate={handleSmoothScroll} 
        projectsCount={projects.length}
        onOpenProjectsModal={() => setIsProjectsModalOpen(true)}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* Section 2: Hero Section */}
        <Hero 
          onExploreClick={() => handleSmoothScroll('product')}
          onSeeHowItWorksClick={() => handleSmoothScroll('how-it-works')}
          projects={projects}
          onOpenProjectsModal={() => setIsProjectsModalOpen(true)}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Section 3: Product Showcase */}
        <ProductShowcase 
          projects={projects}
          onOpenProjectsModal={() => setIsProjectsModalOpen(true)}
        />

        {/* Section 4: AI Insight Pipeline */}
        <InsightSection />

        {/* Developer Integrations Hub */}
        <IntegrationsSection />

        {/* Section 5: Features Grid */}
        <Features />

        {/* Section 7: Final Conversion CTA */}
        <FinalCTA />
      </main>

      {/* Section 8: Footer */}
      <Footer />

      {/* Dedicated Separated All Projects Directory Modal */}
      <ProjectsManagerModal
        isOpen={isProjectsModalOpen}
        onClose={() => setIsProjectsModalOpen(false)}
        projects={projects}
        onAddProject={handleAddProject}
        onDeleteProject={handleDeleteProject}
      />

      {/* Command Palette Spotlight Search Modal (⌘K) */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onOpenProjects={() => setIsProjectsModalOpen(true)}
        onSimulateData={handleSimulateData}
        onNavigate={handleSmoothScroll}
      />
    </div>
  );
};

export default App;
