"use client";

import { useRef, type ComponentType } from "react";
import { useInView } from "framer-motion";

export default function IntersecObserver({ component: Component }: {
  component: ComponentType<{ isIntersecting: boolean }>;
}) {
  const container = useRef<HTMLDivElement>(null);
  const isIntersecting = useInView(container, { amount: 0.01 });
  return (
    <div ref={container}>
      <Component isIntersecting={isIntersecting} />
    </div>
  );
}
