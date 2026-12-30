"use client";

import * as React from "react";
import { ScrollReveal, ScrollScrubText } from "@/components/reusable/Animation";

const highlights = [
  { metric: "4+", label: "Years crafting interfaces & visual systems" },
  { metric: "2+", label: "Years shipping production React & Next.js" },
  { metric: "PWA", label: "Offline-first e-commerce & fast mobile UX" },
  { metric: "60fps", label: "Fluid motion & performance-first builds" },
];

export default function Statement() {
  return (
    <section
      aria-label="Engineering philosophy"
      data-nav-dark-from="0.25"
      className="max-w-7xl mx-auto mb-28 rounded-[32px] sm:rounded-[40px] px-6 sm:px-12 lg:px-16 py-20 sm:py-28 bg-gradient-to-b from-slate-900 via-[#0d1428] to-[#060913] text-slate-100 border border-slate-800/80 dark:border-cyan-500/20 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.35)] dark:shadow-[0_0_50px_-15px_rgba(34,211,238,0.18)]"
    >
      <div className="max-w-4xl mx-auto">
        <ScrollReveal direction="up" className="mb-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 font-mono text-xs uppercase tracking-widest text-cyan-300">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            The Craft
          </span>
        </ScrollReveal>

        <ScrollScrubText
          text="Great frontend engineering is where visual clarity meets resilient architecture — turning complex workflows into fast, effortless interfaces that feel natural on every scroll, tap, and screen."
          className="text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.22] tracking-tight text-white mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {highlights.map((item, idx) => (
            <ScrollReveal
              key={item.label}
              direction="up"
              delay={idx * 0.08}
              className="rounded-2xl bg-white/[0.06] backdrop-blur-md border border-white/10 p-5 hover:border-cyan-400/40 transition-colors"
            >
              <div className="font-mono text-2xl sm:text-3xl font-bold text-cyan-300 mb-2">
                {item.metric}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed m-0">
                {item.label}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
