import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FolderKanban, 
  Activity, 
  Sparkles, 
  Search, 
  Bell, 
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Plus
} from 'lucide-react';
import { Project } from '../types/landing';

interface ProductShowcaseProps {
  projects: Project[];
  onOpenProjectsModal: () => void;
}

export const ProductShowcase: React.FC<ProductShowcaseProps> = ({
  projects,
  onOpenProjectsModal
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'projects' | 'activity' | 'ai'>('overview');
  const [searchQuery, setSearchQuery] = useState('');

  const onTrackCount = projects.filter(p => p.status === 'on-track').length;
  const atRiskProjects = projects.filter(p => p.status === 'at-risk');

  return (
    <section id="product" className="py-20 sm:py-28 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-semibold border border-brand-200/60">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Application Demo</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            See the signal behind the noise.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 font-normal">
            Everything your team needs to understand progress, spot risks, and decide what deserves attention.
          </p>
        </div>

        {/* Full SaaS Interactive Application Container */}
        <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-elevated overflow-hidden reveal-on-scroll">
          
          {/* App Window Header Bar */}
          <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 mr-3">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block"></span>
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block"></span>
              </div>
              <span className="text-xs font-semibold text-slate-400 font-mono">nexus.app/workspace/acme-org</span>
            </div>

            <div className="hidden sm:flex items-center gap-3">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter signals or projects..." 
                  className="bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-500 w-48"
                />
              </div>

              <button
                type="button"
                onClick={onOpenProjectsModal}
                className="inline-flex items-center gap-1 text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white px-2.5 py-1 rounded-md transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Manage Projects</span>
              </button>

              <button type="button" className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800">
                <Bell className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* SaaS App Layout: Sidebar + Main Stage */}
          <div className="flex flex-col md:flex-row min-h-[520px]">
            
            {/* Sidebar */}
            <aside className="w-full md:w-64 bg-slate-950/60 p-4 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col justify-between">
              <div className="space-y-6">
                
                {/* Organization Label */}
                <div className="flex items-center justify-between px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-brand-600 flex items-center justify-center font-bold text-xs text-white">
                      A
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Acme Engineering</h4>
                      <p className="text-[10px] text-slate-400">Scale Plan • {projects.length} Projects</p>
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                </div>

                {/* Navigation Links */}
                <nav className="space-y-1" aria-label="Sidebar navigation">
                  <button
                    type="button"
                    onClick={() => setActiveTab('overview')}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      activeTab === 'overview'
                        ? 'bg-brand-600 text-white font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span>Workspace Overview</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('projects')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      activeTab === 'projects'
                        ? 'bg-brand-600 text-white font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <FolderKanban className="w-4 h-4" />
                      <span>Active Projects</span>
                    </div>
                    <span className="text-[10px] bg-slate-800 text-slate-300 px-1.5 py-0.5 rounded">
                      {projects.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('activity')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      activeTab === 'activity'
                        ? 'bg-brand-600 text-white font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Activity className="w-4 h-4" />
                      <span>Team Activity Feed</span>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab('ai')}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                      activeTab === 'ai'
                        ? 'bg-brand-600 text-white font-semibold'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>AI Intelligence Signals</span>
                    </div>
                    <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-bold">2 NEW</span>
                  </button>
                </nav>
              </div>

              {/* Sidebar Footer Info */}
              <div className="pt-4 border-t border-slate-800 text-[11px] font-medium space-y-2">
                <button
                  type="button"
                  onClick={onOpenProjectsModal}
                  className="w-full text-center text-brand-300 hover:text-white bg-brand-950 border border-brand-500/40 hover:bg-brand-900 py-1.5 rounded-lg transition-colors flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>View All Projects ({projects.length})</span>
                </button>
              </div>
            </aside>

            {/* Main Stage Content */}
            <main className="flex-1 p-4 sm:p-6 bg-slate-900 overflow-y-auto">
              
              {/* Overview Tab Content */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  
                  {/* Top Bar */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-4">
                    <div>
                      <h3 className="text-lg font-bold text-white">Executive Command Overview</h3>
                      <p className="text-xs text-slate-400">Synchronized cross-functional project status and metrics</p>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <button 
                        type="button"
                        onClick={onOpenProjectsModal}
                        className="bg-brand-600 text-white px-3 py-1 rounded-md font-semibold hover:bg-brand-500 flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Project</span>
                      </button>
                    </div>
                  </div>

                  {/* Top 3 Cards Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Overall Project Health</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      </div>
                      <div className="mt-2 text-2xl font-bold text-white">
                        {projects.length > 0 ? Math.round((onTrackCount / projects.length) * 100) : 100}%
                      </div>
                      <p className="text-[11px] text-emerald-400 mt-1">{onTrackCount} of {projects.length} on track</p>
                    </div>

                    <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Release Confidence</span>
                        <Sparkles className="w-4 h-4 text-brand-400" />
                      </div>
                      <div className="mt-2 text-2xl font-bold text-white">High (91%)</div>
                      <p className="text-[11px] text-slate-400 mt-1">Based on test coverage & git activity</p>
                    </div>

                    <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Attention Required</span>
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                      </div>
                      <div className="mt-2 text-2xl font-bold text-amber-400">{atRiskProjects.length} Items</div>
                      <p className="text-[11px] text-amber-300/80 mt-1">Flagged for delivery review</p>
                    </div>
                  </div>

                  {/* AI Generated Insight Panel */}
                  <div className="bg-slate-950 p-5 rounded-xl border border-brand-500/30 space-y-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-brand-400" />
                      <h4 className="text-sm font-semibold text-white">AI-Generated Decision Context</h4>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed">
                      Analysis of recent commits and task progress across <strong className="text-white">{projects.length} projects</strong> reveals that active sprints are progressing nicely, but <strong className="text-amber-300">{atRiskProjects[0]?.name || 'Stripe Webhook Refactor'}</strong> has open delivery risk.
                    </p>

                    <div className="bg-slate-900/90 p-3 rounded-lg border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        <span className="text-slate-300">Recommended Action: Open projects directory to allocate lead engineer.</span>
                      </div>
                      <button 
                        type="button"
                        onClick={onOpenProjectsModal}
                        className="text-brand-400 font-semibold cursor-pointer hover:underline flex items-center gap-1"
                      >
                        Open Directory <ArrowUpRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                </div>
              )}

              {/* Projects Tab */}
              {activeTab === 'projects' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h3 className="text-lg font-bold text-white">
                      Active Projects Directory ({projects.length})
                    </h3>
                    <button
                      type="button"
                      onClick={onOpenProjectsModal}
                      className="text-xs font-semibold bg-brand-600 hover:bg-brand-500 text-white px-3 py-1.5 rounded-lg flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Manage All Projects</span>
                    </button>
                  </div>
                  
                  <div className="space-y-3">
                    {projects.map((p) => (
                      <div key={p.id} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between gap-4">
                        <div className="space-y-1">
                          <h4 className="text-sm font-semibold text-white">{p.name}</h4>
                          <span className="text-xs text-slate-400">{p.category} • Owner: {p.owner.name}</span>
                        </div>
                        <div className="text-right space-y-1">
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded capitalize ${
                            p.status === 'on-track' 
                              ? 'bg-emerald-500/20 text-emerald-400' 
                              : p.status === 'at-risk'
                              ? 'bg-amber-500/20 text-amber-300'
                              : 'bg-slate-700 text-slate-300'
                          }`}>
                            {p.status.replace('-', ' ')}
                          </span>
                          <p className="text-xs text-slate-400">{p.progress}% Completed</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Activity Tab */}
              {activeTab === 'activity' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3">
                    Real-time Team Activity Feed
                  </h3>

                  <div className="space-y-3 text-xs">
                    {[
                      { user: 'Alex Rivera', action: 'merged pull request #402', target: 'Stripe webhook retry logic', time: '12m ago' },
                      { user: 'Sarah Chen', action: 'updated API benchmark score', target: 'Gateway latency lowered to 14ms', time: '28m ago' },
                      { user: 'Nexus Bot', action: 'flagged dependency conflict', target: 'Auth SDK v2.1 requires update', time: '1h ago' },
                      { user: 'Elena Rostova', action: 'completed security checklist', target: 'Biometrics encryption standard verified', time: '2h ago' }
                    ].map((act, i) => (
                      <div key={i} className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 flex items-center justify-between gap-3">
                        <div>
                          <strong className="text-white">{act.user}</strong>{' '}
                          <span className="text-slate-400">{act.action}</span> —{' '}
                          <span className="text-brand-300 font-mono">{act.target}</span>
                        </div>
                        <span className="text-slate-500 whitespace-nowrap text-[11px]">{act.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* AI Intelligence Tab */}
              {activeTab === 'ai' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white border-b border-slate-800 pb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-400" />
                    Nexus AI Intelligence Signals
                  </h3>

                  <div className="grid grid-cols-1 gap-4 text-xs">
                    <div className="bg-slate-950 p-4 rounded-xl border border-rose-500/40 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-rose-400 font-semibold uppercase tracking-wider text-[10px]">High Impact Risk Signal</span>
                        <span className="text-slate-400">94% Confidence</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">Stripe Webhook Delivery Risk</h4>
                      <p className="text-slate-300">
                        Webhook response time exceeds 800ms threshold under high concurrency. Immediate review required before Friday release.
                      </p>
                    </div>

                    <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/40 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-400 font-semibold uppercase tracking-wider text-[10px]">Opportunity Signal</span>
                        <span className="text-slate-400">88% Confidence</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">Early Release Opportunity for Mobile Auth</h4>
                      <p className="text-slate-300">
                        All critical criteria and security checks passed. Mobile Auth can ship 3 days ahead of schedule.
                      </p>
                    </div>
                  </div>
                </div>
              )}

            </main>
          </div>

        </div>

      </div>
    </section>
  );
};
