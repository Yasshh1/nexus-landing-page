import React, { useState } from 'react';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';

export const FinalCTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section id="cta" className="py-20 sm:py-28 bg-slate-900 text-white relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-brand-600/15 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="bg-slate-950/80 rounded-3xl p-8 sm:p-12 md:p-16 border border-slate-800 shadow-elevated text-center space-y-8 reveal-on-scroll">
          
          {/* Top Brand Tag */}
          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-400/20 text-brand-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" />
              <span>Context-Driven Workspace</span>
            </div>
          </div>

          {/* Headline & Supporting Copy */}
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
              Make your next decision with context.
            </h2>
            
            <p className="text-base sm:text-lg text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto">
              Bring your work into focus with Nexus. Unify your projects, metrics, and team activity into one intelligent workspace.
            </p>
          </div>

          {/* Form / CTA Buttons */}
          <div className="pt-2 max-w-md mx-auto">
            {submitted ? (
              <div className="bg-emerald-500/10 border border-emerald-500/30 p-4 rounded-xl text-emerald-300 flex items-center justify-center gap-2 text-sm font-medium animate-slideDown">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                <span>Thank you! Your Nexus workspace setup invitation is ready.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your work email..."
                  className="w-full sm:flex-1 bg-slate-900 border border-slate-700 focus:border-brand-500 rounded-xl px-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                  aria-label="Work Email Address"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-950 bg-white hover:bg-slate-100 active:bg-slate-200 px-6 py-3.5 rounded-xl transition-all shadow-md focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
                >
                  <span>Explore Nexus</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

          {/* Clean feature assurances */}
          <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-400" />
              14-day free sandbox
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-400" />
              No credit card required
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle className="w-4 h-4 text-brand-400" />
              SOC2 Compliant data security
            </span>
          </div>

        </div>

      </div>
    </section>
  );
};
