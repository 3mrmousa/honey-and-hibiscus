"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { hero, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Plate } from "@/components/art/Art";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power2.out" } });

      tl.from("[data-hero-line]", { yPercent: 110, duration: 0.95, stagger: 0.08 })
        .from("[data-hero-fade]", { y: 16, opacity: 0, duration: 0.7, stagger: 0.09 }, "-=0.55")
        .from("[data-hero-plate]", { opacity: 0, y: 24, duration: 1 }, 0.05)
        .from("[data-hero-stamp]", { opacity: 0, scale: 0.85, rotate: -18, duration: 0.7 }, 0.6);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative pb-16 pt-10 sm:pb-24 sm:pt-14">
      <Container className="grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          <div data-hero-fade>
            <SectionLabel>{hero.eyebrow}</SectionLabel>
          </div>

          <h1 className="mt-6 font-display text-[clamp(2.5rem,5.4vw,4.4rem)] leading-[0.97]">
            {hero.title.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className={i === 2 ? "block italic text-brick" : "block"}>
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="lede mt-7 max-w-[27rem]">
            {hero.intro}
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <div data-hero-fade className="rule-hair mt-10 flex flex-wrap items-baseline gap-x-3 gap-y-1 pt-4">
            <span className="smallcaps text-ink/50">Open today</span>
            <span className="prices font-display text-[1.15rem]">{site.hours[0].time}</span>
            <span aria-hidden className="text-ink/30">
              ·
            </span>
            <span className="font-display text-[1.02rem] italic text-ink-soft">{site.tagline}</span>
          </div>
        </div>

        {/* The plate: a public-domain botanical engraving, mounted like a book plate. */}
        <div data-hero-plate className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
          <div className="frame-ornate bg-cream p-4 sm:p-5">
            <div className="border border-ink/20 px-3 py-4 sm:px-5 sm:py-6">
              <Plate
                name="hibiscus"
                bare
                caption={false}
                priority
                sizes="(max-width: 1024px) 80vw, 40vw"
                imgClassName="mx-auto max-h-[27rem] w-auto object-contain"
              />
              <p className="mt-4 text-center">
                <span className="smallcaps text-ink/55">Pl. I</span>
                <span className="mx-2 text-ink/30">·</span>
                <span className="font-display text-[0.9rem] italic">Hibiscus rosa-sinensis</span>
              </p>
            </div>
          </div>

          <div data-hero-stamp className="absolute -end-3 -top-7 sm:-end-6">
            <div className="grid size-24 place-items-center rounded-full border border-brick/60 bg-cream text-center sm:size-28">
              <div className="grid size-[4.6rem] place-items-center rounded-full border border-brick/35 sm:size-[5.4rem]">
                <span className="smallcaps text-[0.5rem] tracking-[0.2em] text-brick/80">Est.</span>
                <span className="prices font-display text-lg leading-none text-brick">2016</span>
                <span className="smallcaps text-[0.5rem] tracking-[0.18em] text-brick/70">Zamalek</span>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center font-display text-[1.05rem] italic text-ink-soft">
            the courtyard, open at eight
          </p>
        </div>
      </Container>
    </section>
  );
}
