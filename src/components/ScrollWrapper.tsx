"use client";

import { useRef, useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";

/**
 * ScrollWrapper — "Page Flip" scroll effect wrapper
 *
 * Wraps content and applies scroll-linked transforms to all
 * direct children of the first <main> found inside.
 * Sections scale down + tilt as they scroll past (like turning a page),
 * and new sections glide in from below.
 */
export default function ScrollWrapper({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Check reduced motion setting but bypass for testing if true
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      console.warn("[ScrollAnimator] prefers-reduced-motion is true. Overriding for testing.");
    }

    let cleanupCurrent: (() => void) | null = null;

    const findAndSetup = () => {
      const wrapper = wrapperRef.current;
      if (!wrapper) return false;

      const main = wrapper.querySelector("main");
      if (!main) return false;

      const sections = (Array.from(main.children) as HTMLElement[]).filter((el) => {
        const tagName = el.tagName.toLowerCase();
        if (tagName === "style" || tagName === "script") return false;
        if (el.classList.contains("scroll-ignore") || el.hasAttribute("data-scroll-ignore")) return false;
        
        // Exclude sticky elements so they retain their position: sticky styling
        const computedStyle = window.getComputedStyle(el);
        if (computedStyle.position === "sticky" || el.style.position === "sticky") return false;
        
        return true;
      });
      if (!sections.length) return false;

      // Apply base styles
      sections.forEach((el, i) => {
        el.style.willChange = "transform, opacity, border-radius";
        el.style.transformOrigin = "center top";
        el.style.position = "relative";
        el.style.zIndex = String(i + 1);
        el.style.overflow = "hidden";
        el.style.backfaceVisibility = "hidden";
        el.style.transition = "none";
      });

      const easeOut = (x: number) => 1 - Math.pow(1 - x, 3);
      let rafId: number | null = null;

      const animate = () => {
        const vh = window.innerHeight;

        for (let i = 0; i < sections.length; i++) {
          const s = sections[i];
          const rect = s.getBoundingClientRect();

          if (rect.top <= 0 && rect.bottom > 0) {
            // ── LEAVING ──
            // Chỉ bắt đầu thu nhỏ khi phần còn hiển thị của section <= 30% màn hình
            const threshold = vh * 0.4;
            let ratio = 0;
            if (rect.bottom < threshold) {
              ratio = Math.min((threshold - rect.bottom) / threshold, 1);
            }

            const scale = 1 - ratio * 0.07;
            const rotateX = ratio * 2;
            const radius = ratio * 32;
            const brightness = 1 - ratio * 0.15;

            s.style.transform = `perspective(1200px) rotateX(${rotateX}deg) scale(${scale})`;
            s.style.borderRadius = `${radius}px`;
            s.style.filter = `brightness(${brightness})`;
            s.style.opacity = "1";

          } else if (rect.top > 0 && rect.top < vh) {
            // ── ENTERING ──
            if (i === 0) {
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

            s.style.transform = `scale(${scale}) translateY(${translateY}px)`;
            s.style.borderRadius = `${radius}px`;
            s.style.filter = "none";
            s.style.opacity = String(Math.min(t * 1.6, 1));

          } else if (rect.bottom <= 0) {
            // ── FULLY PAST ──
            s.style.transform = "perspective(1200px) rotateX(2deg) scale(0.93)";
            s.style.borderRadius = "32px";
            s.style.filter = "brightness(0.85)";
            s.style.opacity = "1";

          } else {
            // ── BELOW VIEWPORT ──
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

      window.addEventListener("scroll", onScroll, { passive: true, capture: true });
      window.addEventListener("resize", onScroll, { passive: true, capture: true });

      console.log(`[ScrollAnimator] Successfully attached to ${sections.length} sections on path: ${pathname}`);
      animate();

      cleanupCurrent = () => {
        window.removeEventListener("scroll", onScroll, { capture: true });
        window.removeEventListener("resize", onScroll, { capture: true });
        if (rafId !== null) cancelAnimationFrame(rafId);

        sections.forEach((el) => {
          el.style.willChange = "";
          el.style.transformOrigin = "";
          el.style.position = "";
          el.style.zIndex = "";
          el.style.overflow = "";
          el.style.backfaceVisibility = "";
          el.style.transition = "";
          el.style.transform = "";
          el.style.borderRadius = "";
          el.style.filter = "";
          el.style.opacity = "";
        });
      };

      return true;
    };

    // Retry finding the elements every 200ms up to 10 times, but start after a delay to avoid hydration mismatch
    let attempts = 0;
    let interval: NodeJS.Timeout;

    const startSetup = () => {
      if (!findAndSetup()) {
        interval = setInterval(() => {
          attempts++;
          if (findAndSetup() || attempts >= 10) {
            clearInterval(interval);
          }
        }, 200);
      }
    };

    // Wait 300ms for React 19 hydration to complete before mutating styles
    const initTimer = setTimeout(startSetup, 300);

    return () => {
      clearTimeout(initTimer);
      if (interval) clearInterval(interval);
      cleanupCurrent?.();
    };
  }, [pathname]);

  return <div ref={wrapperRef}>{children}</div>;
}
