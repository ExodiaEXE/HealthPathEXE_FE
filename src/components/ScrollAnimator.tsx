"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/**
 * ScrollAnimator — "Page Flip" scroll effect
 *
 * Uses IntersectionObserver to reliably detect sections
 * and applies scroll-position-based transforms for a page-turning effect.
 */
export default function ScrollAnimator() {
  const pathname = usePathname();
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    // Cleanup previous
    cleanupRef.current?.();
    cleanupRef.current = null;

    // Respect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const findAndSetup = () => {
      const main = document.querySelector("main");
      if (!main) return false;

      const children = main.children;
      if (!children.length) return false;

      const sections = (Array.from(children) as HTMLElement[]).filter((el) => {
        const tagName = el.tagName.toLowerCase();
        if (tagName === "style" || tagName === "script") return false;
        if (el.classList.contains("scroll-ignore") || el.hasAttribute("data-scroll-ignore")) return false;
        
        // Exclude sticky elements so they retain their position: sticky styling
        const computedStyle = window.getComputedStyle(el);
        if (computedStyle.position === "sticky" || el.style.position === "sticky") return false;
        
        return true;
      });

      // Apply base styles
      sections.forEach((el, i) => {
        el.style.willChange = "transform, opacity, border-radius";
        el.style.transformOrigin = "center top";
        el.style.position = "relative";
        el.style.zIndex = String(i + 1);
        el.style.overflow = "hidden";
        el.style.backfaceVisibility = "hidden";
      });

      // Easing
      const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);

      let rafId: number | null = null;

      const animate = () => {
        const vh = window.innerHeight;

        for (let i = 0; i < sections.length; i++) {
          const s = sections[i];
          const rect = s.getBoundingClientRect();

          if (rect.top <= 0 && rect.bottom > 0) {
            // ── LEAVING: section scrolling off the top ──
            const ratio = Math.min(-rect.top / (rect.height * 0.4), 1);
            const scale = 1 - ratio * 0.07;
            const rotateX = ratio * 2;
            const radius = ratio * 32;
            const brightness = 1 - ratio * 0.15;

            s.style.transform =
              `perspective(1200px) rotateX(${rotateX}deg) scale(${scale})`;
            s.style.borderRadius = `${radius}px`;
            s.style.filter = `brightness(${brightness})`;
            s.style.opacity = "1";

          } else if (rect.top > 0 && rect.top < vh) {
            // ── ENTERING: section rising into view ──
            if (i === 0) {
              // First section: no enter anim
              s.style.transform = "none";
              s.style.borderRadius = "0";
              s.style.filter = "none";
              s.style.opacity = "1";
              continue;
            }

            const raw = Math.min((vh - rect.top) / (vh * 0.5), 1);
            const t = easeOut(raw);
            const scale = 0.93 + t * 0.07;
            const translateY = (1 - t) * 60;
            const radius = (1 - t) * 32;

            s.style.transform =
              `scale(${scale}) translateY(${translateY}px)`;
            s.style.borderRadius = `${radius}px`;
            s.style.filter = "none";
            s.style.opacity = String(Math.min(t * 1.6, 1));

          } else if (rect.bottom <= 0) {
            // ── FULLY PAST ──
            s.style.transform =
              "perspective(1200px) rotateX(2deg) scale(0.93)";
            s.style.borderRadius = "32px";
            s.style.filter = "brightness(0.85)";
            s.style.opacity = "1";

          } else {
            // ── BELOW VIEWPORT (not visible yet) ──
            if (i > 0) {
              s.style.transform = "scale(0.93) translateY(60px)";
              s.style.borderRadius = "32px";
              s.style.opacity = "0";
              s.style.filter = "none";
            }
          }
        }

        rafId = null;
      };

      const onScroll = () => {
        if (rafId === null) {
          rafId = requestAnimationFrame(animate);
        }
      };

      // Listen to both scroll and resize
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });

      // Run initial animation
      animate();

      const cleanup = () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (rafId !== null) cancelAnimationFrame(rafId);

        sections.forEach((el) => {
          el.style.willChange = "";
          el.style.transformOrigin = "";
          el.style.position = "";
          el.style.zIndex = "";
          el.style.overflow = "";
          el.style.backfaceVisibility = "";
          el.style.transform = "";
          el.style.borderRadius = "";
          el.style.filter = "";
          el.style.opacity = "";
        });
      };

      cleanupRef.current = cleanup;
      return true;
    };

    // Try immediately, and retry until <main> is found
    if (!findAndSetup()) {
      let attempts = 0;
      const maxAttempts = 15;
      const interval = setInterval(() => {
        attempts++;
        if (findAndSetup() || attempts >= maxAttempts) {
          clearInterval(interval);
        }
      }, 200);

      return () => {
        clearInterval(interval);
        cleanupRef.current?.();
        cleanupRef.current = null;
      };
    }

    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, [pathname]);

  return null;
}
