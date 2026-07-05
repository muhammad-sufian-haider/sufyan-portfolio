"use client";

import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const GalaxyCanvas = dynamic(() => import("./GalaxyCanvas"), {
  ssr: false,
  loading: () => null,
});

/**
 * GalaxyStarfield — dynamically-loaded 3D starfield wrapper.
 *
 * - Code-splits the entire three.js bundle (only loads on homepage hero)
 * - SSR-safe (ssr: false prevents hydration mismatches)
 * - Hidden in light mode (starfield is inherently a dark-theme visual)
 * - Renders transparent while the 3D module is loading
 */
export default function GalaxyStarfield() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Don't render in light mode or before mount (avoid flash)
  if (!mounted || resolvedTheme === "light") {
    return null;
  }

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <GalaxyCanvas />
    </div>
  );
}
