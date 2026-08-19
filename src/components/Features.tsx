import React from 'react';
import { Layers, Radio, Sparkles, Target, ArrowUpRight } from 'lucide-react';

const featureList = [
  {
    icon: Layers,
    title: 'Unified workspace',
    copy: 'Bring projects, metrics, and activity together.',
    detail: 'Connect GitHub, Jira, Datadog, and Slack into a single source of truth without manual status reports.',
    tag: 'INTEGRATION'
  },
  {
    icon: Radio,
    title: 'Smart signals',
    copy: 'Surface important changes without digging through dashboards.',
    detail: 'Algorithmic pattern matching filters out routine noise to highlight real delivery risks and velocity spikes.',
    tag: 'INTELLIGENCE'
  },
  {
    icon: Sparkles,
    title: 'Actionable insights',
    copy: 'Turn activity into clear next steps.',
    detail: 'Get context-rich recommendations that tell your team who should act, why it matters, and when to deliver.',
    tag: 'DECISIONS'
  },
  {
    icon: Target,
    title: 'Focused workflow',
    copy: 'See what needs attention without unnecessary noise.',
    detail: 'Custom view filters and automated priority queues keep engineers and product leaders aligned on high-leverage tasks.',
    tag: 'EXECUTIVE VIEW'
  }
];

export const Features: React.FC = () => {
  return (
    <section id="solutions" className="py-20 sm:py-28 bg-white dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs font-bold text-brand-600 dark:text-brand-400 tracking-wider uppercase bg-brand-50 dark:bg-brand-950 px-3 py-1 rounded-full border border-brand-200/60 dark:border-brand-800">
            Core Capabilities
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineered for clarity and speed.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal">
            Nexus replaces endless status updates with automated intelligence built for modern engineering teams.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 reveal-on-scroll">
          {featureList.map((feat) => {
            const Icon = feat.icon;
            return (
              <div 
                key={feat.title}
                className="bg-slate-50/70 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-900 p-6 sm:p-8 rounded-2xl border border-slate-200/80 dark:border-slate-800 hover:border-brand-300 dark:hover:border-brand-500/50 transition-all duration-300 shadow-subtle hover:shadow-glow group flex flex-col justify-between hover:-translate-y-1"
              >
                <div className="space-y-4">
                  
                  {/* Icon & Tag sub-row */}
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/90 dark:border-slate-700 flex items-center justify-center text-brand-600 dark:text-brand-400 shadow-subtle group-hover:scale-105 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6 stroke-[2]" />
                    </div>
                    <span className="text-[10px] font-bold tracking-wider text-slate-400 dark:text-slate-500 font-mono">
                      {feat.tag}
                    </span>
                  </div>

                  {/* Headline & Copy */}
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                      {feat.title}
                    </h3>
                    
                    <p className="text-base font-semibold text-slate-700 dark:text-slate-300">
                      "{feat.copy}"
                    </p>
                    
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed pt-1">
                      {feat.detail}
                    </p>
                  </div>

                </div>

                {/* Subtle bottom arrow */}
                <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800 flex items-center gap-1 text-xs font-semibold text-brand-600 dark:text-brand-400 group-hover:translate-x-1 transition-transform">
                  <span>Explore framework</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
