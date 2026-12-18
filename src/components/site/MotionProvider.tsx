"use client";

import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Runs once per page. Sets up smooth scrolling and the scroll reveals that
 * every [data-reveal] block on the page uses. Delete this file and the site
 * still works, it just stops animating.
 */
export function MotionProvider() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        gsap.set("[data-reveal]", { opacity: 1, clearProps: "clipPath,transform" });
        return;
      }

      const lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        const kind = el.dataset.reveal ?? "up";
        const delay = Number(el.dataset.delay ?? 0);

        if (kind === "mask") gsap.set(el, { opacity: 1 });

        const from =
          kind === "mask"
            ? { clipPath: "inset(0 0 100% 0)", y: 0, opacity: 1 }
            : kind === "scale"
              ? { scale: 1.14, opacity: 0 }
              : kind === "fade"
                ? { opacity: 0 }
                : { y: 34, opacity: 0 };

        const to =
          kind === "mask"
            ? { clipPath: "inset(0 0 0% 0)", duration: 1.15, ease: "power3.inOut" }
            : kind === "scale"
              ? { scale: 1, opacity: 1, duration: 1.2, ease: "power3.out" }
              : { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" };

        gsap.fromTo(el, from, {
          ...to,
          delay,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    },
    { dependencies: [pathname] },
  );

  return null;
}
