"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ShieldCheck,
  Zap,
  Globe2,
  Lock,
  Clock,
  Rocket,
  TrendingUp,
  Sliders,
  CheckCircle2,
} from "lucide-react";

export default function BentoGrid() {
  const [toggleAdmin, setToggleAdmin] = useState(true);
  const [toggleManager, setToggleManager] = useState(true);
  const [toggleRep, setToggleRep] = useState(false);

  return (
    <section id="bento" className="py-28 relative bg-background border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 text-secondary-light text-xs font-semibold uppercase tracking-wider mb-4">
            <Sliders className="w-3.5 h-3.5" /> Enterprise Architecture
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Engineered for <span className="gradient-text-accent">Scale, Speed & Trust.</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Built from the ground up to meet strict enterprise compliance, real-time analytics velocity, and zero-downtime reliability.
          </p>
        </div>

        {/* Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Real-time Analytics (Span 2) */}
          <div className="md:col-span-2 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-primary/40 transition-all flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="p-3 rounded-2xl bg-primary/10 text-primary-light border border-primary/20">
                  <Activity className="w-6 h-6" />
                </span>
                <span className="text-xs font-mono text-success bg-success/10 px-2.5 py-1 rounded-full border border-success/20">
                  Live Telemetry
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">
                Real-time Pipeline & Revenue Analytics
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Interactive real-time charts capturing conversion velocity, lead source ROI, and team response bottlenecks across all channels.
              </p>
            </div>

            {/* Interactive Mini Chart Mock */}
            <div className="bg-background/80 rounded-2xl p-4 border border-white/5 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                <span>Revenue Growth (Q3 2026)</span>
                <span className="text-success font-semibold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +42.8%
                </span>
              </div>
              <div className="h-24 flex items-end justify-between gap-2 pt-2">
                {[35, 45, 60, 52, 78, 85, 95, 110, 125].map((height, i) => (
                  <div key={i} className="w-full bg-card rounded-t overflow-hidden flex flex-col justify-end">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      transition={{ duration: 0.8, delay: i * 0.05 }}
                      className="bg-gradient-to-t from-primary to-accent rounded-t w-full"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 2: Autonomous Workflows */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/40 transition-all flex flex-col justify-between">
            <div>
              <div className="p-3 w-fit rounded-2xl bg-accent/10 text-accent border border-accent/20 mb-4">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">
                Autonomous Trigger Workflows
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Automatically assign incoming leads, send WhatsApp greetings, and generate invoices without human intervention.
              </p>
            </div>

            <div className="space-y-2 text-xs font-mono">
              <div className="p-2.5 rounded-xl bg-background border border-accent/30 text-slate-200 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent animate-ping" />
                <span>Lead Captured → WhatsApp Triggered</span>
              </div>
              <div className="p-2.5 rounded-xl bg-background border border-white/5 text-slate-400 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                <span>Follow-up scheduled (24 hrs)</span>
              </div>
            </div>
          </div>

          {/* Card 3: Bank-Grade Security */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-secondary/40 transition-all flex flex-col justify-between">
            <div>
              <div className="p-3 w-fit rounded-2xl bg-secondary/10 text-secondary-light border border-secondary/20 mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">
                Bank-Grade 256-bit AES
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                SOC2 Type II compliant encryption for customer PII, financial records, and employee HR documentation.
              </p>
            </div>

            <div className="p-3 rounded-xl bg-background border border-white/5 text-xs text-center font-mono text-slate-300">
              <Lock className="w-4 h-4 text-success mx-auto mb-1" />
              <span>SOC2 Type II Certified</span>
            </div>
          </div>

          {/* Card 4: Global Cloud Infrastructure */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/40 transition-all flex flex-col justify-between">
            <div>
              <div className="p-3 w-fit rounded-2xl bg-accent/10 text-accent border border-accent/20 mb-4">
                <Globe2 className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">
                99.99% Multi-Region Cloud
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Active-active multi-region edge deployment with automatic failover and zero data loss.
              </p>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-300 font-mono pt-2 border-t border-white/5">
              <span>Latency</span>
              <span className="text-success font-semibold">&lt; 15ms global</span>
            </div>
          </div>

          {/* Card 5: Role-Based Access Control (Span 2) */}
          <div className="md:col-span-2 glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-primary/40 transition-all flex flex-col justify-between">
            <div>
              <div className="p-3 w-fit rounded-2xl bg-primary/10 text-primary-light border border-primary/20 mb-4">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="font-display font-bold text-2xl text-white mb-2">
                Granular Role-Based Access (RBAC)
              </h3>
              <p className="text-slate-400 text-sm mb-6">
                Control permissions down to individual field levels for Sales Reps, HR Managers, and Executive Leadership.
              </p>
            </div>

            {/* Interactive Toggle Permission Control Mock */}
            <div className="bg-background/90 rounded-2xl p-4 border border-white/5 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white font-medium">Executive Admin (Full Access)</span>
                <button
                  onClick={() => setToggleAdmin(!toggleAdmin)}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors ${toggleAdmin ? "bg-success" : "bg-slate-700"}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${toggleAdmin ? "translate-x-5" : ""}`} />
                </button>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">HR Manager (Payroll & Attendance)</span>
                <button
                  onClick={() => setToggleManager(!toggleManager)}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors ${toggleManager ? "bg-success" : "bg-slate-700"}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${toggleManager ? "translate-x-5" : ""}`} />
                </button>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300">Sales Executive (Leads Only)</span>
                <button
                  onClick={() => setToggleRep(!toggleRep)}
                  className={`w-10 h-5 rounded-full p-0.5 transition-colors ${toggleRep ? "bg-success" : "bg-slate-700"}`}
                >
                  <div className={`w-4 h-4 rounded-full bg-white transition-transform ${toggleRep ? "translate-x-5" : ""}`} />
                </button>
              </div>
            </div>
          </div>

          {/* Card 6: 24x7 Support & Fast Deployment */}
          <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-accent/40 transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="p-3 rounded-2xl bg-accent/10 text-accent border border-accent/20">
                  <Clock className="w-6 h-6" />
                </span>
                <span className="p-3 rounded-2xl bg-primary/10 text-primary-light border border-primary/20">
                  <Rocket className="w-6 h-6" />
                </span>
              </div>
              <h3 className="font-display font-bold text-xl text-white mb-2">
                24x7 Support & Instant Setup
              </h3>
              <p className="text-slate-400 text-sm mb-4">
                Dedicated account manager with 15-minute SLA support and 1-day migration wizard.
              </p>
            </div>

            <div className="text-xs text-accent font-mono">
              ★ 4.9/5 Rating across 1,200+ Enterprise Reviews
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
