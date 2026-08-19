import React, { useState } from 'react';
import { 
  GitBranch, 
  Layers, 
  MessageSquare, 
  Activity, 
  ShieldAlert, 
  Figma, 
  Sparkles,
  RefreshCw
} from 'lucide-react';

const initialTools = [
  {
    id: 'github',
    name: 'GitHub Enterprise',
    category: 'Version Control',
    icon: GitBranch,
    status: 'Connected',
    latency: '12ms',
    color: 'bg-slate-900 text-white'
  },
  {
    id: 'jira',
    name: 'Jira Software',
    category: 'Issue Tracking',
    icon: Layers,
    status: 'Connected',
    latency: '24ms',
    color: 'bg-blue-600 text-white'
  },
  {
    id: 'datadog',
    name: 'Datadog Monitoring',
    category: 'Metrics & Telemetry',
    icon: Activity,
    status: 'Connected',
    latency: '8ms',
    color: 'bg-purple-600 text-white'
  },
  {
    id: 'slack',
    name: 'Slack Workspaces',
    category: 'Communication',
    icon: MessageSquare,
    status: 'Connected',
    latency: '18ms',
    color: 'bg-emerald-600 text-white'
  },
  {
    id: 'sentry',
    name: 'Sentry Error Tracker',
    category: 'Exception Log Stream',
    icon: ShieldAlert,
    status: 'Connected',
    latency: '14ms',
    color: 'bg-rose-600 text-white'
  },
  {
    id: 'figma',
    name: 'Figma Systems',
    category: 'Design Handoff',
    icon: Figma,
    status: 'Connected',
    latency: '30ms',
    color: 'bg-amber-600 text-white'
  }
];

export const IntegrationsSection: React.FC = () => {
  const [toolsState] = useState(initialTools);
  const [syncingId, setSyncingId] = useState<string | null>(null);

  const handleSyncTool = (id: string) => {
    setSyncingId(id);
    setTimeout(() => {
      setSyncingId(null);
    }, 1200);
  };

  return (
    <section className="py-20 sm:py-24 bg-slate-900 text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-brand-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            <span>Zero Integration Overhead</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Connects seamlessly with your existing stack.
          </h2>

          <p className="text-base sm:text-lg text-slate-400 font-normal">
            Nexus ingests live webhooks, git commits, and ticket status updates in real-time. No workflow changes required.
          </p>
        </div>

        {/* 6 Integration Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 reveal-on-scroll">
          {toolsState.map((tool) => {
            const Icon = tool.icon;
            const isSyncing = syncingId === tool.id;

            return (
              <div
                key={tool.id}
                className="bg-slate-950 p-6 rounded-2xl border border-slate-800 hover:border-brand-500/50 transition-all duration-300 shadow-subtle hover:shadow-glow group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  
                  {/* Top Bar with Icon & Status */}
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tool.color} shadow-sm group-hover:scale-105 transition-transform`}>
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-0.5 rounded-full">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        {tool.status}
                      </span>
                    </div>
                  </div>

                  {/* Tool info */}
                  <div className="space-y-1">
                    <h3 className="text-base font-bold text-white group-hover:text-brand-300 transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-slate-400">{tool.category}</p>
                  </div>

                </div>

                {/* Sub-bar with latency & manual sync button */}
                <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                  <span className="font-mono text-[11px]">Latency: <strong className="text-emerald-400">{tool.latency}</strong></span>

                  <button
                    type="button"
                    onClick={() => handleSyncTool(tool.id)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2.5 py-1 rounded-lg transition-colors"
                  >
                    <RefreshCw className={`w-3 h-3 ${isSyncing ? 'animate-spin text-brand-400' : ''}`} />
                    <span>{isSyncing ? 'Syncing...' : 'Force Sync'}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
