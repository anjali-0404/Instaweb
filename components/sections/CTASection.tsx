"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, X, CheckCircle2, ShieldCheck } from "lucide-react";

interface CTASectionProps {
  isModalOpen: boolean;
  onCloseModal: () => void;
  onOpenModal: () => void;
}

export default function CTASection({ isModalOpen, onCloseModal, onOpenModal }: CTASectionProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    module: "All-in-One CRM",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onCloseModal();
    }, 2500);
  };

  return (
    <section className="py-24 relative overflow-hidden bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Glow Banner */}
        <div className="relative rounded-3xl p-8 sm:p-14 glass-card border border-accent/40 text-center overflow-hidden shadow-2xl shadow-primary/20">
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] radial-glow rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Ready to Transform Operations?
            </div>
            
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
              One Platform for Your Entire <br />
              <span className="gradient-text-accent">Business Operations.</span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg">
              Join 12,500+ high-growth enterprises. Deploy in less than 24 hours with zero migration downtime.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <button
                onClick={onOpenModal}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold text-base shadow-glow hover:shadow-glow-accent hover:scale-[1.02] transition-all flex items-center justify-center gap-3"
              >
                Book Personal Demo <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onOpenModal}
                className="w-full sm:w-auto px-8 py-4 rounded-full glass-card hover:bg-white/10 text-white font-medium text-base border border-white/10 transition-all"
              >
                Start 14-Day Free Trial
              </button>
            </div>

            <div className="flex items-center justify-center gap-6 text-xs text-slate-400 pt-4">
              <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-success" /> No Credit Card Required</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-accent" /> Instant 24/7 Setup Support</span>
            </div>
          </div>
        </div>

      </div>

      {/* Demo Booking Modal Overlay */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-lg p-6 sm:p-8 rounded-3xl glass-card border border-white/15 shadow-2xl bg-card/95"
            >
              <button
                onClick={onCloseModal}
                className="absolute top-5 right-5 p-2 rounded-full hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-success/20 text-success mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-display font-bold text-2xl text-white">Demo Request Received!</h3>
                  <p className="text-slate-300 text-sm">
                    Our Senior Solutions Specialist will contact you within 15 minutes to configure your customized sandbox.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <h3 className="font-display font-bold text-2xl text-white">Book Your Live Demo</h3>
                    <p className="text-xs text-slate-400 mt-1">See OmniSync in action with your custom data flow.</p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <div>
                      <label className="block text-xs text-slate-300 font-medium mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Aditya Verma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 font-medium mb-1">Work Email</label>
                      <input
                        type="email"
                        required
                        placeholder="aditya@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-300 font-medium mb-1">Phone Number</label>
                        <input
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-300 font-medium mb-1">Company Name</label>
                        <input
                          type="text"
                          required
                          placeholder="Acme Tech Solutions"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-slate-300 font-medium mb-1">Primary Interest</label>
                      <select
                        value={formData.module}
                        onChange={(e) => setFormData({ ...formData, module: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-background border border-white/10 text-white text-sm focus:outline-none focus:border-accent"
                      >
                        <option value="All-in-One CRM">All-in-One OmniSync Suite</option>
                        <option value="Lead Management">Lead Management & Connectors</option>
                        <option value="HRMS">Enterprise HRMS & Payroll</option>
                        <option value="Invoicing">Billing & Automated Invoicing</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-primary to-accent text-white font-semibold text-sm shadow-glow hover:shadow-glow-accent transition-all mt-4"
                  >
                    Confirm & Schedule Demo
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
