"use client";

import Image from "next/image";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowDownRight } from "lucide-react";
import { hero, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Stamp } from "@/components/ui/Stamp";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-line]", { yPercent: 115, duration: 1.1, stagger: 0.1 })
        .from("[data-hero-fade]", { y: 24, opacity: 0, duration: 0.8, stagger: 0.12 }, "-=0.7")
        .from("[data-hero-photo]", { clipPath: "inset(0 0 100% 0)", duration: 1.3, ease: "power3.inOut" }, 0.15)
        .from("[data-hero-detail]", { scale: 0.86, opacity: 0, duration: 1, ease: "back.out(1.4)" }, 0.85)
        .from("[data-hero-stamp]", { scale: 0.4, rotate: -40, opacity: 0, duration: 0.9, ease: "back.out(1.7)" }, 1);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden pb-16 pt-8 sm:pb-24 sm:pt-12">
      {/* soft sun wash behind the headline */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 size-[38rem] rounded-full bg-marigold/20 blur-[120px]"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-12">
        <div>
          <p data-hero-fade className="eyebrow text-terracotta">
            {hero.eyebrow}
          </p>

          <h1 className="mt-6 text-[clamp(2.6rem,4.9vw,4.35rem)] leading-[0.92]">
            {hero.title.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span data-hero-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-7 max-w-md text-base leading-relaxed text-ink-soft">
            {hero.intro}
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-3">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <div data-hero-fade className="mt-10 flex items-center gap-4 border-t border-ink/10 pt-5 text-sm text-ink-soft">
            <ArrowDownRight className="size-4 text-terracotta" />
            <p>
              Open today <span className="text-ink">{site.hours[0].time}</span> · {site.tagline}
            </p>
          </div>
        </div>

        <div className="relative">
          <div data-hero-photo className="relative aspect-4/5 overflow-hidden rounded-[2rem] bg-blush">
            <Image
              src={hero.image.src}
              alt={hero.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 92vw, 46vw"
              className="object-cover"
            />
          </div>

          <div
            data-hero-detail
            className="absolute -bottom-8 -left-4 w-32 overflow-hidden rounded-2xl border-4 border-paper sm:-left-8 sm:w-44"
          >
            <div className="relative aspect-square">
              <Image src={hero.detail.src} alt={hero.detail.alt} fill sizes="180px" className="object-cover" />
            </div>
          </div>

          <div data-hero-stamp className="absolute -right-2 -top-6 sm:-right-6">
            <Stamp {...site.stamp} className="rotate-12" />
          </div>

          <p className="absolute -bottom-14 right-0 font-script text-2xl text-terracotta/90 sm:-bottom-12">
            the good corner
          </p>
        </div>
      </Container>
    </section>
  );
}
