import React from 'react';
import { Layers } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Brand Info (2 spans on desktop) */}
          <div className="col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold">
                <Layers className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white tracking-tight">Nexus</span>
            </a>

            <p className="text-slate-400 leading-relaxed max-w-sm">
              Nexus brings your projects, metrics, and team activity into one intelligent workspace so you can understand what is happening and decide what to do next.
            </p>

            <div className="text-slate-500 font-mono text-[11px]">
              &copy; {new Date().getFullYear()} Nexus Technologies Inc. All rights reserved.
            </div>
          </div>

          {/* Product Column */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">Product</h4>
            <ul className="space-y-2.5">
              <li><a href="#product" className="hover:text-white transition-colors">Overview</a></li>
              <li><a href="#product" className="hover:text-white transition-colors">Signal Engine</a></li>
              <li><a href="#product" className="hover:text-white transition-colors">Integrations</a></li>
              <li><a href="#product" className="hover:text-white transition-colors">Security & SOC2</a></li>
              <li><a href="#product" className="hover:text-white transition-colors">Release Notes</a></li>
            </ul>
          </div>

          {/* Solutions Column */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">Solutions</h4>
            <ul className="space-y-2.5">
              <li><a href="#solutions" className="hover:text-white transition-colors">Engineering Leads</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Product Directors</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Sprint Operations</a></li>
              <li><a href="#solutions" className="hover:text-white transition-colors">Exec Command</a></li>
            </ul>
          </div>

          {/* Resources & Legal Column */}
          <div className="space-y-3">
            <h4 className="font-semibold text-white uppercase tracking-wider text-[11px]">Company & Legal</h4>
            <ul className="space-y-2.5">
              <li><a href="#how-it-works" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cookie Settings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">System Status</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal Disclaimer Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-slate-500 gap-4">
          <p>
            Nexus is a fictional SaaS demonstration product designed for engineering performance evaluation.
          </p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer">Privacy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer">Security</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
