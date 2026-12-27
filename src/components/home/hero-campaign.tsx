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
      className="taram-shell taram-hero"
    >
      <div className="taram-hero-grid">
        <div className="taram-hero-copy">
          <h1 className="taram-hero-h1">
            <span className="relative inline-block">
              Taram
              <BrushUnderline
                className="pointer-events-none absolute -bottom-1 left-0 w-full h-3.5 sm:h-4"
                delay={0.25}
              />
            </span>{" "}
            clothing, leather, and scent.
          </h1>

          <p className="taram-lead mt-0">
            Forty-two garments, shoes, watches, bags, and botanical perfumes made with
            ten Indian workshops in linen, Chanderi silk, and vegetable-tanned leather.
            Free delivery across India over ₹1,999.
          </p>

          <div className="taram-hero-actions">
            <Link href="/shop">
              <Button variant="accent" size="lg" className="w-full sm:w-auto">
                Browse catalogue
              </Button>
            </Link>
            <Link href="/shop?tag=new">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                View new arrivals
              </Button>
            </Link>
          </div>
        </div>

        <figure className="taram-hero-figure">
          <div className="taram-hero-media">
            <img
              ref={photoRef}
              src="/images/campaigns/hero-main.jpg"
              alt="Models walking through a sandstone courtyard in Taram terracotta silk and oatmeal linen tailoring"
              className="size-full object-cover object-center will-change-transform"
            />
          </div>
          <figcaption className="taram-hero-caption">
            <span>Autumn–winter lookbook, photographed in Jaipur</span>
            <span className="tabular-price text-ink-secondary">
              ₹1,499 to ₹16,499
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
