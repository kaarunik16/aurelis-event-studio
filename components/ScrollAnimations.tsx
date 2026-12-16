"use client";

import { useEffect, useRef } from "react";

const REVEAL_SELECTOR = ".reveal, .reveal-left, .reveal-right, .reveal-scale";

export function ScrollAnimations() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      elements.forEach((el) => el.classList.add("revealed"));
      return;
    }

    // Trigger each reveal once cleanly when it enters the viewport
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((el) => observer.observe(el));

    // GPU-composited scroll progress (scaleX) & restrained hero parallax (translate3d)
    const heroContainer = document.querySelector<HTMLElement>(".hero-image-container");
    let scrollRafId = 0;

    const applyScrollTransforms = () => {
      scrollRafId = 0;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${ratio})`;
      }

      if (heroContainer) {
        const heroHeight = heroContainer.parentElement?.offsetHeight ?? 900;
        if (scrollTop <= heroHeight) {
          const translateY = Math.round(scrollTop * 0.18 * 100) / 100;
          heroContainer.style.transform = `translate3d(0, ${translateY}px, 0)`;
        }
      }
    };

    const handleScroll = () => {
      if (scrollRafId !== 0) return;
      scrollRafId = window.requestAnimationFrame(applyScrollTransforms);
    };

    // GPU-composited cursor glow on fine-pointer devices only
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let pointerRafId = 0;
    let nextX = -999;
    let nextY = -999;

    const applyCursorTransform = () => {
      pointerRafId = 0;
      if (!cursorRef.current) return;
      cursorRef.current.style.transform = `translate3d(${nextX}px, ${nextY}px, 0)`;
      if (!cursorRef.current.classList.contains("active")) {
        cursorRef.current.classList.add("active");
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!finePointer) return;
      nextX = e.clientX;
      nextY = e.clientY;
      if (pointerRafId !== 0) return;
      pointerRafId = window.requestAnimationFrame(applyCursorTransform);
    };

    applyScrollTransforms();
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (finePointer) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    return () => {
      observer.disconnect();
      if (scrollRafId !== 0) window.cancelAnimationFrame(scrollRafId);
      if (pointerRafId !== 0) window.cancelAnimationFrame(pointerRafId);
      window.removeEventListener("scroll", handleScroll);
      if (finePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
      }
    };
  }, []);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div ref={cursorRef} className="cursor-glow" aria-hidden="true" />
    </>
  );
}
