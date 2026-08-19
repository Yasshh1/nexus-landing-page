import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Layers, FolderKanban, Plus, Search, Sun, Moon } from 'lucide-react';

interface NavbarProps {
  onNavigate?: (id: string) => void;
  projectsCount?: number;
  onOpenProjectsModal?: () => void;
  onOpenCommandPalette?: () => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onNavigate, 
  projectsCount = 4, 
  onOpenProjectsModal,
  onOpenCommandPalette,
  isDarkMode = false,
  onToggleTheme
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (onNavigate) {
      onNavigate(id);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-subtle py-3' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <a 
            href="#" 
            className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-lg p-1"
            aria-label="Nexus Home"
          >
            <div className="w-9 h-9 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
              <Layers className="w-5 h-5 stroke-[2.2]" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xl tracking-tight text-slate-900 dark:text-white">Nexus</span>
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200/60 dark:border-brand-800">
                v2.4
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            <a 
              href="#product" 
              onClick={(e) => handleNavClick(e, 'product')}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 rounded px-1 py-0.5"
            >
              Product
            </a>

            {/* Dedicated All Projects Button */}
            <button
              type="button"
              onClick={onOpenProjectsModal}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 dark:text-brand-300 hover:text-brand-900 bg-brand-50 dark:bg-brand-950/80 hover:bg-brand-100 dark:hover:bg-brand-900 border border-brand-200/80 dark:border-brand-800/80 px-3 py-1 rounded-lg transition-colors"
            >
              <FolderKanban className="w-4 h-4 text-brand-600 dark:text-brand-400" />
              <span>Projects</span>
              <span className="bg-brand-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                {projectsCount}
              </span>
            </button>

            <a 
              href="#solutions" 
              onClick={(e) => handleNavClick(e, 'solutions')}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 rounded px-1 py-0.5"
            >
              Solutions
            </a>
            <a 
              href="#how-it-works" 
              onClick={(e) => handleNavClick(e, 'how-it-works')}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors focus-visible:ring-2 focus-visible:ring-brand-500 rounded px-1 py-0.5"
            >
              How it works
            </a>
          </nav>

          {/* Desktop Actions including Dark/Light Mode Toggle & Cmd+K */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg transition-all"
              aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDarkMode ? (
                <Sun className="w-4 h-4 text-amber-400 animate-rotateSunMoon" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700 animate-rotateSunMoon" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-slate-900 hover:bg-slate-200/80 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-lg transition-colors"
              title="Search commands (Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span>Search</span>
              <span className="text-[10px] font-mono font-bold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 px-1 rounded shadow-subtle">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenProjectsModal}
              className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-lg transition-colors shadow-subtle"
            >
              <Plus className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400 stroke-[3]" />
              <span>Add Project</span>
            </button>

            <a 
              href="#cta"
              onClick={(e) => handleNavClick(e, 'cta')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-slate-900 dark:bg-brand-600 hover:bg-slate-800 dark:hover:bg-brand-500 active:bg-slate-950 px-4 py-2 rounded-lg transition-all shadow-sm focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:ring-offset-2"
            >
              <span>Get started</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu trigger + theme toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-1.5 text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800"
              aria-label="Toggle theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 px-2 py-1 rounded-lg"
            >
              <Search className="w-3.5 h-3.5" />
              <span>⌘K</span>
            </button>

            <button
              type="button"
              onClick={onOpenProjectsModal}
              className="inline-flex items-center gap-1 text-xs font-semibold bg-brand-50 dark:bg-brand-950 text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800 px-2.5 py-1 rounded-lg"
            >
              <FolderKanban className="w-3.5 h-3.5 text-brand-600" />
              <span>Projects ({projectsCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-900 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-200 dark:border-slate-800 bg-white/98 dark:bg-slate-950/98 backdrop-blur-lg px-4 pt-3 pb-6 space-y-4 animate-slideDown shadow-lg">
          <nav className="flex flex-col space-y-3 pt-2">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center justify-between text-base font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-900 px-3 py-2 rounded-md hover:bg-slate-200 transition-colors text-left"
            >
              <div className="flex items-center gap-2">
                {isDarkMode ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-slate-700" />}
                <span>{isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenCommandPalette) onOpenCommandPalette();
              }}
              className="flex items-center justify-between text-base font-semibold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-900 px-3 py-2 rounded-md hover:bg-slate-200 transition-colors text-left"
            >
              <div className="flex items-center gap-2">
                <Search className="w-5 h-5 text-brand-600" />
                <span>Search Commands</span>
              </div>
              <span className="font-mono text-xs bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                ⌘K
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenProjectsModal) onOpenProjectsModal();
              }}
              className="flex items-center justify-between text-base font-semibold text-brand-700 dark:text-brand-300 bg-brand-50 dark:bg-brand-950 px-3 py-2 rounded-md hover:bg-brand-100 transition-colors text-left"
            >
              <div className="flex items-center gap-2">
                <FolderKanban className="w-5 h-5 text-brand-600" />
                <span>All Projects Directory</span>
              </div>
              <span className="bg-brand-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                {projectsCount}
              </span>
            </button>

            <a 
              href="#product" 
              onClick={(e) => handleNavClick(e, 'product')}
              className="text-base font-medium text-slate-700 dark:text-slate-300 hover:text-brand-600 px-3 py-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              Product
            </a>
            <a 
              href="#solutions" 
              onClick={(e) => handleNavClick(e, 'solutions')}
              className="text-base font-medium text-slate-700 dark:text-slate-300 hover:text-brand-600 px-3 py-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              Solutions
            </a>
            <a 
              href="#how-it-works" 
              onClick={(e) => handleNavClick(e, 'how-it-works')}
              className="text-base font-medium text-slate-700 dark:text-slate-300 hover:text-brand-600 px-3 py-2 rounded-md hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              How it works
            </a>
          </nav>
          
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2.5">
            <button 
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenProjectsModal) onOpenProjectsModal();
              }}
              className="w-full text-center text-slate-700 dark:text-slate-200 hover:text-slate-900 font-medium py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 text-brand-600 stroke-[3]" />
              <span>Add New Project</span>
            </button>
            <a 
              href="#cta"
              onClick={(e) => handleNavClick(e, 'cta')}
              className="w-full text-center text-white bg-brand-600 hover:bg-brand-700 font-medium py-2.5 rounded-lg transition-colors shadow-sm"
            >
              Get started
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
