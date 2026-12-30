"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CyberDecodeText,
  SplitTextReveal,
  TypewriterText,
} from "@/components/reusable/Animation";

const Studio = dynamic(() => import("./Illustration3D"), { ssr: false });

export default function Header() {
  const studio = useRef<HTMLDivElement>(null);
  const studioVisible = useInView(studio);
  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-name">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="hero-role min-h-[2rem] whitespace-nowrap">
          <TypewriterText
            words={[
              "Front End Developer",
              "React & Next.js Engineer",
              "UI / UX Technologist",
              "Creative Web Developer",
            ]}
          />
        </p>
        <h1 id="portfolio-name">
          <SplitTextReveal text="Aburizal Adi" delay={0.1} stagger={0.12} once />
          <br />
          <em className="relative inline-block">
            <span className="invisible select-none" aria-hidden="true">
              Nugroho.
            </span>
            <CyberDecodeText
              text="Nugroho."
              speed={35}
              className="text-shimmer-cyber absolute left-0 top-0 whitespace-nowrap"
            />
          </em>
        </h1>
        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Button
            asChild
            size="lg"
            className="rounded-full bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-500 text-white dark:text-slate-950 hover:text-white dark:hover:text-slate-950 font-bold no-underline shadow-[0_10px_25px_-6px_rgba(8,145,178,0.45)] dark:shadow-[0_0_25px_rgba(34,211,238,0.35)] hover:shadow-[0_14px_30px_-6px_rgba(8,145,178,0.6)] dark:hover:shadow-[0_0_35px_rgba(34,211,238,0.6)] transition-all"
          >
            <a href="#projects">View projects <ArrowRight aria-hidden /></a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="ghost"
            className="rounded-full border border-slate-300 dark:border-cyan-500/30 bg-white/80 dark:bg-slate-900/60 text-slate-700 dark:text-cyan-300 hover:bg-cyan-50 dark:hover:bg-cyan-950/60 hover:text-cyan-700 dark:hover:text-cyan-200 hover:border-cyan-500/50 dark:hover:border-cyan-400/60 no-underline backdrop-blur-md transition-all"
          >
            <a href="#contact">Get in touch</a>
          </Button>
        </motion.div>
      </motion.div>
      <motion.div
        ref={studio}
        className="hero-studio"
        initial={{ opacity: 0, scale: 0.92, filter: "blur(10px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        <Studio visible={studioVisible} />
      </motion.div>
    </section>
  );
}
