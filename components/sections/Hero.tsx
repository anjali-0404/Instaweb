"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Users,
  ShieldCheck,
  Zap,
  Activity,
  Layers,
  CheckCircle2,
  DollarSign,
} from "lucide-react";
import { HERO_STATS } from "@/lib/constants";

interface HeroProps {
  onOpenDemoModal: () => void;
}

export default function Hero({ onOpenDemoModal }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  // Mouse tilt tracking for 3D card parallax effect
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const { left, top, width, height } = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / (width / 2);
    const y = (e.clientY - top - height / 2) / (height / 2);
    setMousePos({ x, y });
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Headline reveal
      gsap.fromTo(
        ".hero-title-span",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.2 }
      );

      // Subtitle reveal
      gsap.fromTo(
        ".hero-subtitle",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.6 }
      );

      // Buttons reveal
      gsap.fromTo(
        ".hero-cta",
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: "back.out(1.7)", delay: 0.8 }
      );

      // Dashboard preview 3D perspective reveal
      gsap.fromTo(
        dashboardRef.current,
        { rotateX: 25, y: 80, opacity: 0 },
        {
          rotateX: 0,
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: dashboardRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-32 pb-24 overflow-hidden bg-grid-pattern flex flex-col justify-center items-center"
    >
      {/* Background Lighting Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] radial-glow rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] radial-glow-cyan rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Animated Pill Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card border border-accent/30 shadow-glow text-xs sm:text-sm font-medium mb-8 cursor-pointer hover:border-accent transition-all"
        >
          <span className="flex h-2 w-2 rounded-full bg-accent animate-ping" />
          <Sparkles className="w-4 h-4 text-accent" />
          <span className="text-slate-200">The 360° Enterprise Operating System</span>
          <span className="text-slate-500">|</span>
          <span className="text-accent font-semibold flex items-center gap-1">
            OmniSync 3.0 Live <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </motion.div>

        {/* Main Headline */}
        <h1
          ref={headlineRef}
          className="font-display font-extrabold text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.08] max-w-5xl mx-auto mb-6"
        >
          <span className="hero-title-span block">One Platform.</span>
          <span className="hero-title-span block gradient-text-accent">
            Every Business Operation.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="hero-subtitle text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          Seamlessly orchestrate <span className="text-white font-semibold">Lead Management</span>,{" "}
          <span className="text-white font-semibold">Automated HRMS</span>, and{" "}
          <span className="text-white font-semibold">Smart Invoicing</span> across 12+ real-time lead connectors in a unified, AI-powered control center.
        </p>

        {/* Hero CTA Buttons */}
        <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onOpenDemoModal}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold text-base shadow-glow hover:shadow-glow-accent hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3 group"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          
          <button
            onClick={onOpenDemoModal}
            className="w-full sm:w-auto px-8 py-4 rounded-full glass-card hover:bg-white/10 text-slate-200 hover:text-white font-medium text-base border border-white/10 transition-all flex items-center justify-center gap-2"
          >
            <Activity className="w-5 h-5 text-accent animate-pulse" />
            Watch 2-Min Interactive Demo
          </button>
        </div>

        {/* Floating 3D CRM Dashboard Preview */}
        <div
          ref={dashboardRef}
          style={{
            transform: `perspective(1000px) rotateY(${mousePos.x * 3}deg) rotateX(${-mousePos.y * 3}deg) translateZ(0)`,
            transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
            willChange: "transform",
          }}
          className="relative max-w-5xl mx-auto rounded-2xl glass-card p-3 sm:p-4 border border-white/15 shadow-2xl shadow-primary/20"
        >
          {/* Top Bar Mock */}
          <div className="flex items-center justify-between px-4 py-3 bg-card/90 rounded-xl border border-white/5 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 font-mono text-xs text-slate-400">app.omnisync.io/dashboard/live-pipeline</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-xs text-success font-medium bg-success/10 px-2.5 py-1 rounded-full border border-success/20">
                <span className="w-2 h-2 rounded-full bg-success animate-ping" /> Live Syncing (12 Connectors)
              </span>
            </div>
          </div>

          {/* Interactive CRM Control Dashboard UI Mock */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            
            {/* Card 1: Lead Intake Feed */}
            <div className="bg-background/90 rounded-xl p-4 border border-white/5 flex flex-col justify-between relative overflow-hidden group hover:border-accent/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-xs text-slate-400 font-mono">LEAD STREAM</span>
                  <h4 className="font-semibold text-white text-base">Housing & 99acres Sync</h4>
                </div>
                <span className="p-2 rounded-lg bg-accent/10 text-accent"><Users className="w-4 h-4" /></span>
              </div>
              <div className="space-y-2 mb-3">
                <div className="flex items-center justify-between p-2 rounded bg-card/80 text-xs border border-white/5">
                  <span className="text-slate-200">Rahul V. (Mumbai)</span>
                  <span className="text-accent font-semibold">$120,000 Deal</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded bg-card/80 text-xs border border-white/5">
                  <span className="text-slate-200">Priya M. (Bangalore)</span>
                  <span className="text-success font-semibold">Auto-Assigned</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                <TrendingUp className="w-3.5 h-3.5 text-success" />
                <span>+34 new leads in last 10 mins</span>
              </div>
            </div>

            {/* Card 2: HRMS Payroll & Attendance Meter */}
            <div className="bg-background/90 rounded-xl p-4 border border-white/5 flex flex-col justify-between relative overflow-hidden group hover:border-primary/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-xs text-slate-400 font-mono">HRMS AUTOMATION</span>
                  <h4 className="font-semibold text-white text-base">Biometric Attendance</h4>
                </div>
                <span className="p-2 rounded-lg bg-primary/10 text-primary-light"><ShieldCheck className="w-4 h-4" /></span>
              </div>
              <div className="space-y-2 mb-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Shift Check-ins</span>
                  <span className="text-white font-mono font-semibold">342 / 345 Present</span>
                </div>
                <div className="w-full h-2 bg-card rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-accent w-[98%]" />
                </div>
              </div>
              <div className="flex items-center justify-between text-[11px] text-slate-400">
                <span>August Payroll Ready</span>
                <span className="text-success flex items-center gap-1 font-semibold"><CheckCircle2 className="w-3.5 h-3.5" /> Approved</span>
              </div>
            </div>

            {/* Card 3: Invoicing & Billing Stream */}
            <div className="bg-background/90 rounded-xl p-4 border border-white/5 flex flex-col justify-between relative overflow-hidden group hover:border-secondary/30 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <span className="text-xs text-slate-400 font-mono">INVOICING OS</span>
                  <h4 className="font-semibold text-white text-base">Automated Billing</h4>
                </div>
                <span className="p-2 rounded-lg bg-secondary/10 text-secondary-light"><DollarSign className="w-4 h-4" /></span>
              </div>
              <div className="space-y-1.5 mb-3">
                <div className="text-2xl font-bold font-display text-white">$42,850.00</div>
                <div className="text-xs text-success flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +18.4% collected this week
                </div>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 font-mono">
                <Zap className="w-3.5 h-3.5 text-accent" />
                <span>Auto-reminder triggered via WhatsApp</span>
              </div>
            </div>

          </div>
        </div>

        {/* Live Metrics Counter Bar */}
        <div
          ref={statsRef}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto pt-8 border-t border-white/10"
        >
          {HERO_STATS.map((stat, idx) => (
            <div key={idx} className="flex flex-col items-center">
              <span className="font-display font-extrabold text-3xl sm:text-4xl text-white gradient-text">
                {stat.value}{stat.suffix}
              </span>
              <span className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
