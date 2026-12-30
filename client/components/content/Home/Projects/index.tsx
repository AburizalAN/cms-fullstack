"use client";

import * as React from "react";
import { RiArrowRightDoubleFill, RiGithubLine } from "react-icons/ri";
import LandingPageImg from "@/public/images/LandingPage.png";
import FinanceAppImg from "@/public/images/finance-app.png";
import MakanKuyImg from "@/public/images/makan-kuy.png";
import Image from "next/image";
import {
  CyberDecodeText,
  ScrollReveal,
  SplitTextReveal,
} from "@/components/reusable/Animation";

const data = [
  {
    id: 1,
    number: "01",
    category: "Fintech // PWA",
    title: "Personal Finance App",
    description:
      "A responsive personal finance app built with Next.js and Redux Saga for tracking daily expenses and incomes seamlessly across mobile and desktop.",
    image: FinanceAppImg,
    link: "https://my-finance-app.vercel.app",
    repo: "https://github.com/AburizalAN/Finance-App.git",
    accent: "from-cyan-400/25 via-sky-400/15 to-indigo-500/25",
    tech: [
      "TypeScript",
      "Next.js",
      "Next-PWA",
      "Redux Saga",
      "Material UI",
      "Firebase Firestore",
      "Google Login",
    ],
  },
  {
    id: 2,
    number: "02",
    category: "Discovery // Offline SPA",
    title: "MakanKuy: Find Restaurant App",
    description:
      "A Progressive Web App built with pure Vanilla JavaScript to discover restaurants, bookmark favorites, and browse saved places even when completely offline.",
    image: MakanKuyImg,
    link: "https://makankuy-app.netlify.app/",
    repo: "https://github.com/AburizalAN/MakanKuy-restaurant-apps.git",
    accent: "from-indigo-400/25 via-purple-400/15 to-cyan-400/25",
    tech: [
      "HTML",
      "SCSS",
      "Vanilla JavaScript",
      "Webpack",
      "Babel",
      "ESLint",
      "CodeceptJS",
    ],
  },
  {
    id: 3,
    number: "03",
    category: "Web Template // Agency",
    title: "Landing Page Website",
    description:
      "A clean, modern, and responsive agency website template crafted with Bootstrap 4 and modular SCSS—designed for clear visual hierarchy and conversion.",
    image: LandingPageImg,
    link: "https://bravobuzz-purple.netlify.app",
    repo: "https://github.com/AburizalAN/BravoBuzz.git",
    accent: "from-violet-400/25 via-fuchsia-400/15 to-sky-400/25",
    tech: ["HTML", "SCSS", "Bootstrap", "JavaScript"],
  },
];

const Projects = (_props: { isIntersecting?: boolean }) => {
  const outerRef = React.useRef<HTMLDivElement>(null);
  const stageRef = React.useRef<HTMLDivElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const thumbRef = React.useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  React.useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const track = trackRef.current;
    const thumb = thumbRef.current;

    if (!outer || !stage || !track) return;

    if (!isDesktop) {
      outer.style.height = "";
      track.style.transform = "";
      track
        .querySelectorAll<HTMLElement>("[data-depth]")
        .forEach((el) => (el.style.transform = ""));
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const lerpFactor = reducedMotion ? 1 : 0.1;

    const state = {
      shift: 0,
      target: 0,
      current: 0,
      rafId: 0,
      running: false,
    };

    const applyParallax = () => {
      const stageWidth = stage.clientWidth;
      const viewportCenter = stageWidth / 2;
      const slides = track.querySelectorAll<HTMLElement>("[data-tour-slide]");

      slides.forEach((slide) => {
        const rect = slide.getBoundingClientRect();
        const slideCenter = rect.left + rect.width / 2;
        if (Math.abs(slideCenter - viewportCenter) > stageWidth + rect.width) {
          return;
        }
        const delta = slideCenter - viewportCenter;
        const layers = slide.querySelectorAll<HTMLElement>("[data-depth]");
        layers.forEach((layer) => {
          const depth = parseFloat(layer.dataset.depth || "0");
          layer.style.transform = `translate3d(${(delta * -depth).toFixed(2)}px, 0, 0)`;
        });
      });
    };

    const updateProgressThumb = () => {
      if (!thumb) return;
      const stageWidth = stage.clientWidth;
      const totalWidth = stageWidth + state.shift;
      const thumbRatio = totalWidth > 0 ? Math.min(1, stageWidth / totalWidth) : 1;
      const progress = state.shift > 0 ? -state.current / state.shift : 0;
      thumb.style.width = `${(thumbRatio * 100).toFixed(2)}%`;
      const maxOffsetPct = thumbRatio > 0 ? ((1 - thumbRatio) / thumbRatio) * 100 : 0;
      thumb.style.transform = `translateX(${(progress * maxOffsetPct).toFixed(2)}%)`;
    };

    const tick = () => {
      const diff = state.target - state.current;
      if (Math.abs(diff) < 0.1) {
        state.current = state.target;
        state.running = false;
      } else {
        state.current += diff * lerpFactor;
        state.rafId = window.requestAnimationFrame(tick);
      }
      track.style.transform = `translate3d(${state.current.toFixed(2)}px, 0, 0)`;
      applyParallax();
      updateProgressThumb();
    };

    const startTick = () => {
      if (!state.running) {
        state.running = true;
        state.rafId = window.requestAnimationFrame(tick);
      }
    };

    const computeScrollTarget = () => {
      const maxScroll = Math.max(1, outer.offsetHeight - window.innerHeight);
      const raw = -outer.getBoundingClientRect().top / maxScroll;
      const clamped = Math.max(0, Math.min(1, raw));
      state.target = -clamped * state.shift;
      startTick();
    };

    const measure = () => {
      const stageWidth = stage.clientWidth;
      state.shift = Math.max(0, track.scrollWidth - stageWidth + 48);
      outer.style.height = `${window.innerHeight + state.shift}px`;
      computeScrollTarget();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    ro.observe(track);

    measure();
    window.addEventListener("scroll", computeScrollTarget, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", computeScrollTarget);
      window.removeEventListener("resize", measure);
      if (state.rafId) window.cancelAnimationFrame(state.rafId);
    };
  }, [isDesktop]);

  return (
    <section id="projects" className="max-w-7xl mx-auto">
      <div ref={outerRef} className="relative">
        <div
          ref={stageRef}
          className={
            isDesktop
              ? "sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16"
              : "flex flex-col py-8"
          }
        >
          {/* Section Header */}
          <ScrollReveal direction="up" className="mb-8 shrink-0">
            <h3 className="font-mono text-sm uppercase tracking-widest mb-2 text-cyan-700 dark:text-cyan-400">
              <CyberDecodeText text="// Projects" once />
            </h3>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h1 className="font-bold text-slate-900 dark:text-slate-100">
                <SplitTextReveal text="Somethings I've Built" delay={0.08} once />
              </h1>
              {isDesktop && (
                <span className="font-mono text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Scroll to explore &rarr;
                </span>
              )}
            </div>
          </ScrollReveal>

          {/* Horizontal Lerp Track (Desktop) / Vertical Stack (Mobile) */}
          <div
            ref={trackRef}
            className={
              isDesktop
                ? "flex items-stretch gap-8 will-change-transform pr-12"
                : "flex flex-col gap-6"
            }
          >
            {data.map((item) => (
              <article
                key={item.id}
                data-tour-slide
                className="relative shrink-0 w-full md:w-[540px] lg:w-[600px] rounded-2xl overflow-hidden flex flex-col bg-white/85 dark:bg-slate-900/75 backdrop-blur-xl border border-slate-200/90 dark:border-cyan-500/20 hover:border-cyan-500/50 dark:hover:border-cyan-400/50 shadow-[0_14px_38px_-16px_rgba(15,23,42,0.12)] dark:shadow-[0_0_32px_-10px_rgba(34,211,238,0.18)] transition-colors duration-300 group"
              >
                {/* Parallax Ambient Glow Layer (depth 0.14) */}
                <div
                  data-depth="0.14"
                  aria-hidden="true"
                  className={`pointer-events-none absolute -top-16 -right-12 w-72 h-72 rounded-full bg-gradient-to-br ${item.accent} blur-3xl opacity-80 will-change-transform`}
                />

                {/* Preview Image Frame with subtle foreground parallax (depth 0.04) */}
                <div className="relative h-56 sm:h-64 w-full bg-slate-100/90 dark:bg-slate-950/90 border-b border-slate-200/80 dark:border-cyan-500/15 overflow-hidden">
                  <div
                    data-depth="0.04"
                    className="w-full h-full will-change-transform"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-full bg-white/90 dark:bg-slate-900/85 text-slate-900 dark:text-cyan-300 border border-slate-200/90 dark:border-cyan-500/30 backdrop-blur-md">
                      {item.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/85 dark:bg-slate-900/80 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700/70 backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="relative p-6 flex flex-col flex-1">
                  <h3 className="font-bold mb-2.5 text-slate-900 dark:text-slate-100 group-hover:text-cyan-700 dark:group-hover:text-cyan-300 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                  <div className="flex shrink-0 flex-wrap gap-2 mt-5 mb-6">
                    {item.tech.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-cyan-700 dark:text-cyan-300 font-mono text-xs px-2.5 py-1 bg-cyan-50 dark:bg-cyan-950/60 rounded-md border border-cyan-200 dark:border-cyan-500/25"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200/80 dark:border-slate-800/80">
                    <a
                      href={item.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="no-underline font-mono text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 flex items-center gap-1.5 transition-colors"
                    >
                      <RiGithubLine className="text-base" />
                      <span>Source</span>
                    </a>
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="no-underline cursor-pointer font-mono text-sm font-semibold text-cyan-700 dark:text-cyan-400 hover:text-cyan-600 dark:hover:text-cyan-300 flex items-center gap-x-1.5 transition-colors"
                    >
                      <span>View Website</span>
                      <RiArrowRightDoubleFill className="text-lg" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Synced Horizontal Scroll Progress Bar (Desktop) */}
          {isDesktop && (
            <div className="mt-8 flex items-center justify-between gap-4 shrink-0">
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                01 &mdash; 0{data.length} FEATURED WORK
              </span>
              <div className="relative h-[2px] w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  ref={thumbRef}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 dark:from-cyan-400 dark:via-indigo-500 dark:to-purple-500 will-change-transform"
                  style={{ width: "35%" }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Projects;
