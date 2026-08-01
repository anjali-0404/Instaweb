"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CRM_MODULES } from "@/lib/constants";
import {
  Users,
  UserCheck,
  FileText,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  Zap,
} from "lucide-react";

interface FeaturesShowcaseProps {
  onOpenDemoModal: () => void;
}

export default function FeaturesShowcase({ onOpenDemoModal }: FeaturesShowcaseProps) {
  const [activeTab, setActiveTab] = useState("leads");

  const activeModule = CRM_MODULES.find((m) => m.id === activeTab) || CRM_MODULES[0];

  const getTabIcon = (id: string) => {
    switch (id) {
      case "leads":
        return <Users className="w-5 h-5" />;
      case "hrms":
        return <UserCheck className="w-5 h-5" />;
      case "invoicing":
        return <FileText className="w-5 h-5" />;
      default:
        return <Layers className="w-5 h-5" />;
    }
  };

  return (
    <section id="modules" className="py-28 relative bg-background border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Core Suite Modules
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Three Core Engines. <br className="hidden sm:inline" />
            <span className="gradient-text-accent">One Unified Control Center.</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Stop stitching together disconnected SaaS tools. OmniSync natively embeds Lead Capture, Enterprise HRMS, and Billing under one hood.
          </p>
        </div>

        {/* Tab Selector Pill Switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl glass-card border border-white/10 gap-2">
            {CRM_MODULES.map((mod) => {
              const isActive = mod.id === activeTab;
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveTab(mod.id)}
                  className={`relative flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isActive ? "text-white shadow-glow" : "text-slate-400 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeModuleTab"
                      className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-xl"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{getTabIcon(mod.id)}</span>
                  <span className="relative z-10">{mod.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Active Module Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeModule.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center glass-card p-6 sm:p-10 rounded-3xl border border-white/10 shadow-glass"
          >
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-accent bg-accent/10 px-3 py-1 rounded-full border border-accent/20">
                <Zap className="w-3.5 h-3.5" /> MODULE OVERVIEW
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-4xl text-white">
                {activeModule.subtitle}
              </h3>
              <p className="text-slate-300 text-base leading-relaxed">
                {activeModule.description}
              </p>

              {/* Highlights Checklist */}
              <div className="space-y-3 pt-2">
                {activeModule.highlights.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm text-slate-200">
                    <span className="p-1 rounded bg-success/10 text-success mt-0.5">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Module Metrics Row */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                {activeModule.metrics.map((m, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-slate-400 text-xs font-medium">{m.label}</div>
                    <div className="text-white font-display font-bold text-lg sm:text-2xl text-accent">{m.value}</div>
                    <div className="text-[11px] text-slate-400">{m.change}</div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenDemoModal}
                  className="px-6 py-3 rounded-full bg-white text-background font-bold text-sm hover:bg-slate-200 transition-all flex items-center gap-2"
                >
                  Explore {activeModule.title} <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right Interactive Mock Preview Column */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl bg-card border border-white/10 p-6 shadow-2xl overflow-hidden">
                {/* Background Ambient Glow */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

                {activeModule.id === "leads" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-white/10">
                      <span className="font-semibold text-white text-sm">Lead Pipeline (Auto-Scored)</span>
                      <span className="text-xs text-accent font-mono">12 Live Sources Connected</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3 rounded-xl bg-background border border-accent/30 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-semibold text-white">Anand Agarwal</div>
                          <div className="text-xs text-slate-400">Via IndiaMART • Commercial Property</div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-accent/20 text-accent font-mono text-xs font-bold">Score 98/100</span>
                      </div>

                      <div className="p-3 rounded-xl bg-background border border-white/5 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-semibold text-white">Sneha K.</div>
                          <div className="text-xs text-slate-400">Via 99acres • 3 BHK Luxury Flat</div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-success/20 text-success font-mono text-xs font-bold">Auto-Contacted</span>
                      </div>

                      <div className="p-3 rounded-xl bg-background border border-white/5 flex items-center justify-between">
                        <div>
                          <div className="text-sm font-semibold text-white">Devraj Patel</div>
                          <div className="text-xs text-slate-400">Via Facebook Ads • Fleet Logistics</div>
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-secondary/20 text-secondary-light font-mono text-xs font-bold">Demo Scheduled</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeModule.id === "hrms" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-white/10">
                      <span className="font-semibold text-white text-sm">HRMS Operations & Payroll</span>
                      <span className="text-xs text-success font-mono">Geo-Fence Active</span>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-background border border-white/5 text-center">
                        <div className="text-xs text-slate-400">On-Time Attendance</div>
                        <div className="text-xl font-bold text-white mt-1">99.4%</div>
                      </div>
                      <div className="p-3 rounded-xl bg-background border border-white/5 text-center">
                        <div className="text-xs text-slate-400">Leave Approvals</div>
                        <div className="text-xl font-bold text-accent mt-1">Instant AI</div>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-background border border-white/5 space-y-2">
                      <div className="flex justify-between text-xs text-slate-300">
                        <span>August Payroll Calculation</span>
                        <span className="text-success font-semibold">100% Calculated</span>
                      </div>
                      <div className="w-full h-2 bg-card rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-success to-accent w-full" />
                      </div>
                    </div>
                  </div>
                )}

                {activeModule.id === "invoicing" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-3 border-b border-white/10">
                      <span className="font-semibold text-white text-sm">Automated Billing Pipeline</span>
                      <span className="text-xs text-accent font-mono">GST & Multi-Currency</span>
                    </div>

                    <div className="p-4 rounded-xl bg-background border border-white/5 space-y-3">
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Invoice #INV-2026-889</span>
                        <span className="text-success font-bold">$14,500.00 Paid</span>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-slate-400">Invoice #INV-2026-890</span>
                        <span className="text-secondary-light font-bold">Auto-Reminder Sent</span>
                      </div>
                    </div>

                    <div className="p-3 rounded-xl bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 text-xs text-slate-200 flex items-center justify-between">
                      <span>Monthly Recurring Revenue (MRR)</span>
                      <span className="text-white font-bold text-base">$184,200.00</span>
                    </div>
                  </div>
                )}

              </div>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
