import React, { useState, useEffect } from 'react';
import { 
  Search, 
  FolderKanban, 
  Zap, 
  Sparkles, 
  Layers, 
  Activity, 
  ArrowRight, 
  X
} from 'lucide-react';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenProjects: () => void;
  onSimulateData: () => void;
  onNavigate: (id: string) => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onOpenProjects,
  onSimulateData,
  onNavigate
}) => {
  const [query, setQuery] = useState('');

  // Global keydown shortcut listener for Cmd+K / Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'projects',
      title: 'Open Projects Directory',
      subtitle: 'View, filter, and add workspace projects',
      icon: FolderKanban,
      badge: 'PROJ',
      handler: () => {
        onClose();
        onOpenProjects();
      }
    },
    {
      id: 'simulate',
      title: 'Simulate Live Ingest Stream',
      subtitle: 'Simulate incoming GitHub & Jira events in real-time',
      icon: Zap,
      badge: 'LIVE',
      handler: () => {
        onClose();
        onSimulateData();
      }
    },
    {
      id: 'showcase',
      title: 'Jump to Interactive Product Demo',
      subtitle: 'Switch views for Overview, Projects, & AI Signals',
      icon: Layers,
      badge: 'DEMO',
      handler: () => {
        onClose();
        onNavigate('product');
      }
    },
    {
      id: 'howitworks',
      title: 'Explore 3-Stage Decision Pipeline',
      subtitle: 'See DATA -> SIGNAL -> ACTION transformation',
      icon: Activity,
      badge: 'CORE',
      handler: () => {
        onClose();
        onNavigate('how-it-works');
      }
    },
    {
      id: 'solutions',
      title: 'View Engineering Solutions',
      subtitle: 'Executive view, sprint ops, & risk mitigation',
      icon: Sparkles,
      badge: 'SOLN',
      handler: () => {
        onClose();
        onNavigate('solutions');
      }
    }
  ];

  const filteredActions = actions.filter(act => 
    act.title.toLowerCase().includes(query.toLowerCase()) ||
    act.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/70 backdrop-blur-md animate-slideDown">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-elevated w-full max-w-xl overflow-hidden my-auto text-slate-900 dark:text-slate-100">
        
        {/* Search Header Bar */}
        <div className="p-4 border-b border-slate-200/80 dark:border-slate-800 flex items-center gap-3 bg-slate-50 dark:bg-slate-950">
          <Search className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search action (e.g. Projects, Ingest, Demo)..."
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
          />
          <span className="hidden sm:inline-block text-[10px] font-bold text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-1.5 py-0.5 rounded shadow-subtle font-mono">
            ESC
          </span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command Results */}
        <div className="p-2 max-h-80 overflow-y-auto space-y-1">
          {filteredActions.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-500">
              No matching commands found for "{query}".
            </div>
          ) : (
            filteredActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  type="button"
                  onClick={action.handler}
                  className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-brand-50/80 dark:hover:bg-slate-800 transition-colors text-left group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 group-hover:bg-brand-600 group-hover:text-white flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-brand-900 dark:group-hover:text-brand-300">
                        {action.title}
                      </h4>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400">{action.subtitle}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-bold text-slate-400 dark:text-slate-400 group-hover:text-brand-700 dark:group-hover:text-brand-300 bg-white dark:bg-slate-800 px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700">
                      {action.badge}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-600 dark:group-hover:text-brand-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer info bar */}
        <div className="bg-slate-50 dark:bg-slate-950 px-4 py-2.5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-3">
            <span>Navigation & Action Palette</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Nexus Command Core v2.4</span>
          </div>
        </div>

      </div>
    </div>
  );
};
