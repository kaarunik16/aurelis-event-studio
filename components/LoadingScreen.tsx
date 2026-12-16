"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";

export function LoadingScreen() {
  const [loaded, setLoaded] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setHidden(true);
      return;
    }

    const fadeTimer = window.setTimeout(() => setLoaded(true), 480);
    const hideTimer = window.setTimeout(() => setHidden(true), 920);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`loading-screen${loaded ? " loaded" : ""}`} aria-hidden="true">
      <span className="loading-logo">{siteConfig.shortName}</span>
      <div className="loading-bar-track">
        <div className="loading-bar" />
      </div>
    </div>
  );
}
