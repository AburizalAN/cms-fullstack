"use client";
import * as React from "react";
import type { ReactNode } from "react";
import {
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";

export function TextAnimation({ text }: { text: string }) {
  return Array.from(text, (char, index) => (
    <motion.span
      key={index}
      style={{ display: "inline-block", whiteSpace: "pre" }}
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.45 }}
    >
      {char}
    </motion.span>
  ));
}

export function FadeNimation({
  children,
  delay = 0,
  duration = 0.8,
  left = true,
  className,
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  left?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ x: left ? -60 : 60, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay, duration, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

const CYBER_CHARS = "01ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz<>_#[]/*+=-";

export function CyberDecodeText({
  text,
  className,
  speed = 28,
  once = true,
}: {
  text: string;
  className?: string;
  speed?: number;
  once?: boolean;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, amount: 0.3 });
  const [displayed, setDisplayed] = React.useState(text);

  React.useEffect(() => {
    if (!inView) {
      setDisplayed(text);
      return;
    }
    let iteration = 0;
    const interval = window.setInterval(() => {
      setDisplayed(
        text
          .split("")
          .map((char, idx) => {
            if (char === " ") return " ";
            if (idx < iteration) return text[idx];
            return CYBER_CHARS[Math.floor(Math.random() * CYBER_CHARS.length)];
          })
          .join("")
      );
      iteration += 1 / 2;
      if (iteration >= text.length) {
        setDisplayed(text);
        window.clearInterval(interval);
      }
    }, speed);

    return () => window.clearInterval(interval);
  }, [inView, speed, text]);

  return (
    <span ref={ref} className={className}>
      {displayed}
    </span>
  );
}

export function TypewriterText({
  words,
  typingSpeed = 75,
  deletingSpeed = 40,
  pauseMs = 2000,
  className,
}: {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseMs?: number;
  className?: string;
}) {
  const [wordIndex, setWordIndex] = React.useState(0);
  const [subText, setSubText] = React.useState(words[0] ?? "");
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    if (words.length <= 1) return;
    const currentWord = words[wordIndex % words.length];

    const timeout = window.setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentWord.slice(0, subText.length + 1);
          setSubText(next);
          if (next === currentWord) {
            window.setTimeout(() => setIsDeleting(true), pauseMs);
          }
        } else {
          const next = currentWord.slice(0, subText.length - 1);
          setSubText(next);
          if (next.length === 0) {
            setIsDeleting(false);
            setWordIndex((prev) => (prev + 1) % words.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => window.clearTimeout(timeout);
  }, [deletingSpeed, isDeleting, pauseMs, subText, typingSpeed, wordIndex, words]);

  return (
    <span className={className}>
      {subText}
      <span className="inline-block w-[2px] h-[1em] bg-cyan-600 dark:bg-cyan-400 ml-1 align-middle animate-pulse" />
    </span>
  );
}

export function SplitTextReveal({
  text,
  className,
  wordClassName,
  delay = 0,
  stagger = 0.06,
  once = false,
}: {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once, amount: 0.2 });
  const words = text.split(" ");

  return (
    <span ref={ref} className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className={`inline-block mr-[0.28em] last:mr-0 ${wordClassName ?? ""}`}
          initial={{ y: 28, opacity: 0, filter: "blur(6px)" }}
          animate={
            inView
              ? { y: 0, opacity: 1, filter: "blur(0px)" }
              : { y: 28, opacity: 0, filter: "blur(6px)" }
          }
          transition={{
            duration: 0.6,
            delay: delay + i * stagger,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export function ScrollReveal({
  children,
  className,
  direction = "up",
  delay = 0,
  duration = 0.7,
  once = true,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "scale";
  delay?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const offsets = {
    up: { y: 18, x: 0, scale: 1 },
    down: { y: -18, x: 0, scale: 1 },
    left: { x: -24, y: 0, scale: 1 },
    right: { x: 24, y: 0, scale: 1 },
    scale: { x: 0, y: 16, scale: 0.96 },
  }[direction];

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        x: offsets.x,
        y: offsets.y,
        scale: offsets.scale,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
      }}
      viewport={{ once, amount, margin: "-8% 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.2, 0, 0, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

function ScrubWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(1, (index + 2) / total);
  const opacity = useTransform(progress, [start, end], [0.24, 1]);

  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.28em] last:mr-0">
      {word}
    </motion.span>
  );
}

export function ScrollScrubText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = React.useRef<HTMLParagraphElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 50%"],
  });

  const words = React.useMemo(() => text.split(" "), [text]);

  if (prefersReduced) {
    return (
      <p ref={ref} className={className}>
        {text}
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => (
        <ScrubWord
          key={`${word}-${index}`}
          word={word}
          index={index}
          total={words.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

export function CountUp({
  to,
  suffix = "",
  duration = 1400,
  className,
}: {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, amount: 0.4 });
  const [value, setValue] = React.useState(0);

  React.useEffect(() => {
    if (!inView) {
      setValue(0);
      return;
    }
    let startTime: number | null = null;
    let rafId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * to));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(step);
      }
    };

    rafId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(rafId);
  }, [duration, inView, to]);

  return (
    <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>
      {value}
      {suffix}
    </span>
  );
}

export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] z-[200] origin-left bg-gradient-to-r from-cyan-600 via-indigo-600 to-purple-600 dark:from-cyan-400 dark:via-indigo-500 dark:to-purple-500 shadow-[0_0_10px_rgba(8,145,178,0.45)] dark:shadow-[0_0_12px_rgba(34,211,238,0.8)]"
      style={{ scaleX }}
    />
  );
}

