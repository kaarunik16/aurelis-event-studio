"use client";

import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [loaded, setLoaded] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    // Wait a moment for visual impact, then dismiss
    const timer = setTimeout(() => setLoaded(true), 1400);
    const hideTimer = setTimeout(() => setHidden(true), 2000);
    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  return (
    <div className={`loading-screen ${loaded ? "loaded" : ""}`}>
      <span className="loading-logo">Aurelis</span>
      <div className="loading-bar-track">
        <div className="loading-bar" />
      </div>
    </div>
  );
}
