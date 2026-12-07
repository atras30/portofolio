"use client";

import { useEffect } from "react";
import Lenis from "lenis";

const NAV_OFFSET = -72;

// Smooth wheel scrolling (Lenis) plus smooth in-page anchor jumps. Both fall back to native behaviour.
export function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduceMotion ? null : new Lenis({ lerp: 0.085, smoothWheel: true });

    let frame = 0;
    const loop = (time: number) => {
      lenis?.raf(time);
      frame = requestAnimationFrame(loop);
    };
    if (lenis) frame = requestAnimationFrame(loop);

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (!(e.target instanceof Element)) return;
      const link = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const hash = link?.getAttribute("href") ?? "";
      if (hash.length < 2) return;

      const toTop = hash === "#top";
      const target = toTop ? null : document.getElementById(hash.slice(1));
      if (!toTop && !target) return;

      e.preventDefault();
      if (lenis) {
        lenis.scrollTo(target ?? 0, { offset: NAV_OFFSET, duration: 1.4 });
      } else if (target) {
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      } else {
        scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }
    };
    document.addEventListener("click", onClick);

    return () => {
      document.removeEventListener("click", onClick);
      cancelAnimationFrame(frame);
      lenis?.destroy();
    };
  }, []);

  return null;
}
