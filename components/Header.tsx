"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";

interface NavItem {
  readonly label: string;
  readonly href: string;
}

const navItems: readonly NavItem[] = [
  { label: "Offerings", href: "#expertise" },
  { label: "Service Tiers", href: "#tiers" },
  { label: "Concepts", href: "#concepts" },
  { label: "Approach", href: "#approach" },
  { label: "About", href: "#about" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 36;
      setScrolled((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`} id="site-header">
      <div className="header-inner shell">
        <Wordmark light />
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <Link href="#contact" className="header-cta" id="header-cta-btn">
            <span>Inquire</span>
            <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <button
            type="button"
            id="mobile-nav-toggle"
            className="mobile-menu-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-navigation" className="mobile-nav shell" aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>
              <span>{item.label}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          ))}
          <Link href="#contact" onClick={() => setOpen(false)} className="mobile-cta-link">
            <span>Start a conversation</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  );
}
