"use client";

import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import Link from "next/link";
import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { RotateCcw, Eraser } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { cn, formatINR } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DyePigment {
  id: string;
  name: string;
  origin: string;
  hex: string;
  lightHex: string;
  deepHex: string;
  matchKeywords: string[];
  shopHref: string;
}

const TARAM_PIGMENTS: DyePigment[] = [
  {
    id: "terracotta",
    name: "Jaipur terracotta",
    origin: "Madder root and clay",
    hex: "#9E5A35",
    lightHex: "#C77D54",
    deepHex: "#6F3B1F",
    matchKeywords: ["terracotta", "cognac", "crimson", "sindoor", "caramel", "rose"],
    shopHref: "/shop?q=terracotta",
  },
  {
    id: "indigo",
    name: "Deccan indigo",
    origin: "Fermented indigofera vat",
    hex: "#1E2D3B",
    lightHex: "#3C5773",
    deepHex: "#121D27",
    matchKeywords: ["indigo", "slate", "obsidian", "onyx", "noir", "charcoal"],
    shopHref: "/shop?q=indigo",
  },
  {
    id: "ochre",
    name: "Antique ochre",
    origin: "Turmeric and marigold bark",
    hex: "#8F6B2D",
    lightHex: "#C49E57",
    deepHex: "#62471A",
    matchKeywords: ["gold", "champagne", "sand", "oatmeal", "tan", "marigold", "chestnut"],
    shopHref: "/shop?category=watches",
  },
  {
    id: "sage",
    name: "Botanical sage",
    origin: "Myrobalan and iron water",
    hex: "#2D6A4F",
    lightHex: "#4E9375",
    deepHex: "#1C4533",
    matchKeywords: ["emerald", "sage", "jade", "olive"],
    shopHref: "/shop?category=women",
  },
];

interface BristleOffset {
  ratio: number;
  width: number;
  shade: number;
  phase: number;
}

const BRISTLES: BristleOffset[] = Array.from({ length: 26 }, (_, i) => {
  const t = i / 25;
  const ratio = (t - 0.5) * 2;
  const edgeFade = 1 - Math.abs(ratio) * 0.45;
  return {
    ratio,
    width: (1.2 + ((i * 7) % 5) * 0.45) * edgeFade,
    shade: i % 5 === 0 ? 1 : i % 3 === 0 ? -1 : 0,
    phase: (i * 1.37) % (Math.PI * 2),
  };
});

function mixHex(hexA: string, hexB: string, t: number): string {
  const pa = parseInt(hexA.slice(1), 16);
  const pb = parseInt(hexB.slice(1), 16);
  const r = Math.round(((pa >> 16) & 255) * (1 - t) + ((pb >> 16) & 255) * t);
  const g = Math.round(((pa >> 8) & 255) * (1 - t) + ((pb >> 8) & 255) * t);
  const b = Math.round((pa & 255) * (1 - t) + (pb & 255) * t);
  return `rgb(${r}, ${g}, ${b})`;
}

function sampleAtelierRibbon(t: number, w: number, h: number): { x: number; y: number } {
  const padX = w * 0.11;
  const spanX = w - padX * 2;
  const x = padX + spanX * (0.5 + 0.48 * Math.sin(t * Math.PI * 2.5 - Math.PI * 0.5));
  const y = h * 0.16 + h * 0.68 * t + Math.sin(t * Math.PI * 5) * (h * 0.035);
  return { x, y };
}

function drawBrushSegment(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  brushWidth: number,
  pigment: DyePigment,
  progressT: number,
  dryness = 0
) {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const dist = Math.hypot(dx, dy);
  if (dist < 0.3) return;

  const nx = -dy / dist;
  const ny = dx / dist;

  const taper =
    Math.min(1, progressT * 7) * Math.min(1, (1 - progressT) * 7 + 0.25);
  const effectiveW = Math.max(6, brushWidth * (0.65 + 0.35 * taper));

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.strokeStyle = "rgba(24, 22, 21, 0.08)";
  ctx.lineWidth = effectiveW * 0.96;
  ctx.moveTo(x0 + 1.5, y0 + 2.5);
  ctx.lineTo(x1 + 1.5, y1 + 2.5);
  ctx.stroke();

  ctx.beginPath();
  ctx.strokeStyle = pigment.hex;
  ctx.globalAlpha = Math.max(0.28, 0.72 - dryness * 0.38);
  ctx.lineWidth = effectiveW * 0.88;
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();

  for (const bristle of BRISTLES) {
    const jitter = Math.sin(progressT * 26 + bristle.phase) * 0.08;
    const offset = (bristle.ratio + jitter) * (effectiveW * 0.46);
    if (dryness > 0.45 && Math.sin(bristle.phase * 3 + progressT * 18) > 0.3) {
      continue;
    }
    ctx.beginPath();
    ctx.strokeStyle =
      bristle.shade === 1
        ? pigment.lightHex
        : bristle.shade === -1
          ? pigment.deepHex
          : pigment.hex;
    ctx.globalAlpha =
      bristle.shade === 1
        ? 0.42
        : Math.max(0.18, 0.62 - Math.abs(bristle.ratio) * 0.25 - dryness * 0.25);
    ctx.lineWidth = Math.max(0.9, (effectiveW / 24) * bristle.width);
    ctx.moveTo(x0 + nx * offset, y0 + ny * offset);
    ctx.lineTo(x1 + nx * offset, y1 + ny * offset);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.strokeStyle = "rgba(255, 251, 245, 0.22)";
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = Math.max(1.2, effectiveW * 0.1);
  ctx.moveTo(x0 - nx * effectiveW * 0.16, y0 - ny * effectiveW * 0.16);
  ctx.lineTo(x1 - nx * effectiveW * 0.16, y1 - ny * effectiveW * 0.16);
  ctx.stroke();

  ctx.restore();
}

export function PigmentStudio() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const brushRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const strokeDistRef = useRef(0);
  const hasAutoPlayedRef = useRef(false);

  const reduced = useReducedMotion();

  const [activePigmentId, setActivePigmentId] = useState<string>("terracotta");
  const [brushSize, setBrushSize] = useState<"fine" | "broad">("broad");
  const [brushVisible, setBrushVisible] = useState(false);

  const activePigment =
    TARAM_PIGMENTS.find((p) => p.id === activePigmentId) ?? TARAM_PIGMENTS[0];

  const matchingProducts = useMemo(() => {
    const kws = activePigment.matchKeywords;
    const matched = PRODUCTS.filter((p) => {
      const colorText = p.colors.map((c) => c.name.toLowerCase()).join(" ");
      const titleText = p.name.toLowerCase();
      return kws.some((k) => colorText.includes(k) || titleText.includes(k));
    });
    return (matched.length >= 2 ? matched : PRODUCTS).slice(0, 2);
  }, [activePigment]);

  const paintPaperBackdrop = useCallback(
    (ctx: CanvasRenderingContext2D, w: number, h: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#FAF8F5";
      ctx.fillRect(0, 0, w, h);

      ctx.save();
      ctx.strokeStyle = "rgba(24, 22, 21, 0.025)";
      ctx.lineWidth = 1;
      for (let y = 16; y < h; y += 16) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      for (let x = 24; x < w; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      ctx.restore();
    },
    []
  );

  const positionBrushEl = useCallback(
    (x: number, y: number, angleRad: number, lifted = false) => {
      const el = brushRef.current;
      if (!el) return;
      const deg = (angleRad * 180) / Math.PI - 38;
      const clampedDeg = Math.max(-55, Math.min(25, deg * 0.35 - 26));
      el.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${clampedDeg}deg) scale(${
        lifted ? 1.05 : 1
      })`;
    },
    []
  );

  const runAtelierRibbon = useCallback(
    (instant = false) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (hideTimerRef.current) {
        clearTimeout(hideTimerRef.current);
        hideTimerRef.current = null;
      }

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, Math.round(rect.width));
      const h = Math.max(260, Math.round(rect.height));

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paintPaperBackdrop(ctx, w, h);

      const totalSteps = 150;
      const width = w < 520 ? 28 : 40;

      const pigmentAt = (t: number): DyePigment => {
        const scaled = t * (TARAM_PIGMENTS.length - 1);
        const idx = Math.min(TARAM_PIGMENTS.length - 2, Math.floor(scaled));
        const frac = scaled - idx;
        const a = TARAM_PIGMENTS[idx];
        const b = TARAM_PIGMENTS[idx + 1];
        return {
          ...a,
          hex: mixHex(a.hex, b.hex, frac),
          lightHex: mixHex(a.lightHex, b.lightHex, frac),
          deepHex: mixHex(a.deepHex, b.deepHex, frac),
        };
      };

      if (instant) {
        let prev = sampleAtelierRibbon(0, w, h);
        for (let s = 1; s <= totalSteps; s++) {
          const t = s / totalSteps;
          const pt = sampleAtelierRibbon(t, w, h);
          drawBrushSegment(ctx, prev.x, prev.y, pt.x, pt.y, width, pigmentAt(t), t, t * 0.25);
          prev = pt;
        }
        setBrushVisible(false);
        return;
      }

      let step = 1;
      let prev = sampleAtelierRibbon(0, w, h);
      setBrushVisible(true);

      const tick = () => {
        const stepsPerFrame = 2;
        for (let k = 0; k < stepsPerFrame && step <= totalSteps; k++, step++) {
          const t = step / totalSteps;
          const pt = sampleAtelierRibbon(t, w, h);
          const ang = Math.atan2(pt.y - prev.y, pt.x - prev.x);
          drawBrushSegment(ctx, prev.x, prev.y, pt.x, pt.y, width, pigmentAt(t), t, t * 0.22);
          positionBrushEl(pt.x, pt.y, ang, false);
          prev = pt;
        }

        if (step <= totalSteps) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          positionBrushEl(prev.x + 12, prev.y - 16, 0, true);
          hideTimerRef.current = setTimeout(() => setBrushVisible(false), 380);
          rafRef.current = null;
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    },
    [paintPaperBackdrop, positionBrushEl]
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAutoPlayedRef.current) {
          hasAutoPlayedRef.current = true;
          runAtelierRibbon(Boolean(reduced));
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, [runAtelierRibbon, reduced]);

  const handleClear = () => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    paintPaperBackdrop(ctx, rect.width, rect.height);
    setBrushVisible(false);
  };

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getLocalPoint(e);
    isDrawingRef.current = true;
    lastPtRef.current = pt;
    strokeDistRef.current = 0;
    setBrushVisible(true);
    positionBrushEl(pt.x, pt.y, 0, false);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pt = getLocalPoint(e);
    if (!isDrawingRef.current || !lastPtRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    const prev = lastPtRef.current;
    const dist = Math.hypot(pt.x - prev.x, pt.y - prev.y);
    if (dist < 1.5) return;

    strokeDistRef.current += dist;
    const dryness = Math.min(0.65, strokeDistRef.current / 950);
    const width = brushSize === "broad" ? 34 : 16;
    const ang = Math.atan2(pt.y - prev.y, pt.x - prev.x);

    drawBrushSegment(ctx, prev.x, prev.y, pt.x, pt.y, width, activePigment, 0.5, dryness);
    positionBrushEl(pt.x, pt.y, ang, false);
    lastPtRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPtRef.current = null;
    setBrushVisible(false);
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="pigment-atelier-heading"
      className="bg-surface border-y border-border py-20 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="max-w-2xl space-y-4 mb-12">
          <h2
            id="pigment-atelier-heading"
            className="font-editorial text-3xl sm:text-5xl font-normal text-ink leading-[1.08]"
          >
            Four house pigments, brushed on linen
          </h2>
          <p className="text-base text-ink-secondary max-w-[58ch]">
            Drag across the linen sheet to test the dye tones used across Taram garments,
            or pick a pigment to see pieces made in that colour.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Multi-Bristle Paint Canvas */}
          <div className="lg:col-span-8 flex flex-col rounded-2xl overflow-hidden border border-border bg-canvas">
            <div className="relative h-[320px] sm:h-[400px] w-full bg-canvas overflow-hidden select-none">
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                aria-label="Interactive linen canvas for testing Taram dye pigments"
                className="block size-full touch-none cursor-crosshair"
              />

              {/* Animated Lacquered Wood & Brass Brush */}
              <div
                ref={brushRef}
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute top-0 left-0 z-20 -ml-2 -mt-2 transition-opacity duration-200 will-change-transform",
                  brushVisible ? "opacity-100" : "opacity-0"
                )}
              >
                <svg
                  width="128"
                  height="128"
                  viewBox="0 0 132 132"
                  fill="none"
                  className="-translate-x-[14px] -translate-y-[110px] drop-shadow-[0_10px_10px_rgba(24,22,21,0.2)]"
                >
                  <path
                    d="M 10 116 C 14 102, 22 92, 32 86 L 44 98 C 36 108, 22 116, 10 116 Z"
                    fill={activePigment.hex}
                  />
                  <path
                    d="M 14 113 C 20 103, 27 95, 35 90"
                    stroke={activePigment.lightHex}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 30 88 L 46 72 L 58 84 L 42 100 Z"
                    fill="url(#ferrule-brass-taste)"
                  />
                  <path
                    d="M 46 72 L 106 14 C 110 10, 117 11, 120 15 C 123 19, 122 25, 118 29 L 58 84 Z"
                    fill="url(#handle-wood-taste)"
                  />
                  <defs>
                    <linearGradient id="ferrule-brass-taste" x1="32" y1="86" x2="56" y2="86">
                      <stop offset="0%" stopColor="#9A7942" />
                      <stop offset="50%" stopColor="#DEC08A" />
                      <stop offset="100%" stopColor="#7C5E2E" />
                    </linearGradient>
                    <linearGradient id="handle-wood-taste" x1="46" y1="72" x2="120" y2="18">
                      <stop offset="0%" stopColor="#1E2D3B" />
                      <stop offset="100%" stopColor="#121920" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>

            {/* Clean Sentence-Case Pigment Controls (>=44px tap targets) */}
            <div className="px-4 sm:px-5 py-3.5 border-t border-border bg-surface flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {TARAM_PIGMENTS.map((pigment) => {
                  const selected = pigment.id === activePigment.id;
                  return (
                    <button
                      key={pigment.id}
                      type="button"
                      onClick={() => setActivePigmentId(pigment.id)}
                      aria-pressed={selected}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-full pl-2.5 pr-4 min-h-[40px] text-[13px] font-medium border transition-colors",
                        selected
                          ? "border-ink bg-canvas text-ink"
                          : "border-border bg-surface text-ink-secondary hover:border-border-strong"
                      )}
                    >
                      <span
                        className="size-3.5 rounded-full border border-ink/15 shrink-0"
                        style={{ backgroundColor: pigment.hex }}
                      />
                      <span>{pigment.name.split(" ")[1]}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-xl border border-border bg-canvas p-0.5">
                  {(["fine", "broad"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setBrushSize(sz)}
                      className={cn(
                        "rounded-lg px-3 min-h-[36px] text-[13px] font-medium capitalize transition-colors",
                        brushSize === sz
                          ? "bg-ink text-surface"
                          : "text-ink-secondary hover:text-ink"
                      )}
                    >
                      {sz}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => runAtelierRibbon(false)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface hover:border-ink px-3.5 min-h-[40px] text-[13px] font-medium text-ink transition-colors"
                >
                  <RotateCcw className="size-3.5" /> Replay
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-surface hover:border-ink px-3.5 min-h-[40px] text-[13px] font-medium text-ink-secondary hover:text-ink transition-colors"
                >
                  <Eraser className="size-3.5" /> Clear
                </button>
              </div>
            </div>
          </div>

          {/* Right Side: Selected Pigment + Matching Catalogue Pieces */}
          <div className="lg:col-span-4 rounded-2xl border border-border bg-canvas p-6 flex flex-col justify-between gap-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePigment.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="space-y-5"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    className="size-10 rounded-full border border-ink/15 shrink-0"
                    style={{ backgroundColor: activePigment.hex }}
                  />
                  <div>
                    <h3 className="text-lg font-medium text-ink leading-snug">
                      {activePigment.name}
                    </h3>
                    <p className="text-[13px] text-ink-muted">
                      {activePigment.origin}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 pt-1">
                  {matchingProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      className="group flex items-center gap-3.5 rounded-xl border border-border bg-surface p-3 hover:border-border-strong transition-colors"
                    >
                      <div className="w-16 h-20 rounded-lg overflow-hidden bg-studio shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] text-ink-muted truncate">
                          {product.brand}
                        </p>
                        <p className="text-sm font-medium text-ink line-clamp-1 mt-0.5">
                          {product.name}
                        </p>
                        <p className="text-sm font-semibold text-ink mt-1 tabular-price">
                          {formatINR(product.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            <Link href={activePigment.shopHref} className="w-full">
              <Button variant="primary" size="lg" className="w-full">
                Shop {activePigment.name.split(" ")[1]} pieces
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
