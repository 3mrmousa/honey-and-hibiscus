"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { hero, site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge, Bean, Dots, Photo } from "@/components/art/Photos";

gsap.registerPlugin(useGSAP);

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-hero-line]", { yPercent: 115, duration: 0.9, stagger: 0.07 })
        .from("[data-hero-fade]", { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 }, "-=0.6")
        .from("[data-hero-photo]", { opacity: 0, scale: 0.94, duration: 1.1 }, 0.1)
        .from("[data-hero-badge]", { opacity: 0, scale: 0.7, rotate: -25, duration: 0.6 }, 0.55);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden pb-14 pt-6 sm:pb-20 sm:pt-10">
      <Dots className="absolute -left-10 top-24 hidden size-40 text-brown/25 lg:block" />
      <Bean className="absolute left-[46%] top-[6%] hidden w-5 rotate-[30deg] text-rust/60 lg:block" />
      <Bean className="absolute bottom-[18%] left-[42%] hidden w-6 rotate-[-18deg] text-clay lg:block" />

      <Container>
        <div className="relative lg:min-h-[38rem]">
          {/* the words */}
          <div className="relative z-10 lg:max-w-[58rem] lg:pb-6">
            <p data-hero-fade className="eyebrow flex items-center gap-3 text-rust">
              <span aria-hidden className="size-2 rounded-full bg-rust" />
              {hero.eyebrow}
            </p>

            <h1 className="display-tight mt-5 text-[clamp(3rem,7.8vw,6.6rem)] text-brown">
              {hero.title.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.04em]">
                  <span data-hero-line className={i === 1 ? "block text-rust" : "block"}>
                    {line}
                  </span>
                </span>
              ))}
            </h1>

            <p data-hero-fade className="mt-6 max-w-[26rem] text-[1.05rem] leading-relaxed text-brown-soft">
              {hero.intro}
            </p>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-3">
              <Button href={hero.primaryCta.href}>{hero.primaryCta.label}</Button>
              <Button href={hero.secondaryCta.href} variant="outline">
                {hero.secondaryCta.label}
              </Button>
            </div>

            <div data-hero-fade className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.85rem] text-brown-soft">
              <span className="flex items-center gap-2">
                <span className="eyebrow text-brown-mute">Open</span>
                <span className="prices font-semibold text-brown">{site.hours[0].time}</span>
              </span>
              <span className="hidden h-3 w-px bg-brown/25 sm:block" />
              <span>{site.tagline}</span>
            </div>
          </div>

          {/* the cup */}
          <div data-hero-photo className="relative z-20 mx-auto mt-10 w-full max-w-[30rem] lg:absolute lg:right-0 lg:top-2 lg:mt-0 lg:w-[38%] lg:max-w-[26rem]">
            <div className="relative">
              <Photo
                name="heroCup"
                shape="blob-a"
                priority
                sizes="(max-width: 1024px) 88vw, 44vw"
                className="aspect-[4/5] w-full"
              />
              <div className="absolute -left-6 top-8 hidden sm:block">
                <div className="rotate-[-8deg] rounded-2xl bg-shell px-4 py-3 shadow-[0_14px_30px_rgba(61,29,16,0.14)]">
                  <p className="eyebrow text-brown-mute">House</p>
                  <p className="display text-[1.1rem] leading-none text-brown">Hibiscus cold brew</p>
                  <p className="mt-1 chip">EGP 95</p>
                </div>
              </div>
              <div data-hero-badge className="absolute -bottom-4 -right-2 sm:-right-6">
                <Badge className="size-24 rotate-[8deg] sm:size-28">Order now</Badge>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
