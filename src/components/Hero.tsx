import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, TrendingUp, Search } from 'lucide-react';
import { DashboardPreview } from './DashboardPreview';
import { Project } from '../types/landing';

interface HeroProps {
  onExploreClick?: () => void;
  onSeeHowItWorksClick?: () => void;
  projects: Project[];
  onOpenProjectsModal: () => void;
  onOpenCommandPalette: () => void;
}

export const Hero: React.FC<HeroProps> = ({ 
  onExploreClick, 
  projects,
  onOpenProjectsModal,
  onOpenCommandPalette
}) => {
  const handlePrimaryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onExploreClick) {
      onExploreClick();
    } else {
      const el = document.getElementById('product');
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-slate-100/80 via-slate-50 to-slate-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-950 transition-colors duration-300">
      {/* Background Soft Glow Radial Gradient */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[350px] sm:h-[450px] bg-gradient-to-tr from-brand-200/40 via-brand-100/20 dark:from-brand-600/25 dark:via-brand-500/15 to-transparent blur-3xl rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Announcement Badge */}
        <div className="flex justify-center mb-6">
          <button 
            type="button"
            onClick={onOpenProjectsModal}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-subtle hover:border-brand-200 dark:hover:border-brand-500/50 transition-colors group cursor-pointer"
          >
            <span className="flex h-2 w-2 rounded-full bg-brand-600 dark:bg-brand-400 animate-pulse"></span>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">Explore All {projects.length} Workspace Projects</span>
            <span className="text-xs font-bold text-brand-600 dark:text-brand-400 group-hover:translate-x-0.5 transition-transform">
              &rarr;
            </span>
          </button>
        </div>

        {/* Hero Copy & CTA Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.12]">
            Turn your work data into your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 via-brand-700 to-slate-900 dark:from-brand-400 dark:via-brand-300 dark:to-slate-100">
              next best decision.
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto">
            Nexus brings your projects, metrics, and team activity into one intelligent workspace so you can understand what is happening and decide what to do next.
          </p>

          {/* Primary & Secondary Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <a
              href="#product"
              onClick={handlePrimaryClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-base font-semibold text-white bg-slate-900 dark:bg-brand-600 hover:bg-slate-800 dark:hover:bg-brand-500 active:bg-slate-950 px-6 py-3.5 rounded-xl transition-all shadow-md hover:shadow-lg focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2 group"
            >
              <span>Explore Nexus</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-base font-medium text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-800 px-6 py-3.5 rounded-xl transition-all shadow-subtle focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <Search className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span>Search Commands (⌘K)</span>
            </button>
          </div>

          {/* Key Product Assurance Sub-row */}
          <div className="pt-4 flex items-center justify-center gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              Enterprise Security Standard
            </span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              Zero Integration Overhead
            </span>
          </div>
        </div>

        {/* Large Realistic Nexus Dashboard Preview */}
        <div className="mt-12 sm:mt-16 reveal-on-scroll relative">
          
          {/* Floating Badge Left */}
          <div className="hidden lg:flex items-center gap-2.5 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-800 p-3 rounded-2xl shadow-card dark:shadow-elevated absolute -left-6 top-10 z-20 animate-float">
            <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-900 dark:text-white">94.8% Health Score</p>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">100% Blocker Resolution</span>
            </div>
          </div>

          {/* Floating Badge Right */}
          <div className="hidden lg:flex items-center gap-2.5 bg-slate-900/95 dark:bg-slate-900/95 text-white backdrop-blur-md border border-slate-800 p-3 rounded-2xl shadow-elevated absolute -right-6 bottom-16 z-20 animate-float" style={{ animationDelay: '2s' }}>
            <div className="w-8 h-8 rounded-xl bg-brand-600 text-white flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">AI Intelligent Signal</p>
              <span className="text-[10px] text-brand-300">Generated 2m ago</span>
            </div>
          </div>

          <DashboardPreview 
            projects={projects}
            onOpenProjectsModal={onOpenProjectsModal}
          />
        </div>

      </div>
    </section>
  );
};
