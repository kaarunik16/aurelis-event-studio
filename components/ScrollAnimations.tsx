"use client";

import { useEffect, useRef } from "react";

export function ScrollAnimations() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ─── SCROLL-DRIVEN REVEAL ANIMATIONS ───
    const revealClasses = [".reveal", ".reveal-left", ".reveal-right", ".reveal-scale"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    revealClasses.forEach((cls) => {
      document.querySelectorAll(cls).forEach((el) => observer.observe(el));
    });

    // ─── SCROLL PROGRESS BAR ───
    const updateProgress = () => {
      if (!progressRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressRef.current.style.width = `${percent}%`;
    };

    // ─── CURSOR GLOW (DESKTOP ONLY) ───
    const isMobile = window.matchMedia("(max-width: 700px)").matches;
    const handleMouseMove = (e: MouseEvent) => {
      if (!cursorRef.current || isMobile) return;
      cursorRef.current.style.left = `${e.clientX}px`;
      cursorRef.current.style.top = `${e.clientY}px`;
      if (!cursorRef.current.classList.contains("active")) {
        cursorRef.current.classList.add("active");
      }
    };

    // ─── PARALLAX FOR HERO IMAGE ───
    const heroContainer = document.querySelector(".hero-image-container") as HTMLElement;
    const handleParallax = () => {
      if (!heroContainer) return;
      const scrollY = window.scrollY;
      const heroHeight = heroContainer.parentElement?.offsetHeight || 900;
      if (scrollY < heroHeight) {
        const translateY = scrollY * 0.3;
        heroContainer.style.transform = `translateY(${translateY}px) scale(1.02)`;
      }
    };

    const handleScroll = () => {
      updateProgress();
      handleParallax();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    updateProgress();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <>
      <div ref={progressRef} className="scroll-progress" />
      <div ref={cursorRef} className="cursor-glow" />
    </>
  );
}
