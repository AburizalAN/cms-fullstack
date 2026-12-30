import * as React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { RiBriefcase4Line, RiCheckboxCircleLine, RiSparklingLine } from "react-icons/ri";
import {
  CyberDecodeText,
  ScrollReveal,
  SplitTextReveal,
} from "@/components/reusable/Animation";

const experiences = [
  {
    company: "Fast 8 Group",
    year: "Jul 2022 - Present",
    status: "ACTIVE",
    title: "Frontend Web Developer",
    highlights: [
      "Engineered and maintained core modules for the AwalMula E-Commerce Progressive Web App (PWA) using Next.js and Redux Saga.",
      "Built end-to-end checkout workflows including Product Cart, Multi-Origin Shipping calculation, and integrated Payment Gateway methods.",
      "Developed high-concurrency Flash Sale sections and interactive Brand Catalogue features optimized for mobile conversion and fast page loads.",
    ],
    tech: ["Next.js", "React", "Redux Saga", "Next-PWA", "TypeScript", "REST API"],
  },
  {
    company: "Awal Mula",
    year: "Nov 2021 - Jun 2022",
    status: "COMPLETED",
    title: "Frontend Web Developer (Freelance)",
    highlights: [
      "Architected responsive storefront features and reusable UI components for the AwalMula e-commerce platform.",
      "Implemented asynchronous state management with Redux Saga for cart persistence, multi-address shipping, and promotional flash sales.",
      "Collaborated closely with product and backend teams to ship reliable offline-ready PWA capabilities.",
    ],
    tech: ["Next.js", "Redux Saga", "Next-PWA", "JavaScript", "SCSS"],
  },
  {
    company: "Doogether",
    year: "Aug 2021 - May 2022",
    status: "COMPLETED",
    title: "Junior Front-End Engineer",
    highlights: [
      "Developed and maintained the internal Company Management Dashboard web application using React, Context API, and Firebase.",
      "Built and maintained the primary customer-facing web platform covering company profile, product catalogs, and end-to-end booking & transaction flows.",
      "Delivered supporting micro-sites and internal web applications to streamline operational workflows.",
    ],
    tech: ["React", "Context API", "Firebase", "JavaScript", "CSS3"],
  },
  {
    company: "PT. Gilland Ganesha",
    year: "Nov 2017 - Aug 2021",
    status: "COMPLETED",
    title: "Graphic Designer",
    highlights: [
      "Spearheaded visual design and digital asset production within the Digital Marketing division to elevate brand engagement.",
      "Crafted user-centric marketing visuals, campaign layouts, and web graphics—building a strong foundation in visual hierarchy, typography, and UI aesthetics.",
    ],
    tech: ["Visual Design", "UI/UX Foundation", "Typography", "Digital Branding"],
  },
];

interface PropTypes {
  isIntersecting?: boolean;
}

const Experiences = (_props: PropTypes) => {
  const timelineRef = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 25%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="experiences" className="max-w-7xl m-auto my-[180px]">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
        {/* Left Sticky Summary Column */}
        <ScrollReveal
          direction="left"
          className="w-full lg:w-4/12 lg:sticky lg:top-28 lg:self-start shrink-0"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-4 rounded-full bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-500/30 font-mono text-xs uppercase tracking-widest text-cyan-700 dark:text-cyan-400 shadow-sm dark:shadow-[0_0_20px_-5px_rgba(34,211,238,0.3)]">
            <RiBriefcase4Line className="text-sm" />
            <CyberDecodeText text="Career // Trajectory" once={false} />
          </div>

          <h1 className="mb-6 font-bold text-4xl leading-tight text-slate-900 dark:text-slate-100">
            <SplitTextReveal text="Software Engineer with" delay={0.05} once={false} />{" "}
            <SplitTextReveal
              text="2+ Years"
              delay={0.23}
              once={false}
              wordClassName="text-shimmer-cyber"
            />{" "}
            <SplitTextReveal text="in" delay={0.35} once={false} />{" "}
            <SplitTextReveal
              text="Frontend Architecture"
              delay={0.41}
              once={false}
              wordClassName="text-shimmer-cyber"
            />
          </h1>

          <p className="mb-4 text-slate-600 dark:text-slate-300 leading-relaxed">
            Proven track record delivering production-grade web applications—from high-traffic e-commerce Progressive Web Apps to enterprise management dashboards.
          </p>
          <p className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8">
            Deeply focused on JavaScript &amp; TypeScript fundamentals, React &amp; Next.js ecosystems, web performance optimization, and clean, maintainable codebases.
          </p>

          {/* Telemetry Highlight Card */}
          <div className="rounded-2xl bg-white/85 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 p-5 shadow-[0_10px_25px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_0_25px_-10px_rgba(34,211,238,0.18)]">
            <div className="flex items-center gap-2 font-mono text-xs text-cyan-700 dark:text-cyan-400 uppercase tracking-wider mb-2">
              <RiSparklingLine />
              <span>Core Engineering Focus</span>
            </div>
            <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Scalable State Management, High-Conversion E-Commerce Flows, Offline-First PWAs &amp; Interactive Design Systems.
            </div>
          </div>
        </ScrollReveal>

        {/* Right Interactive Neon Timeline */}
        <div ref={timelineRef} className="w-full lg:flex-1 relative pl-8 sm:pl-12">
          {/* Background Static Vertical Track */}
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] bg-slate-200 dark:bg-slate-800/90 rounded-full" />

          {/* Scroll-Linked Glowing Neon Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-cyan-500 via-indigo-500 to-purple-500 dark:from-cyan-400 dark:via-indigo-500 dark:to-purple-500 rounded-full shadow-[0_0_12px_rgba(8,145,178,0.45)] dark:shadow-[0_0_15px_#22d3ee]"
          />

          <div className="flex flex-col gap-8">
            {experiences.map((item, i) => {
              const isActive = item.status === "ACTIVE";
              return (
                <ScrollReveal
                  key={i}
                  direction="up"
                  delay={i * 0.08}
                  className="relative group"
                >
                  {/* Timeline Node Marker */}
                  <div
                    className={`absolute -left-8 sm:-left-12 top-6 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-mono text-[11px] font-bold border transition-all duration-300 ${
                      isActive
                        ? "bg-cyan-50 border-cyan-500 text-cyan-700 shadow-[0_0_14px_rgba(8,145,178,0.3)] dark:bg-cyan-950 dark:border-cyan-400 dark:text-cyan-300 dark:shadow-[0_0_18px_rgba(34,211,238,0.65)]"
                        : "bg-white border-slate-300 text-slate-500 group-hover:border-cyan-500 group-hover:text-cyan-700 dark:bg-slate-900 dark:border-cyan-500/35 dark:text-slate-400 dark:group-hover:border-cyan-400 dark:group-hover:text-cyan-300 dark:group-hover:shadow-[0_0_15px_rgba(34,211,238,0.4)]"
                    }`}
                  >
                    0{i + 1}
                  </div>

                  {/* Experience Card */}
                  <div className="rounded-2xl bg-white/85 dark:bg-slate-900/65 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 group-hover:border-cyan-500/50 dark:group-hover:border-cyan-400/55 p-6 sm:p-8 shadow-[0_12px_30px_-15px_rgba(15,23,42,0.08)] dark:shadow-[0_0_30px_-10px_rgba(34,211,238,0.16)] transition-all duration-300">
                    {/* Top Meta Row */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-bold text-slate-800 dark:text-slate-200 tracking-wide">
                          {item.company}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold tracking-wider border ${
                            isActive
                              ? "bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/60 dark:border-emerald-500/30 dark:text-emerald-300"
                              : "bg-slate-100 border-slate-200 text-slate-600 dark:bg-slate-800/80 dark:border-slate-700 dark:text-slate-400"
                          }`}
                        >
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
                          )}
                          {item.status}
                        </span>
                      </div>

                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-200 dark:border-cyan-500/25 text-cyan-700 dark:text-cyan-300">
                        {item.year}
                      </span>
                    </div>

                    {/* Role Title */}
                    <h3 className="text-xl sm:text-2xl font-bold text-cyan-700 dark:text-cyan-400 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors mb-5">
                      {item.title}
                    </h3>

                    {/* Key Achievements Bullet List */}
                    <ul className="space-y-2.5 mb-6">
                      {item.highlights.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-slate-600 dark:text-slate-300 text-sm leading-relaxed"
                        >
                          <RiCheckboxCircleLine className="text-cyan-600 dark:text-cyan-400 text-base shrink-0 mt-1" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech Stack Badges */}
                    <div className="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-wrap gap-2">
                      {item.tech.map((tech, tIdx) => (
                        <span
                          key={tIdx}
                          className="font-mono text-xs px-2.5 py-1 rounded-md bg-slate-100/90 dark:bg-slate-950/80 border border-slate-200 dark:border-cyan-500/20 text-cyan-800 dark:text-cyan-300/90 group-hover:border-cyan-400/50 dark:group-hover:border-cyan-400/40 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experiences;
