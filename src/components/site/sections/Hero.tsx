"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ArrowDownRight } from "lucide-react";
import { hero, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Stamp } from "@/components/ui/Stamp";
import { Art } from "@/components/art/Art";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-line]", { yPercent: 115, duration: 1, stagger: 0.09 })
        .from("[data-hero-fade]", { y: 20, opacity: 0, duration: 0.7, stagger: 0.1 }, "-=0.6")
        .from("[data-hero-photo]", { yPercent: 8, opacity: 0, duration: 1.1, ease: "back.out(1.2)" }, 0.1)
        .from("[data-hero-prop]", { scale: 0.4, opacity: 0, rotate: -12, duration: 0.8, stagger: 0.07, ease: "back.out(1.7)" }, 0.5)
        .from("[data-hero-stamp]", { scale: 0.4, rotate: -40, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, 0.9);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden pb-16 pt-6 sm:pb-24 sm:pt-10">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 -top-40 size-[32rem] rounded-full bg-butter/70 blur-[90px]"
      />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12">
        <div>
          <p data-hero-fade className="eyebrow inline-block rounded-full border-[3px] border-ink bg-marigold px-4 py-1.5">
            {hero.eyebrow}
          </p>

          <h1 className="mt-6 text-[clamp(2.7rem,5.2vw,4.6rem)] leading-[0.9]">
            {hero.title.map((line) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <span data-hero-line className="block">
                  {line}
                </span>
              </span>
            ))}
          </h1>

          <p data-hero-fade className="mt-7 max-w-md text-base font-semibold leading-relaxed text-ink-soft">
            {hero.intro}
          </p>

          <div data-hero-fade className="mt-9 flex flex-wrap items-center gap-4">
            <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
            <Button href={hero.secondaryCta.href} variant="outline">
              {hero.secondaryCta.label}
            </Button>
          </div>

          <div
            data-hero-fade
            className="mt-10 flex items-center gap-3 rounded-full border-[3px] border-ink bg-cream px-5 py-3 text-sm font-bold sm:w-fit"
          >
            <ArrowDownRight className="size-4 text-terracotta" />
            <p>
              Open today <span className="text-terracotta">{site.hours[0].time}</span> · {site.tagline}
            </p>
          </div>
        </div>

        {/* The illustrated window: everything here is drawn in src/components/art */}
        <div className="relative">
          <div
            data-hero-photo
            className="relative aspect-4/5 overflow-hidden rounded-[2.5rem] border-4 border-ink bg-sky shadow-[10px_10px_0_0_var(--color-ink)]"
          >
            <span data-hero-prop className="absolute start-5 top-5 w-20 animate-wobble sm:w-24"><Art name="sun" className="w-full" /></span>
            <Art name="sparkle" className="absolute end-8 top-8 w-9" />
            <span data-hero-prop className="absolute left-1/2 top-[14%] w-[74%] -translate-x-1/2"><Art name="shop" className="w-full" /></span>
            <span data-hero-prop className="absolute bottom-[18%] start-2 w-24 sm:w-28"><Art name="plant" className="w-full" /></span>
            <span data-hero-prop className="absolute bottom-[17%] end-3 w-20 sm:w-24"><Art name="cat" className="w-full" /></span>
            <span data-hero-prop className="absolute bottom-[24%] left-[40%] w-20 rotate-6 sm:w-24"><Art name="cup" className="w-full" /></span>
            <Art name="sparkle" className="absolute end-6 top-[46%] w-7" />

            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[16%] border-t-4 border-ink bg-moss" />
          </div>

          <div data-hero-stamp className="absolute -end-4 -top-6 sm:-end-7">
            <Stamp {...site.stamp} className="rotate-12" />
          </div>

          <p className="absolute -bottom-12 end-2 font-script text-3xl text-terracotta">see you inside!</p>
        </div>
      </Container>
    </section>
  );
}
