"use client";

import { motion } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { Star, Quote, Sparkles } from "lucide-react";

export default function Testimonials() {
  // Duplicate for seamless infinite scrolling loop
  const duplicatedTestimonials = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <section id="testimonials" className="py-28 relative bg-grid-pattern overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-accent text-xs font-semibold uppercase tracking-wider mb-4">
          <Sparkles className="w-3.5 h-3.5" /> Customer Proof
        </div>
        <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
          Trusted by <span className="gradient-text-accent">Industry Leaders.</span>
        </h2>
        <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto">
          See how high-growth sales and operations teams accelerate conversions and streamline HRMS using OmniSync.
        </p>
      </div>

      {/* Infinite Auto-Scrolling Stream Container */}
      <div className="relative w-full overflow-hidden">
        {/* Gradient Fade Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 25,
            repeat: Infinity,
          }}
          className="flex gap-6 w-max px-4"
        >
          {duplicatedTestimonials.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="w-[360px] sm:w-[420px] p-6 sm:p-8 rounded-3xl glass-card border border-white/10 flex flex-col justify-between hover:border-accent/40 transition-colors"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <div className="flex text-amber-400 gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 text-slate-600" />
                </div>
                <p className="text-slate-200 text-sm sm:text-base leading-relaxed mb-6 italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border border-accent/30"
                />
                <div className="text-left">
                  <div className="font-semibold text-white text-sm">{item.author}</div>
                  <div className="text-xs text-slate-400">{item.role}</div>
                  <div className="text-[11px] text-accent font-medium mt-0.5">{item.company}</div>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
