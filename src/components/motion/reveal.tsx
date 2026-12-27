"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

const EXPO_EASE: [number, number, number, number] = [0.23, 1, 0.32, 1];

interface RevealFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function RevealFade({
  children,
  className,
  delay = 0,
  y = 12,
}: RevealFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={reduced ? false : { opacity: 0.92, y }}
        animate={inView ? { opacity: 1, y: 0 } : undefined}
        transition={{
          duration: reduced ? 0.01 : 0.55,
          delay: reduced ? 0 : delay,
          ease: EXPO_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface RevealHeadingProps {
  id?: string;
  lines: string[];
  className?: string;
  as?: "h1" | "h2" | "h3";
  italicIndex?: number;
  delay?: number;
}

export function RevealHeading({
  id,
  lines,
  className,
  as = "h2",
  italicIndex,
  delay = 0,
}: RevealHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.05 });
  const reduced = useReducedMotion();
  const Tag = as;

  return (
    <Tag id={id} ref={containerRef} className={cn("font-editorial", className)}>
      {lines.map((line, idx) => (
        <span key={line} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={cn(
              "block will-change-transform",
              italicIndex === idx && "italic font-normal"
            )}
            initial={reduced ? { opacity: 0 } : { y: "100%", opacity: 0.001 }}
            animate={
              inView
                ? { y: "0%", opacity: 1 }
                : reduced
                  ? { opacity: 0 }
                  : { y: "100%", opacity: 0.001 }
            }
            transition={{
              duration: reduced ? 0.15 : 0.72,
              delay: reduced ? 0 : delay + idx * 0.08,
              ease: EXPO_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
