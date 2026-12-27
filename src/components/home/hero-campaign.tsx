"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BrushUnderline } from "@/components/motion/brush-accent";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export function HeroCampaign() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const photo = photoRef.current;
    if (!section || !photo) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        desktopMotion:
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        if (!context.conditions?.desktopMotion) return;

        // Calm, restrained subtle scroll depth inside the hero frame
        gsap.fromTo(
          photo,
          { scale: 1.06, yPercent: -2 },
          {
            scale: 1,
            yPercent: 3,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Taram introduction"
      className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-10 pb-20 sm:pt-14 sm:pb-28 lg:pt-16 lg:pb-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left: 3-second plain opening (name subject + one concrete fact + clear action) */}
        <div className="lg:col-span-5 space-y-6">
          <h1 className="font-editorial text-[42px] sm:text-[56px] lg:text-[74px] font-normal text-ink leading-[1.02] tracking-[-0.02em]">
            <span className="relative inline-block">
              Taram
              <BrushUnderline
                className="pointer-events-none absolute -bottom-1 left-0 w-full h-3.5 sm:h-4"
                delay={0.25}
              />
            </span>{" "}
            clothing, leather, and scent.
          </h1>

          <p className="text-base sm:text-[17px] text-ink-secondary leading-[1.55] max-w-[46ch]">
            Forty-two garments, shoes, watches, bags, and botanical perfumes made with
            ten Indian workshops in linen, Chanderi silk, and vegetable-tanned leather.
            Free delivery across India over ₹1,999.
          </p>

          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link href="/shop" className="w-full sm:w-auto">
              <Button variant="accent" size="lg" className="w-full sm:w-auto">
                Browse catalogue
              </Button>
            </Link>
            <Link href="/shop?tag=new" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View new arrivals
              </Button>
            </Link>
          </div>
        </div>

        {/* Right: Single dominant editorial photograph in consistent soft frame */}
        <div className="lg:col-span-7">
          <figure className="rounded-2xl overflow-hidden bg-studio border border-border">
            <div className="aspect-[16/11] sm:aspect-[16/10] overflow-hidden">
              <img
                ref={photoRef}
                src="/images/campaigns/hero-main.jpg"
                alt="Models walking through a sandstone courtyard in Taram terracotta silk and oatmeal linen tailoring"
                className="size-full object-cover object-center will-change-transform"
              />
            </div>
            <figcaption className="px-5 py-3.5 bg-surface border-t border-border flex flex-wrap items-center justify-between gap-2 text-[13px] text-ink-muted">
              <span>Autumn–winter lookbook, photographed in Jaipur</span>
              <span className="tabular-price text-ink-secondary">
                ₹1,499 to ₹16,499
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
