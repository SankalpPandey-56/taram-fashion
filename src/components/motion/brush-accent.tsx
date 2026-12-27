"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface BrushUnderlineProps {
  className?: string;
  color?: string;
  delay?: number;
}

export function BrushUnderline({
  className,
  color = "#9E5A35",
  delay = 0.55,
}: BrushUnderlineProps) {
  const reduced = useReducedMotion();

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 36"
      fill="none"
      preserveAspectRatio="none"
      className={className}
    >
      {/* Main soft painterly bristle pass */}
      <motion.path
        d="M 8 22 C 74 10, 148 9, 222 16 C 276 21, 318 19, 352 13"
        stroke={color}
        strokeWidth="12"
        strokeLinecap="round"
        strokeOpacity="0.58"
        initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 0.58 : 0 }}
        animate={{ pathLength: 1, opacity: 0.58 }}
        transition={{
          duration: reduced ? 0.01 : 0.95,
          delay: reduced ? 0 : delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
      {/* Upper dry-bristle streak */}
      <motion.path
        d="M 18 16 C 95 6, 178 8, 255 13 C 296 16, 330 14, 348 11"
        stroke={color}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeOpacity="0.82"
        initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 0.82 : 0 }}
        animate={{ pathLength: 1, opacity: 0.82 }}
        transition={{
          duration: reduced ? 0.01 : 0.85,
          delay: reduced ? 0 : delay + 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
      {/* Lower trailing bristle filament */}
      <motion.path
        d="M 32 27 C 110 20, 198 18, 286 23 C 316 25, 336 22, 346 19"
        stroke="#C97E52"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.6"
        initial={{ pathLength: reduced ? 1 : 0, opacity: reduced ? 0.6 : 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{
          duration: reduced ? 0.01 : 0.9,
          delay: reduced ? 0 : delay + 0.14,
          ease: [0.22, 1, 0.36, 1],
        }}
      />
    </svg>
  );
}
