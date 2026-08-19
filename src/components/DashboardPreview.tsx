import React, { useState } from 'react';
import { 
  TrendingUp, 
  AlertCircle, 
  Clock, 
  Sparkles, 
  Zap,
  Check,
  Plus,
  FolderKanban,
  Radio
} from 'lucide-react';
import { Project, AISignal } from '../types/landing';

interface DashboardPreviewProps {
  projects: Project[];
  onOpenProjectsModal: () => void;
}

const sampleAISignals: AISignal[] = [
  {
    id: 'sig-1',
    type: 'risk',
    title: 'Deployment Bottleneck Detected',
    sourceData: '47 updates across Github & Jira in last 48h',
    recommendation: 'Stripe Webhook Refactor is blocking API Gateway release. Reassign 1 engineer from Auth to unblock payload validation.',
    impact: 'High',
    confidence: 94,
    timestamp: '12m ago'
  }
];

export const DashboardPreview: React.FC<DashboardPreviewProps> = ({ 
  projects, 
  onOpenProjectsModal 
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'at-risk'>('all');
  const [appliedAction, setAppliedAction] = useState(false);
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});

  // Live Stream Simulation State
  const [simulatedEventsCount, setSimulatedEventsCount] = useState(48);
  const [lastSimulatedMessage, setLastSimulatedMessage] = useState<string | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);

  const handleSimulateIngest = () => {
    setIsSimulating(true);
    const sampleEvents = [
      'GitHub: 14 commits merged to #backend-gateway (Latency -12ms)',
      'Jira: 4 tickets moved to Verification by Sarah Chen',
      'Datadog: Memory consumption stabilized across 8 nodes',
      'Slack: Security audit sign-off confirmed by Elena'
    ];
    const randomEvent = sampleEvents[Math.floor(Math.random() * sampleEvents.length)];

    setTimeout(() => {
      setSimulatedEventsCount(prev => prev + 6);
      setLastSimulatedMessage(randomEvent);
      setIsSimulating(false);
    }, 800);
  };

  const toggleTask = (id: string) => {
    setCompletedTasks(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredProjects = activeFilter === 'at-risk' 
    ? projects.filter(p => p.status === 'at-risk') 
    : projects;

  const onTrackCount = projects.filter(p => p.status === 'on-track').length;
  const atRiskCount = projects.filter(p => p.status === 'at-risk').length;
  const healthScore = projects.length > 0 ? Math.round((onTrackCount / projects.length) * 100) : 100;

  return (
    <div className="w-full bg-white dark:bg-slate-950 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-elevated overflow-hidden text-slate-900 dark:text-slate-100 transition-all duration-300 relative">
      
      {/* Dashboard Top Navigation Bar */}
      <div className="bg-slate-900 text-white px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full ${isSimulating ? 'bg-amber-400 animate-ping' : 'bg-emerald-400 animate-pulse'}`}></span>
            <span className="text-xs font-semibold text-slate-300 tracking-wide uppercase">Workspace Live</span>
          </div>
          <div className="h-4 w-px bg-slate-700 hidden sm:block"></div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400">
            <span>Nexus Engine Syncing {projects.length} projects</span>
          </div>
        </div>

        {/* Action Controls & Simulate Button */}
        <div className="flex items-center gap-2">
          <button 
            type="button"
            onClick={handleSimulateIngest}
            className="text-xs font-semibold px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-brand-300 rounded-md transition-colors flex items-center gap-1.5 border border-slate-700"
            title="Simulate incoming real-time data"
          >
            <Radio className={`w-3.5 h-3.5 text-brand-400 ${isSimulating ? 'animate-spin' : ''}`} />
            <span>{isSimulating ? 'Ingesting...' : 'Simulate Ingest'}</span>
          </button>

          <button 
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors ${
              activeFilter === 'all' 
                ? 'bg-brand-600 text-white' 
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            }`}
          >
            All ({projects.length})
          </button>

          <button 
            type="button"
            onClick={() => setActiveFilter('at-risk')}
            className={`text-xs font-medium px-2.5 py-1 rounded-md transition-colors flex items-center gap-1 ${
              activeFilter === 'at-risk' 
                ? 'bg-amber-500 text-slate-950 font-semibold' 
                : 'text-amber-400 hover:bg-slate-800'
            }`}
          >
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Risk ({atRiskCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenProjectsModal}
            className="text-xs font-semibold px-3 py-1 bg-white hover:bg-slate-100 text-slate-950 rounded-md transition-all flex items-center gap-1 shadow-sm ml-1"
          >
            <Plus className="w-3.5 h-3.5 text-brand-600 stroke-[3]" />
            <span>Add / View</span>
          </button>
        </div>
      </div>

      {/* Live Stream Notification Banner if Triggered */}
      {lastSimulatedMessage && (
        <div className="bg-brand-950 text-brand-200 px-4 py-2 text-xs flex items-center justify-between border-b border-brand-800/60 animate-slideDown font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-ping"></span>
            <span>REALTIME EVENT INGESTED: <strong>{lastSimulatedMessage}</strong></span>
          </div>
          <span className="text-[10px] text-slate-400">Just now</span>
        </div>
      )}

      {/* Main Dashboard Workspace Body */}
      <div className="p-4 sm:p-6 space-y-6 bg-slate-50/50 dark:bg-slate-900/50">
        
        {/* KPI Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-subtle">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span>Workspace Health</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{healthScore}%</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">+4%</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">{onTrackCount} of {projects.length} projects on track</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-subtle">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span>Weekly Velocity</span>
              <TrendingUp className="w-3.5 h-3.5 text-brand-600 dark:text-brand-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">{simulatedEventsCount} pts</span>
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950 px-1.5 py-0.5 rounded">+18.5%</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">Live ingest points active</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-subtle">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span>Active Signals</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">2 Actionable</span>
              <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 px-1.5 py-0.5 rounded">High Impact</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">1 risk unblocked</p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-3.5 sm:p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-subtle">
            <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 text-xs font-medium">
              <span>Target Delivery</span>
              <Clock className="w-3.5 h-3.5 text-slate-400" />
            </div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">Aug 24</span>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Sprint 14</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">On schedule for release</p>
          </div>
        </div>

        {/* AI Insight Card Component */}
        <div className="bg-gradient-to-r from-brand-950 via-slate-900 to-slate-950 rounded-xl p-4 sm:p-5 text-white shadow-md relative overflow-hidden border border-brand-800/40">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-600/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 relative z-10">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-brand-500/20 border border-brand-400/30 px-2.5 py-1 rounded-full text-xs font-medium text-brand-300">
                  <Sparkles className="w-3.5 h-3.5 text-brand-400 animate-pulse" />
                  <span>Nexus Intelligent Signal</span>
                </div>
                <span className="text-xs text-slate-400">{sampleAISignals[0].timestamp}</span>
              </div>
              
              <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight">
                {sampleAISignals[0].title}
              </h3>
              
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {sampleAISignals[0].recommendation}
              </p>
            </div>

            <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-2 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-800">
              <span className="text-[11px] text-slate-400 flex items-center gap-1">
                <span>Confidence:</span>
                <span className="font-semibold text-brand-300">{sampleAISignals[0].confidence}%</span>
              </span>

              <button
                type="button"
                onClick={() => setAppliedAction(!appliedAction)}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg transition-all ${
                  appliedAction
                    ? 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                    : 'bg-brand-600 text-white hover:bg-brand-500 active:bg-brand-700 shadow-sm'
                }`}
              >
                {appliedAction ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Action Applied</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-3.5 h-3.5" />
                    <span>Apply Recommendation</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Content Layout Grid: Projects + Activity & Tasks */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Projects Column (2 Spans) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white tracking-tight">Active Projects & Status</h4>
                <span className="text-xs font-bold text-brand-600 dark:text-brand-400 bg-brand-50 dark:bg-brand-950 px-2 py-0.5 rounded-full border border-brand-200/60 dark:border-brand-800">
                  {projects.length} Total
                </span>
              </div>

              <button
                type="button"
                onClick={onOpenProjectsModal}
                className="text-xs text-brand-600 dark:text-brand-400 font-semibold hover:underline flex items-center gap-1"
              >
                <FolderKanban className="w-3.5 h-3.5" />
                <span>Open Directory</span>
              </button>
            </div>

            <div className="space-y-3">
              {filteredProjects.map((project) => (
                <div 
                  key={project.id}
                  className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-brand-200 dark:hover:border-brand-500/50 transition-all shadow-subtle hover:shadow-card group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-2.5 h-2.5 rounded-full ${
                        project.status === 'on-track' ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}></div>
                      <div>
                        <h5 className="text-sm font-semibold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                          {project.name}
                        </h5>
                        <span className="text-xs text-slate-500 dark:text-slate-400">{project.category}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 text-xs">
                      <span className={`px-2 py-0.5 rounded-full font-medium ${
                        project.status === 'on-track'
                          ? 'bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800'
                          : 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800'
                      }`}>
                        {project.status === 'on-track' ? 'On Track' : 'Risk Flagged'}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">{project.dueDate}</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 font-medium">
                      <span>Completion Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full transition-all duration-500 ${
                          project.status === 'on-track' ? 'bg-brand-600' : 'bg-amber-500'
                        }`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Owner & metrics sub-row */}
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                    <div className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-slate-200 dark:bg-slate-800 font-medium text-[10px] text-slate-700 dark:text-slate-300 flex items-center justify-center">
                        {project.owner.avatarUrl}
                      </span>
                      <span>{project.owner.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span>Velocity: <strong className="text-slate-700 dark:text-slate-300">{project.metrics.velocity}</strong></span>
                      {project.metrics.blockers > 0 && (
                        <span className="text-amber-600 dark:text-amber-400 font-medium">{project.metrics.blockers} Blocker</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Weekly Activity & Priority Checklist */}
          <div className="space-y-6">
            
            {/* Weekly Activity SVG Chart */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-subtle space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Weekly Output Visual</h4>
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded">+18% vs avg</span>
              </div>

              {/* Synthetic Bar Chart Graphic */}
              <div className="h-32 pt-4 flex items-end justify-between gap-2 px-1">
                {[
                  { day: 'Mon', val: 40, active: false },
                  { day: 'Tue', val: 65, active: false },
                  { day: 'Wed', val: 90, active: true },
                  { day: 'Thu', val: 75, active: false },
                  { day: 'Fri', val: 85, active: false },
                  { day: 'Sat', val: 30, active: false },
                  { day: 'Sun', val: 20, active: false }
                ].map((bar, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-md h-24 flex items-end overflow-hidden p-0.5">
                      <div 
                        className={`w-full rounded-t transition-all duration-300 ${
                          bar.active ? 'bg-brand-600 shadow-sm' : 'bg-brand-200 dark:bg-brand-900'
                        }`}
                        style={{ height: `${bar.val}%` }}
                      ></div>
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Priority Items Checklist */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-subtle space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-900 dark:text-white">Priority Decisions</h4>
                <span className="text-[11px] text-slate-400">3 items</span>
              </div>

              <div className="space-y-2 text-xs">
                {[
                  { id: 't1', text: 'Approve API schema changes for v3 gateway', tag: 'Architect' },
                  { id: 't2', text: 'Resolve webhook timeout in Stripe connector', tag: 'Payments' },
                  { id: 't3', text: 'Review security audit log for biometrics flow', tag: 'Security' }
                ].map((item) => {
                  const isDone = completedTasks[item.id];
                  return (
                    <div 
                      key={item.id} 
                      onClick={() => toggleTask(item.id)}
                      className={`p-2.5 rounded-lg border transition-all cursor-pointer flex items-start gap-2.5 ${
                        isDone 
                          ? 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400' 
                          : 'bg-white dark:bg-slate-900 border-slate-200/70 dark:border-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <div className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                        isDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-300 dark:border-slate-700'
                      }`}>
                        {isDone && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div className="flex-1">
                        <p className={`font-medium ${isDone ? 'line-through' : ''}`}>
                          {item.text}
                        </p>
                        <span className="inline-block mt-1 text-[10px] text-slate-500 dark:text-slate-400 font-medium bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">
                          {item.tag}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Dashboard Footer Sub-bar */}
      <div className="bg-slate-50 dark:bg-slate-900 px-4 sm:px-6 py-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-600"></span>
            Sample Nexus Interactive Sandbox
          </span>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onOpenProjectsModal} className="hover:text-slate-800 dark:hover:text-white cursor-pointer font-medium text-brand-600 dark:text-brand-400">
            Open All Projects ({projects.length})
          </button>
          <span>•</span>
          <button type="button" onClick={handleSimulateIngest} className="hover:text-slate-800 dark:hover:text-white cursor-pointer font-medium">
            Simulate Event Stream
          </button>
        </div>
      </div>
    </div>
  );
};
