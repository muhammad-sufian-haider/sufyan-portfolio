"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export default function NotFound() {
  const reduced = useReducedMotion();

  return (
    <div className="min-h-screen bg-[#07091a] flex flex-col items-center justify-center px-6 text-center">
      {/* Dot grid */}
      <div className="dot-grid absolute inset-0 pointer-events-none opacity-50" />

      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[radial-gradient(ellipse,rgba(0,212,255,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center gap-6">
        {/* Glitch 404 */}
        <motion.div
          animate={reduced ? {} : {
            x: [0, -2, 2, -1, 1, 0],
            filter: [
              "hue-rotate(0deg)",
              "hue-rotate(30deg)",
              "hue-rotate(-30deg)",
              "hue-rotate(0deg)",
            ],
          }}
          transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 3 }}
        >
          <h1
            className="text-gradient-cyan text-[10rem] font-bold leading-none tracking-tight md:text-[14rem]"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            404
          </h1>
        </motion.div>

        <div className="glass rounded-2xl px-6 py-3 border border-[rgba(0,212,255,0.15)]">
          <p className="font-mono text-sm text-[#00d4ff]">
            <span className="text-[#f59e0b]">error:</span> page not found
          </p>
        </div>

        <p className="max-w-md text-[#6b7c9e] leading-relaxed">
          Looks like this route doesn&apos;t exist in the dataset. Maybe it was deleted,
          moved, or never existed.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#00d4ff] px-7 py-3 text-sm font-bold text-[#07091a] transition-all hover:shadow-[0_0_30px_rgba(0,212,255,0.4)] hover:scale-105"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
