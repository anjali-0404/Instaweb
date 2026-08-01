"use client";

import { useState } from "react";
import { Cpu, ArrowRight, Shield, CheckCircle2, Heart } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-background border-t border-white/10 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/5">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <a href="#" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-primary to-accent p-[1px]">
                <div className="w-full h-full bg-background rounded-[11px] flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-accent" />
                </div>
              </div>
              <span className="font-display font-bold text-xl text-white">
                OmniSync <span className="text-accent text-xs font-mono">CRM</span>
              </span>
            </a>

            <p className="text-slate-400 text-sm max-w-sm leading-relaxed">
              The 360° enterprise operating system unifying lead intake across 12+ connectors, automated HRMS payroll, and smart invoicing.
            </p>

            {/* Live Operational Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-success/10 border border-success/20 text-success text-xs font-mono">
              <span className="w-2 h-2 rounded-full bg-success animate-ping" />
              <span>All Systems Operational (99.99% Uptime)</span>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Core Modules</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#modules" className="hover:text-accent transition-colors">Lead Management 360°</a></li>
              <li><a href="#modules" className="hover:text-accent transition-colors">Enterprise HRMS Engine</a></li>
              <li><a href="#modules" className="hover:text-accent transition-colors">Smart Invoicing & Billing</a></li>
              <li><a href="#integrations" className="hover:text-accent transition-colors">12+ Connector Hub</a></li>
              <li><a href="#bento" className="hover:text-accent transition-colors">RBAC Governance</a></li>
            </ul>
          </div>

          {/* Connectors Links */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Connectors</h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#integrations" className="hover:text-accent transition-colors">Facebook Lead Ads</a></li>
              <li><a href="#integrations" className="hover:text-accent transition-colors">IndiaMART Sync</a></li>
              <li><a href="#integrations" className="hover:text-accent transition-colors">99acres & Housing.com</a></li>
              <li><a href="#integrations" className="hover:text-accent transition-colors">MagicBricks & WhatsApp</a></li>
              <li><a href="#integrations" className="hover:text-accent transition-colors">REST API & Webhooks</a></li>
            </ul>
          </div>

          {/* Newsletter Subscribe */}
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Stay Ahead</h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe to enterprise CRM strategy & operations updates.
            </p>

            {subscribed ? (
              <div className="p-3 rounded-xl bg-success/10 text-success text-xs flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-4 h-4" /> Subscribed successfully!
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  placeholder="name@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-card border border-white/10 text-white text-xs focus:outline-none focus:border-accent"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-xs shadow-glow hover:shadow-glow-accent transition-all flex items-center justify-center gap-1.5"
                >
                  Subscribe <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} OmniSync Technologies Inc. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-slate-300">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300">Terms of Service</a>
            <a href="#" className="hover:text-slate-300">Security & Compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
