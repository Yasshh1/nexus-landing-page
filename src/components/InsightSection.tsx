import React, { useState } from 'react';
import { Database, Zap, CheckCircle, ArrowRight, Activity, ArrowDown, Sparkles } from 'lucide-react';

export const InsightSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(2);

  const steps = [
    {
      number: '01',
      stage: 'DATA',
      badge: 'Raw Activity Streams',
      headline: '47 project updates',
      subtext: 'Commits, Jira issue status changes, Slack thread mentions, and CI build results automatically ingested in real-time.',
      icon: Database,
      accentColor: 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900',
      badgeColor: 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300',
      sampleDetails: [
        'Github: 14 commits merged to main',
        'Jira: 8 tickets moved to Review',
        'Datadog: Latency spike alert #402',
        'Slack: 25 thread updates in #launch-q3'
      ]
    },
    {
      number: '02',
      stage: 'SIGNAL',
      badge: 'Nexus Intelligence Core',
      headline: 'Delivery risk detected',
      subtext: 'Pattern synthesis identifies that payment integration failure rate correlates directly with open third-party webhook tasks.',
      icon: Zap,
      accentColor: 'border-amber-300 dark:border-amber-700/60 text-amber-900 dark:text-amber-300 bg-amber-50/50 dark:bg-amber-950/40',
      badgeColor: 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300',
      sampleDetails: [
        'Correlation match: 94% probability',
        'Impact assessment: High (Launch Blocker)',
        'Root cause trace: Stripe SDK timeout',
        'Affected milestones: Q3 Release'
      ]
    },
    {
      number: '03',
      stage: 'ACTION',
      badge: 'Contextual Next Step',
      headline: 'Review API integration before Friday',
      subtext: 'Nexus formulates an immediate, unambiguous recommendation with explicit owner assignment and deadline context.',
      icon: CheckCircle,
      accentColor: 'border-brand-300 dark:border-brand-700/60 text-brand-900 dark:text-brand-300 bg-brand-50/50 dark:bg-brand-950/40',
      badgeColor: 'bg-brand-100 dark:bg-brand-950 text-brand-800 dark:text-brand-300',
      sampleDetails: [
        'Assigned lead: Senior Integration Engineer',
        'Estimated resolution time: 4 hours',
        'Auto-generated Slack summary ready',
        '1-click calendar allocation available'
      ]
    }
  ];

  return (
    <section id="how-it-works" className="py-20 sm:py-28 bg-slate-50 dark:bg-slate-900/60 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold">
            <Activity className="w-3.5 h-3.5 text-brand-400" />
            <span>Decision Pipeline Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            From activity to action.
          </h2>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-normal">
            Nexus replaces static dashboard overload with an intelligent synthesis engine that translates raw team data into clear operational decisions.
          </p>
        </div>

        {/* 3-Stage Horizontal Process Flow Visual */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative reveal-on-scroll">
          
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isSelected = activeStep === idx;

            return (
              <div
                key={step.stage}
                onClick={() => setActiveStep(idx)}
                className={`relative p-6 sm:p-8 rounded-2xl border transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'bg-white dark:bg-slate-950 border-brand-500 shadow-elevated ring-2 ring-brand-500/20 scale-[1.02]'
                    : 'bg-white/80 dark:bg-slate-950/80 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-subtle'
                }`}
              >
                {/* Connector Arrow for Desktop */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-20">
                    <div className="w-8 h-8 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm flex items-center justify-center text-slate-400">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                )}

                {/* Connector Arrow for Mobile */}
                {idx < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-2 text-slate-300 dark:text-slate-700">
                    <ArrowDown className="w-5 h-5" />
                  </div>
                )}

                <div className="space-y-4">
                  {/* Top Bar with Badge & Stage */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-slate-400 dark:text-slate-500">STAGE {step.number}</span>
                    <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${step.badgeColor}`}>
                      {step.stage}
                    </span>
                  </div>

                  {/* Icon + Headline */}
                  <div className="flex items-start gap-3">
                    <div className={`p-2.5 rounded-xl border ${step.accentColor}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight leading-snug">
                        "{step.headline}"
                      </h3>
                    </div>
                  </div>

                  {/* Copy */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {step.subtext}
                  </p>

                  {/* Sample Details Expansion */}
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                    <span className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">
                      Under the hood
                    </span>
                    <ul className="space-y-1.5">
                      {step.sampleDetails.map((detail, dIdx) => (
                        <li key={dIdx} className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-brand-500"></span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            );
          })}

        </div>

        {/* Bottom Interactive Callout */}
        <div className="mt-12 text-center bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-subtle max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-brand-600 dark:text-brand-400" />
            <span>Interactive trace active. Click any stage card above to inspect engine metrics.</span>
          </div>
          <span className="font-semibold text-brand-700 dark:text-brand-300">Auto-Refreshed Live</span>
        </div>

      </div>
    </section>
  );
};
