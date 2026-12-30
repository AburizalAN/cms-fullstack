import * as React from "react";
import { RiLinkedinBoxFill, RiGithubFill, RiTerminalBoxLine, RiSparklingLine, RiCpuLine } from "react-icons/ri";
import { FaReact, FaSass, FaCss3Alt, FaGitAlt } from "react-icons/fa";
import { SiJavascript, SiTypescript, SiTailwindcss, SiRedux, SiFirebase, SiThreedotjs, SiFramer } from "react-icons/si";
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

const AboutMe = (_props: PropTypes) => {
  return (
    <section id="about" className="max-w-7xl m-auto">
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

      {/* Bento Grid HUD */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Card 1: Main Bio & Value Proposition (7 cols) */}
        <ScrollReveal
          direction="left"
          delay={0.1}
          className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-white/85 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-7 sm:p-9 flex flex-col justify-between shadow-[0_12px_35px_-15px_rgba(15,23,42,0.1)] dark:shadow-[0_0_35px_-12px_rgba(34,211,238,0.18)] transition-all"
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                <RiSparklingLine className="text-base" />
                Bio // Overview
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
              LOC // BOGOR, ID (UTC+7)
            </span>
          </div>
        </ScrollReveal>

        {/* Card 2: Cyber Terminal Profile Card (5 cols) */}
        <ScrollReveal
          direction="right"
          delay={0.2}
          className="lg:col-span-5 rounded-2xl bg-white/95 dark:bg-slate-950/85 backdrop-blur-xl border border-slate-200 dark:border-cyan-500/25 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 overflow-hidden flex flex-col shadow-[0_12px_35px_-15px_rgba(15,23,42,0.1)] dark:shadow-[0_0_35px_-12px_rgba(34,211,238,0.2)] transition-all"
        >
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
        </ScrollReveal>

        {/* Card 3: Key Metrics / Counter Cards (5 cols) */}
        <ScrollReveal
          direction="up"
          delay={0.25}
          className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4"
        >
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-white/85 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-5 flex items-center justify-between gap-4 shadow-[0_10px_25px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_0_25px_-10px_rgba(34,211,238,0.18)] transition-all"
            >
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-cyan-700 dark:text-cyan-400 mb-1">
                  0{idx + 1} // METRIC
                </div>
                <div className="font-semibold text-slate-900 dark:text-slate-100 text-base">
                  {stat.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{stat.sub}</div>
              </div>
              <div className="text-4xl sm:text-5xl font-extrabold text-shimmer-cyber font-mono shrink-0">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
            </div>
          ))}
        </ScrollReveal>

        {/* Card 4: Categorized Tech Stack Matrix (7 cols) */}
        <ScrollReveal
          direction="up"
          delay={0.3}
          className="lg:col-span-7 rounded-2xl bg-white/85 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 p-7 sm:p-8 shadow-[0_12px_35px_-15px_rgba(15,23,42,0.1)] dark:shadow-[0_0_35px_-12px_rgba(34,211,238,0.18)] transition-all"
        >
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
              <RiCpuLine className="text-base" />
              Tech.Stack // Matrix
            </span>
            <span className="font-mono text-xs text-slate-500">
              CORE ARSENAL
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {techGroups.map((group, gIdx) => (
              <div
                key={gIdx}
                className="p-4 rounded-xl bg-slate-50/90 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800/90 hover:border-cyan-500/40 dark:hover:border-cyan-500/30 transition-colors"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
                  {group.category}
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((tech, tIdx) => {
                    const Icon = tech.icon;
                    return (
                      <div
                        key={tIdx}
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
        </ScrollReveal>
      </div>
    </section>
  );
};

export default AboutMe;
