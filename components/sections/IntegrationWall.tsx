"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { INTEGRATION_CONNECTORS, Connector } from "@/lib/constants";
import {
  PhoneCall,
  Globe,
  Facebook,
  Store,
  Building,
  Home,
  Building2,
  FileSpreadsheet,
  MessageSquare,
  FileText,
  Code2,
  Webhook,
  Cpu,
  ArrowRight,
  Zap,
  CheckCircle,
  RefreshCw,
} from "lucide-react";

export default function IntegrationWall() {
  const [hoveredConnector, setHoveredConnector] = useState<Connector | null>(null);

  const getConnectorIcon = (iconName: string) => {
    switch (iconName) {
      case "Facebook":
        return <Facebook className="w-6 h-6 text-[#1877F2]" />;
      case "Store":
        return <Store className="w-6 h-6 text-[#FF6F00]" />;
      case "Building":
        return <Building className="w-6 h-6 text-[#0078DB]" />;
      case "Home":
        return <Home className="w-6 h-6 text-[#E03B52]" />;
      case "Building2":
        return <Building2 className="w-6 h-6 text-[#D32F2F]" />;
      case "PhoneCall":
        return <PhoneCall className="w-6 h-6 text-[#0072BB]" />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className="w-6 h-6 text-[#0F9D58]" />;
      case "Globe":
        return <Globe className="w-6 h-6 text-[#6366F1]" />;
      case "MessageSquare":
        return <MessageSquare className="w-6 h-6 text-[#25D366]" />;
      case "FileText":
        return <FileText className="w-6 h-6 text-[#107C41]" />;
      case "Code2":
        return <Code2 className="w-6 h-6 text-[#06B6D4]" />;
      case "Webhook":
        return <Webhook className="w-6 h-6 text-[#7C3AED]" />;
      default:
        return <Zap className="w-6 h-6 text-accent" />;
    }
  };


  return (
    <section id="integrations" className="py-28 relative bg-grid-pattern overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] radial-glow rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
            <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Real-time Lead Intake Engines
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Connect Every Channel. <br className="hidden sm:inline" />
            <span className="gradient-text-accent">Zero Missed Leads.</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            OmniSync automatically imports and auto-assigns leads from Facebook Ads, IndiaMART, 99acres, Housing, MagicBricks, WhatsApp, and custom Webhooks.
          </p>
        </div>

        {/* Central OmniSync Hub & Grid Architecture */}
        <div className="relative">

          {/* Central Hub Core Node */}
          <div className="flex justify-center mb-16">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="relative p-6 rounded-3xl glass-card border border-accent/40 shadow-glow flex flex-col items-center gap-3 bg-card/90 max-w-md w-full text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary via-secondary to-accent p-[1px] shadow-glow">
                <div className="w-full h-full bg-background rounded-[15px] flex items-center justify-center">
                  <Cpu className="w-8 h-8 text-accent animate-pulse-slow" />
                </div>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl text-white">OmniSync Core Engine</h3>
                <p className="text-xs text-slate-400 font-mono mt-1">
                  12 Active Pipelines • Real-time Automated Intake & AI Scoring
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs text-success bg-success/10 px-3 py-1 rounded-full border border-success/20 font-semibold">
                <CheckCircle className="w-3.5 h-3.5" /> All Connectors Operating at 99.99%
              </div>
            </motion.div>
          </div>

          {/* Connectors Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {INTEGRATION_CONNECTORS.map((connector) => (
              <motion.div
                key={connector.id}
                onMouseEnter={() => setHoveredConnector(connector)}
                onMouseLeave={() => setHoveredConnector(null)}
                whileHover={{ y: -6, scale: 1.03 }}
                className="relative group p-5 rounded-2xl glass-card glass-card-hover cursor-pointer border border-white/10 flex flex-col items-center text-center justify-between min-h-[160px]"
              >
                {/* Glowing border highlight on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-transparent via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="p-3 rounded-xl bg-card border border-white/5 shadow-inner">
                  {getConnectorIcon(connector.iconName)}
                </div>

                <div className="mt-3">
                  <h4 className="font-semibold text-white text-sm group-hover:text-accent transition-colors">
                    {connector.name}
                  </h4>
                  <p className="text-[11px] text-slate-400">{connector.category}</p>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-[11px] font-mono text-slate-300 bg-white/5 px-2.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-success animate-ping" />
                  <span>{connector.syncRate}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Dynamic Hover Payload Details Modal Box */}
          {hoveredConnector && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 max-w-xl mx-auto p-4 rounded-xl glass-card border border-accent/30 text-center"
            >
              <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
                <span className="text-accent font-semibold flex items-center gap-2">
                  <Zap className="w-4 h-4" /> Live Connector Telemetry: {hoveredConnector.name}
                </span>
                <span className="text-success">{hoveredConnector.status}</span>
              </div>
              <div className="mt-2 text-xs text-slate-400">
                Payload Format: <span className="text-white font-mono">JSON / Webhook Stream</span> • Average Sync Latency: <span className="text-accent font-mono">{hoveredConnector.syncRate}</span>
              </div>
            </motion.div>
          )}

        </div>

      </div>
    </section>
  );
}
