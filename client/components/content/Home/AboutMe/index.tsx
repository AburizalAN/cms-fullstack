"use client";

import * as React from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import {
  RiLinkedinBoxFill,
  RiGithubFill,
  RiTerminalBoxLine,
  RiSparklingLine,
  RiCpuLine,
} from "react-icons/ri";
import { FaReact, FaSass, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiRedux,
  SiFirebase,
  SiThreedotjs,
  SiFramer,
} from "react-icons/si";
import { TbBrandNextjs } from "react-icons/tb";
import {
  CountUp,
  CyberDecodeText,
  ScrollReveal,
  SplitTextReveal,
} from "@/components/reusable/Animation";

interface PropTypes {
  isIntersecting?: boolean;
}

const stats = [
  { value: 4, suffix: "+", label: "Years in Tech & Design", sub: "Since 2017" },
  { value: 2, suffix: "+", label: "Years Frontend Eng.", sub: "Production Web Apps" },
  { value: 12, suffix: "+", label: "Core Features & Apps", sub: "PWA, E-Commerce & CMS" },
];

const techGroups = [
  {
    category: "Core & Languages",
    items: [
      { name: "TypeScript", icon: SiTypescript, color: "text-cyan-600 dark:text-cyan-400" },
      { name: "JavaScript (ES6+)", icon: SiJavascript, color: "text-amber-500 dark:text-yellow-400" },
    ],
  },
  {
    category: "Frameworks & State",
    items: [
      { name: "React", icon: FaReact, color: "text-cyan-600 dark:text-cyan-400" },
      { name: "Next.js", icon: TbBrandNextjs, color: "text-slate-900 dark:text-slate-100" },
      { name: "Redux Saga", icon: SiRedux, color: "text-purple-600 dark:text-purple-400" },
    ],
  },
  {
    category: "Styling, 3D & Motion",
    items: [
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-600 dark:text-cyan-400" },
      { name: "Framer Motion", icon: SiFramer, color: "text-indigo-600 dark:text-indigo-400" },
      { name: "Three.js / R3F", icon: SiThreedotjs, color: "text-slate-800 dark:text-slate-200" },
      { name: "SCSS / CSS3", icon: FaSass, color: "text-pink-600 dark:text-pink-400" },
    ],
  },
  {
    category: "Platform & Workflow",
    items: [
      { name: "Firebase", icon: SiFirebase, color: "text-amber-600 dark:text-amber-400" },
      { name: "Git & CI/CD", icon: FaGitAlt, color: "text-orange-600 dark:text-orange-400" },
      { name: "PWA Architecture", icon: FaCss3Alt, color: "text-cyan-600 dark:text-cyan-300" },
    ],
  },
];

interface Bento3DCardProps {
  children: React.ReactNode;
  className?: string;
  slotClassName?: string;
  scrollProgress: MotionValue<number>;
  scrollRange?: [number, number, number];
  yRange?: [number, number, number];
  rotateXRange?: [number, number, number];
  rotateYRange?: [number, number, number];
  maxTilt?: number;
}

function Bento3DCard({
  children,
  className = "",
  slotClassName = "",
  scrollProgress,
  scrollRange = [0, 0.42, 1],
  yRange = [56, 0, -24],
  rotateXRange = [10, 0, -4],
  rotateYRange = [5, 0, -3],
  maxTilt = 7,
}: Bento3DCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);

  // Scroll-driven 3D unfold & parallax
  const scrollY = useTransform(scrollProgress, scrollRange, yRange);
  const scrollRotateX = useTransform(scrollProgress, scrollRange, rotateXRange);
  const scrollRotateY = useTransform(scrollProgress, scrollRange, rotateYRange);
  const scrollScale = useTransform(scrollProgress, [0, scrollRange[1], 1], [0.94, 1, 0.98]);
  const scrollOpacity = useTransform(scrollProgress, [0, scrollRange[1] * 0.72, 1], [0.22, 1, 1]);

  // Interactive 3D hover tilt & specular glare
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const glareOpacity = useMotionValue(0);

  const tiltX = useSpring(rawTiltX, { stiffness: 180, damping: 18, mass: 0.6 });
  const tiltY = useSpring(rawTiltY, { stiffness: 180, damping: 18, mass: 0.6 });
  const smoothGlareOpacity = useSpring(glareOpacity, { stiffness: 160, damping: 22 });

  const glareBg = useMotionTemplate`radial-gradient(280px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.28), rgba(56, 189, 248, 0.08) 45%, transparent 72%)`;

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rawTiltY.set((px - 0.5) * maxTilt * 2);
    rawTiltX.set(-(py - 0.5) * maxTilt * 2);
    glareX.set(px * 100);
    glareY.set(py * 100);
    glareOpacity.set(1);
  };

  const handlePointerLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
    glareOpacity.set(0);
  };

  return (
    <motion.div
      className={`about-card-slot ${slotClassName}`}
      style={{
        y: scrollY,
        rotateX: scrollRotateX,
        rotateY: scrollRotateY,
        scale: scrollScale,
        opacity: scrollOpacity,
      }}
    >
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ rotateX: tiltX, rotateY: tiltY }}
        whileHover={{ y: -4, scale: 1.012 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`about-card-3d ${className}`}
      >
        <motion.div
          aria-hidden="true"
          className="about-card-glare"
          style={{ background: glareBg, opacity: smoothGlareOpacity }}
        />
        <div className="about-card-inner">{children}</div>
      </motion.div>
    </motion.div>
  );
}

const AboutMe = (_props: PropTypes) => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.5,
  });

  return (
    <section ref={sectionRef} id="about" className="max-w-7xl m-auto">
      {/* Section Header */}
      <ScrollReveal direction="up" className="mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-500/30 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 shadow-sm dark:shadow-[0_0_20px_-5px_rgba(34,211,238,0.3)]">
          <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400 animate-pulse" />
          <CyberDecodeText text="About // System.Profile" once={false} />
        </div>
        <h1 className="font-bold text-4xl sm:text-6xl leading-[1.08] text-slate-900 dark:text-slate-100">
          <SplitTextReveal text="Engineering Interactive" delay={0.05} once={false} />{" "}
          <SplitTextReveal
            text="Digital Experiences."
            delay={0.17}
            once={false}
            wordClassName="text-shimmer-cyber"
          />
        </h1>
      </ScrollReveal>

      {/* Bento Grid HUD with 3D Perspective & Scroll Depth */}
      <div className="about-bento-3d grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 1: Main Bio & Value Proposition (7 cols) */}
        <Bento3DCard
          scrollProgress={smoothScroll}
          scrollRange={[0.02, 0.36, 1]}
          yRange={[58, 0, -24]}
          rotateXRange={[10, 0, -4]}
          rotateYRange={[6, 0, -3]}
          maxTilt={5.5}
          slotClassName="lg:col-span-7"
          className="h-full relative overflow-hidden rounded-2xl bg-white/85 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-7 sm:p-9 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.14)] dark:shadow-[0_0_38px_-12px_rgba(34,211,238,0.2)] transition-colors"
        >
          <div className="flex flex-col justify-between h-full">
            <div>
              <div className="flex items-center justify-between gap-3 mb-6">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                  <RiSparklingLine className="text-base" />
                  Bio {"//"} Overview
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-500/30 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                  OPEN TO OPPORTUNITIES
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 leading-snug mb-4">
                Bridging{" "}
                <span className="text-shimmer-cyber">Visual Craftsmanship</span>{" "}
                with Scalable Frontend Engineering.
              </h3>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                I am a <strong className="text-slate-900 dark:text-slate-100 font-semibold">Frontend Software Engineer</strong> with a strong foundation in visual design, dedicated to building fast, accessible, and interactive web applications using <strong className="text-cyan-700 dark:text-cyan-300 font-medium">React, Next.js, and TypeScript</strong>.
              </p>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                From architecting complex e-commerce Progressive Web Apps (PWAs) with multi-origin checkout and flash-sale engines to crafting responsive management dashboards, I focus on translating ambitious product ideas into clean, maintainable code and seamless user experiences.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://linkedin.com/in/aburizal-a-n"
                  target="_blank"
                  rel="noreferrer"
                  className="no-underline border border-cyan-300 dark:border-cyan-500/40 bg-cyan-50 dark:bg-cyan-950/40 hover:bg-cyan-100 dark:hover:bg-cyan-500/20 hover:border-cyan-500 dark:hover:border-cyan-400 px-5 py-2.5 text-cyan-800 dark:text-cyan-300 hover:text-cyan-900 dark:hover:text-cyan-100 rounded-xl flex items-center gap-2 font-mono text-sm backdrop-blur-md shadow-sm dark:shadow-[0_0_20px_-5px_rgba(34,211,238,0.25)] transition-all"
                >
                  <RiLinkedinBoxFill className="text-lg" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/AburizalAN"
                  target="_blank"
                  rel="noreferrer"
                  className="no-underline border border-indigo-300 dark:border-indigo-500/40 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-500/20 hover:border-indigo-500 dark:hover:border-indigo-400 px-5 py-2.5 text-indigo-800 dark:text-indigo-300 hover:text-indigo-900 dark:hover:text-indigo-100 rounded-xl flex items-center gap-2 font-mono text-sm backdrop-blur-md shadow-sm dark:shadow-[0_0_20px_-5px_rgba(99,102,241,0.25)] transition-all"
                >
                  <RiGithubFill className="text-lg" />
                  <span>GitHub</span>
                </a>
              </div>
              <span className="font-mono text-xs text-slate-500">
                LOC {"//"} BOGOR, ID (UTC+7)
              </span>
            </div>
          </div>
        </Bento3DCard>

        {/* Card 2: Cyber Terminal Profile Card (5 cols) */}
        <Bento3DCard
          scrollProgress={smoothScroll}
          scrollRange={[0.06, 0.4, 1]}
          yRange={[78, 0, -38]}
          rotateXRange={[12, 0, -5]}
          rotateYRange={[-7, 0, 3]}
          maxTilt={6.5}
          slotClassName="lg:col-span-5"
          className="h-full rounded-2xl bg-white/95 dark:bg-slate-950/85 backdrop-blur-xl border border-slate-200 dark:border-cyan-500/25 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 overflow-hidden shadow-[0_18px_40px_-18px_rgba(15,23,42,0.14)] dark:shadow-[0_0_38px_-12px_rgba(34,211,238,0.22)] transition-colors"
        >
          <div className="flex flex-col h-full">
            {/* Terminal Top Bar */}
            <div className="px-4 py-3 bg-slate-100/90 dark:bg-slate-900/90 border-b border-slate-200 dark:border-cyan-500/15 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400 dark:bg-rose-500/80" />
                <span className="w-3 h-3 rounded-full bg-amber-400 dark:bg-amber-400/80" />
                <span className="w-3 h-3 rounded-full bg-cyan-500 dark:bg-cyan-400/80" />
              </div>
              <div className="flex items-center gap-1.5 font-mono text-xs text-slate-500 dark:text-slate-400">
                <RiTerminalBoxLine className="text-cyan-600 dark:text-cyan-400" />
                <span>aburizal@dev-node:~/profile.ts</span>
              </div>
              <span className="font-mono text-[10px] text-cyan-700 dark:text-cyan-400/80 px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-500/20">
                TS 6.0
              </span>
            </div>

            {/* Terminal Code Body */}
            <div className="p-6 font-mono text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div>
                  <span className="text-purple-600 dark:text-purple-400">const</span>{" "}
                  <span className="text-cyan-700 dark:text-cyan-300">engineer</span>{" "}
                  <span className="text-slate-500 dark:text-slate-400">=</span>{" "}
                  <span className="text-amber-600 dark:text-amber-300">{"{"}</span>
                </div>
                <div className="pl-4">
                  <span className="text-slate-500 dark:text-slate-400">name:</span>{" "}
                  <span className="text-emerald-700 dark:text-emerald-300">&quot;Aburizal Adi Nugroho&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-500 dark:text-slate-400">role:</span>{" "}
                  <span className="text-emerald-700 dark:text-emerald-300">&quot;Frontend Software Engineer&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-500 dark:text-slate-400">specialties:</span>{" "}
                  <span className="text-indigo-600 dark:text-indigo-300">[</span>
                </div>
                <div className="pl-8 text-cyan-700 dark:text-cyan-300">
                  &quot;React &amp; Next.js Architecture&quot;,
                  <br />
                  &quot;Progressive Web Apps (PWA)&quot;,
                  <br />
                  &quot;Interactive UI &amp; Motion Design&quot;,
                  <br />
                  &quot;Performance Optimization&quot;
                </div>
                <div className="pl-4">
                  <span className="text-indigo-600 dark:text-indigo-300">]</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-500 dark:text-slate-400">background:</span>{" "}
                  <span className="text-emerald-700 dark:text-emerald-300">&quot;Design + Engineering&quot;</span>,
                </div>
                <div className="pl-4">
                  <span className="text-slate-500 dark:text-slate-400">mission:</span>{" "}
                  <span className="text-emerald-700 dark:text-emerald-300">&quot;Build impactful digital products&quot;</span>
                </div>
                <div>
                  <span className="text-amber-600 dark:text-amber-300">{"}"}</span>;
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                <span className="text-cyan-700 dark:text-cyan-400 flex items-center gap-1.5">
                  <span>&gt;</span>
                  <CyberDecodeText text="STATUS: COMPILING_IDEAS..." once={false} />
                </span>
                <span className="text-emerald-600 dark:text-emerald-400">100% READY</span>
              </div>
            </div>
          </div>
        </Bento3DCard>

        {/* Card 3: Key Metrics / Counter Cards (5 cols) */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
          {stats.map((stat, idx) => (
            <Bento3DCard
              key={stat.label}
              scrollProgress={smoothScroll}
              scrollRange={[0.14 + idx * 0.04, 0.46 + idx * 0.04, 1]}
              yRange={[56 + idx * 14, 0, -(20 + idx * 8)]}
              rotateXRange={[11, 0, -4]}
              rotateYRange={[6, 0, -3]}
              maxTilt={8}
              className="h-full rounded-2xl bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-5 shadow-[0_14px_32px_-14px_rgba(15,23,42,0.12)] dark:shadow-[0_0_28px_-10px_rgba(34,211,238,0.2)] transition-colors"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-1">
                    0{idx + 1} {"//"} METRIC
                  </div>
                  <div className="font-semibold text-slate-900 dark:text-slate-100 text-base">
                    {stat.label}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {stat.sub}
                  </div>
                </div>
                <div className="text-4xl sm:text-5xl font-extrabold text-shimmer-cyber font-mono shrink-0">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </div>
              </div>
            </Bento3DCard>
          ))}
        </div>

        {/* Card 4: Categorized Tech Stack Matrix (7 cols) */}
        <Bento3DCard
          scrollProgress={smoothScroll}
          scrollRange={[0.16, 0.5, 1]}
          yRange={[82, 0, -32]}
          rotateXRange={[11, 0, -4]}
          rotateYRange={[-6, 0, 2]}
          maxTilt={5.5}
          slotClassName="lg:col-span-7"
          className="h-full rounded-2xl bg-white/85 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-7 sm:p-8 shadow-[0_18px_40px_-18px_rgba(15,23,42,0.14)] dark:shadow-[0_0_38px_-12px_rgba(34,211,238,0.2)] transition-colors"
        >
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              <RiCpuLine className="text-base" />
              Tech.Stack {"//"} Matrix
            </span>
            <span className="font-mono text-xs text-slate-500">
              CORE ARSENAL
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {techGroups.map((group) => (
              <div
                key={group.category}
                className="p-4 rounded-xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/90 hover:border-cyan-500/40 dark:hover:border-cyan-500/30 transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((tech) => {
                    const Icon = tech.icon;
                    return (
                      <div
                        key={tech.name}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-cyan-500/20 hover:border-cyan-500/60 dark:hover:border-cyan-400/60 hover:bg-cyan-50/60 dark:hover:bg-cyan-950/40 transition-all shadow-xs dark:shadow-none"
                      >
                        <Icon className={`text-base ${tech.color}`} />
                        <span className="text-xs font-medium text-slate-700 dark:text-slate-200">
                          {tech.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </Bento3DCard>
      </div>
    </section>
  );
};

export default AboutMe;
