"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, CheckCircle2, Pause, Play } from "lucide-react";
import { FaReact } from "react-icons/fa";
import { SiThreedotjs, SiTypescript } from "react-icons/si";
import { Button } from "@/components/ui/button";
import {
  CyberDecodeText,
  SplitTextReveal,
  TypewriterText,
} from "@/components/reusable/Animation";
import type { RobotMotion } from "./Illustration3D";

const Studio = dynamic(() => import("./Illustration3D"), { ssr: false });

const ROBOT_MOTIONS: readonly RobotMotion[] = ["Wave", "Walk", "Run"];

const CORE_STACK = [
  {
    name: "React & Next.js",
    icon: FaReact,
    badgeBg: "bg-cyan-100 text-cyan-700 dark:bg-cyan-950/90 dark:text-cyan-300",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    badgeBg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-950/90 dark:text-indigo-300",
  },
  {
    name: "Three.js & UI",
    icon: SiThreedotjs,
    badgeBg: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/90 dark:text-emerald-300",
  },
];

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 0L14.75 9.25L24 12L14.75 14.75L12 24L9.25 14.75L0 12L9.25 9.25L12 0Z" />
    </svg>
  );
}

export default function Header() {
  const heroRef = useRef<HTMLElement>(null);
  const studio = useRef<HTMLDivElement>(null);
  const studioVisible = useInView(studio);
  const [robotMotion, setRobotMotion] = useState<RobotMotion>("Wave");
  const [playing, setPlaying] = useState(true);

  // Scroll-driven 3D parallax & tilt for floating cards
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.5,
  });

  const rightCardScrollY = useTransform(smoothScroll, [0, 1], [0, -76]);
  const rightCardScrollX = useTransform(smoothScroll, [0, 1], [0, 28]);
  const rightCardScrollRotateX = useTransform(smoothScroll, [0, 1], [0, 14]);
  const rightCardScrollRotateY = useTransform(smoothScroll, [0, 1], [-8, -22]);
  const rightCardScrollScale = useTransform(smoothScroll, [0, 1], [1, 0.92]);
  const rightCardScrollOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 0.85, 0.25]);

  const leftCardScrollY = useTransform(smoothScroll, [0, 1], [0, -118]);
  const leftCardScrollX = useTransform(smoothScroll, [0, 1], [0, -26]);
  const leftCardScrollRotateX = useTransform(smoothScroll, [0, 1], [0, 12]);
  const leftCardScrollRotateY = useTransform(smoothScroll, [0, 1], [8, 22]);
  const leftCardScrollScale = useTransform(smoothScroll, [0, 1], [1, 0.92]);
  const leftCardScrollOpacity = useTransform(smoothScroll, [0, 0.85, 1], [1, 0.85, 0.25]);

  // Subtle interactive 3D tilt for both floating cards on pointer movement
  const rawCardTiltX = useMotionValue(0);
  const rawCardTiltY = useMotionValue(0);
  const cardTiltX = useSpring(rawCardTiltX, { stiffness: 120, damping: 18, mass: 0.6 });
  const cardTiltY = useSpring(rawCardTiltY, { stiffness: 120, damping: 18, mass: 0.6 });

  const mainDiscRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);

  const rawDiscX = useMotionValue(0);
  const rawDiscY = useMotionValue(0);
  const rawOrb1X = useMotionValue(0);
  const rawOrb1Y = useMotionValue(0);
  const rawOrb2X = useMotionValue(0);
  const rawOrb2Y = useMotionValue(0);
  const rawDropX = useMotionValue(0);
  const rawDropY = useMotionValue(0);

  // Smooth, viscous liquid-ripple springs triggered by mouse movement velocity
  const discX = useSpring(rawDiscX, { stiffness: 64, damping: 13, mass: 1.25 });
  const discY = useSpring(rawDiscY, { stiffness: 64, damping: 13, mass: 1.25 });
  const orb1X = useSpring(rawOrb1X, { stiffness: 74, damping: 12, mass: 1.15 });
  const orb1Y = useSpring(rawOrb1Y, { stiffness: 74, damping: 12, mass: 1.15 });
  const orb2X = useSpring(rawOrb2X, { stiffness: 68, damping: 12, mass: 1.2 });
  const orb2Y = useSpring(rawOrb2Y, { stiffness: 68, damping: 12, mass: 1.2 });
  const dropX = useSpring(rawDropX, { stiffness: 78, damping: 12, mass: 1.15 });
  const dropY = useSpring(rawDropY, { stiffness: 78, damping: 12, mass: 1.15 });

  useEffect(() => {
    const circles = [
      { ref: mainDiscRef, rawX: rawDiscX, rawY: rawDiscY, curX: discX, curY: discY, maxPush: 22, padding: 24 },
      { ref: orb1Ref, rawX: rawOrb1X, rawY: rawOrb1Y, curX: orb1X, curY: orb1Y, maxPush: 36, padding: 30 },
      { ref: orb2Ref, rawX: rawOrb2X, rawY: rawOrb2Y, curX: orb2X, curY: orb2Y, maxPush: 38, padding: 30 },
      { ref: orb3Ref, rawX: rawDropX, rawY: rawDropY, curX: dropX, curY: dropY, maxPush: 38, padding: 30 },
    ];

    let lastX: number | null = null;
    let lastY: number | null = null;
    let lastTime = 0;
    let settleTimer: number | null = null;

    const resetAll = () => {
      for (const c of circles) {
        c.rawX.set(0);
        c.rawY.set(0);
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const mx = event.clientX;
      const my = event.clientY;
      const now = performance.now();

      if (lastX === null || lastY === null) {
        lastX = mx;
        lastY = my;
        lastTime = now;
        return;
      }

      const dt = Math.max(8, now - lastTime);
      const vx = Math.max(-1.25, Math.min(1.25, ((mx - lastX) / dt) * 10));
      const vy = Math.max(-1.25, Math.min(1.25, ((my - lastY) / dt) * 10));
      lastX = mx;
      lastY = my;
      lastTime = now;

      // Distinct liquid slosh impulses per circle so movement creates organic ripples
      const impulses: [number, number][] = [
        [-vx * 14, -vy * 11],
        [vx * 30 - vy * 12, vy * 26 + vx * 12],
        [-vx * 32 + vy * 14, -vy * 28 - vx * 12],
        [vy * 28 + vx * 15, -vx * 26 + vy * 15],
      ];

      circles.forEach((c, idx) => {
        let tx = impulses[idx][0];
        let ty = impulses[idx][1];

        // Extra subtle tactile ripple if cursor directly touches the circle
        const el = c.ref.current;
        if (el) {
          const rect = el.getBoundingClientRect();
          const baseCx = rect.left + rect.width / 2 - c.curX.get();
          const baseCy = rect.top + rect.height / 2 - c.curY.get();
          const touchRadius = rect.width / 2 + c.padding;
          const dx = baseCx - mx;
          const dy = baseCy - my;
          const dist = Math.hypot(dx, dy);
          if (dist < touchRadius) {
            const s = 1 - dist / touchRadius;
            const eased = s * s * (3 - 2 * s);
            const nx = dist > 0.001 ? dx / dist : 0;
            const ny = dist > 0.001 ? dy / dist : -1;
            tx += nx * c.maxPush * eased;
            ty += ny * c.maxPush * eased;
          }
        }

        c.rawX.set(tx);
        c.rawY.set(ty);
      });

      // Subtle 3D tilt on floating panels relative to studio center
      const studioEl = studio.current;
      if (studioEl) {
        const sRect = studioEl.getBoundingClientRect();
        const sCx = sRect.left + sRect.width / 2;
        const sCy = sRect.top + sRect.height / 2;
        const nx = Math.max(-1, Math.min(1, (mx - sCx) / (window.innerWidth * 0.4)));
        const ny = Math.max(-1, Math.min(1, (my - sCy) / (window.innerHeight * 0.4)));
        rawCardTiltY.set(nx * 9);
        rawCardTiltX.set(-ny * 7);
      }

      // Once mouse stops moving, circles bounce & settle back to natural liquid motion
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(resetAll, 180);
    };

    const handleReset = () => {
      lastX = null;
      lastY = null;
      rawCardTiltX.set(0);
      rawCardTiltY.set(0);
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
      resetAll();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handleReset);
    window.addEventListener("blur", handleReset);

    return () => {
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handleReset);
      window.removeEventListener("blur", handleReset);
    };
  }, [
    rawDiscX, rawDiscY, discX, discY,
    rawOrb1X, rawOrb1Y, orb1X, orb1Y,
    rawOrb2X, rawOrb2Y, orb2X, orb2Y,
    rawDropX, rawDropY, dropX, dropY,
    rawCardTiltX, rawCardTiltY,
  ]);

  return (
    <section ref={heroRef} className="portfolio-hero" aria-labelledby="portfolio-name">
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
        initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
        animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* SVG Gooey Filter for Liquid Merging Circles */}
        <svg className="hero-liquid-svg" aria-hidden="true">
          <defs>
            <filter id="hero-liquid-goo" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur" />
              <feColorMatrix
                in="blur"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 26 -11"
                result="goo"
              />
            </filter>
          </defs>
        </svg>

        {/* Liquid Merging Circle Cluster */}
        <div className="hero-liquid-stage" aria-hidden="true">
          <div className="hero-liquid-goo-layer">
            <motion.div
              className="hero-liquid-orb-wrap"
              style={{ x: discX, y: discY }}
            >
              <div ref={mainDiscRef} className="hero-circle-disc" />
            </motion.div>
            <motion.div
              className="hero-liquid-orb-wrap"
              style={{ x: orb1X, y: orb1Y }}
            >
              <div ref={orb1Ref} className="hero-liquid-orb hero-liquid-orb-1" />
            </motion.div>
            <motion.div
              className="hero-liquid-orb-wrap"
              style={{ x: orb2X, y: orb2Y }}
            >
              <div ref={orb2Ref} className="hero-liquid-orb hero-liquid-orb-2" />
            </motion.div>
            <motion.div
              className="hero-liquid-orb-wrap"
              style={{ x: dropX, y: dropY }}
            >
              <div ref={orb3Ref} className="hero-liquid-orb hero-liquid-orb-cursor" />
            </motion.div>
          </div>
          <motion.div
            className="hero-liquid-sheen"
            style={{ x: discX, y: discY }}
          />
        </div>

        <Sparkle className="hero-sparkle hero-sparkle-1" />
        <Sparkle className="hero-sparkle hero-sparkle-2" />
        <Sparkle className="hero-sparkle hero-sparkle-3" />
        <Sparkle className="hero-sparkle hero-sparkle-4" />

        <div className="hero-robot-canvas">
          <Studio
            visible={studioVisible}
            motion={robotMotion}
            playing={playing}
          />
        </div>

        {/* Top-Right Floating Card: Robot Motion Controls (3D + Scroll Parallax) */}
        <motion.div
          className="hero-float-slot hero-float-card-right"
          style={{
            x: rightCardScrollX,
            y: rightCardScrollY,
            rotateX: rightCardScrollRotateX,
            rotateY: rightCardScrollRotateY,
            scale: rightCardScrollScale,
            opacity: rightCardScrollOpacity,
          }}
        >
          <motion.div
            className="hero-float-card hero-float-card-3d"
            style={{ rotateX: cardTiltX, rotateY: cardTiltY }}
            initial={{ opacity: 0, x: 24, y: 14, rotateY: -16 }}
            animate={{ opacity: 1, x: 0, y: 0, rotateY: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.65, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-card-gloss" aria-hidden="true" />
            <div className="hero-card-content">
              <div className="hero-card-title">Robot Motion</div>
              <div
                className="hero-card-tabs"
                role="group"
                aria-label="Robot movement"
              >
                {ROBOT_MOTIONS.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={robotMotion === option}
                    onClick={() => setRobotMotion(option)}
                    className="hero-card-tab"
                  >
                    {option}
                  </button>
                ))}
              </div>
              <div className="hero-card-metrics">
                <div className="hero-card-metric-row">
                  <span>Active State</span>
                  <strong>{playing ? robotMotion : "Paused"}</strong>
                </div>
                <div className="hero-card-metric-row">
                  <span>Interaction</span>
                  <strong>Follows Mouse</strong>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setPlaying((prev) => !prev)}
                aria-label={playing ? "Pause robot animation" : "Play robot animation"}
                className="hero-card-action-btn"
              >
                {playing ? (
                  <>
                    <Pause size={13} aria-hidden />
                    <span>Pause Animation</span>
                  </>
                ) : (
                  <>
                    <Play size={13} aria-hidden />
                    <span>Play Animation</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom-Left Floating Card: Core Stack (3D + Scroll Parallax) */}
        <motion.div
          className="hero-float-slot hero-float-card-left"
          style={{
            x: leftCardScrollX,
            y: leftCardScrollY,
            rotateX: leftCardScrollRotateX,
            rotateY: leftCardScrollRotateY,
            scale: leftCardScrollScale,
            opacity: leftCardScrollOpacity,
          }}
        >
          <motion.div
            className="hero-float-card hero-float-card-3d"
            style={{ rotateX: cardTiltX, rotateY: cardTiltY }}
            initial={{ opacity: 0, x: -24, y: 16, rotateY: 16 }}
            animate={{ opacity: 1, x: 0, y: 0, rotateY: 0 }}
            whileHover={{ y: -5, scale: 1.02 }}
            transition={{ duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-card-gloss" aria-hidden="true" />
            <div className="hero-card-content">
              <div className="hero-card-header-row">
                <span className="hero-card-title mb-0">Core Stack</span>
                <span className="hero-card-meta">3 Active</span>
              </div>
              <ul className="hero-stack-list">
                {CORE_STACK.map((item) => {
                  const Icon = item.icon;
                  return (
                    <li key={item.name} className="hero-stack-item">
                      <span className={`hero-stack-avatar ${item.badgeBg}`}>
                        <Icon size={13} aria-hidden />
                      </span>
                      <span className="hero-stack-name">{item.name}</span>
                      <CheckCircle2
                        size={13}
                        className="hero-stack-check"
                        aria-hidden
                      />
                    </li>
                  );
                })}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
