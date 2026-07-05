"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Mail, MapPin } from "lucide-react";
import GalaxyStarfield from "@/components/three/GalaxyStarfield";
import { SITE } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/** Typewriter hook — cycles through an array of strings */
function useTypewriter(words: string[], speed = 60, pause = 1800) {
  const [display, setDisplay] = useState(words[0] ?? "");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(words[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const current = words[wordIdx];
    const delay = deleting ? speed / 2 : charIdx === current.length ? pause : speed;
    const t = setTimeout(() => {
      if (!deleting && charIdx < current.length) {
        setDisplay(current.slice(0, charIdx + 1));
        setCharIdx((c) => c + 1);
      } else if (!deleting && charIdx === current.length) {
        setDeleting(true);
      } else if (deleting && charIdx > 0) {
        setDisplay(current.slice(0, charIdx - 1));
        setCharIdx((c) => c - 1);
      } else {
        setDeleting(false);
        setWordIdx((w) => (w + 1) % words.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

const ROLES = ["Data Analyst", "ML Engineer", "Full-Stack Developer", "Streamlit Dashboard Builder"];

/** Simple fade-up item — uses explicit initial/animate instead of variants */
function HeroItem({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const reduced = useReducedMotion();
  const role = useTypewriter(reduced ? [] : ROLES);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-start justify-center overflow-hidden px-6 py-24 md:px-12 lg:px-24"
    >
      {/* 3D Galaxy Starfield (dark mode only, code-split) */}
      <GalaxyStarfield />
      {/* Light-mode fallback: subtle dot grid */}
      <div className="dot-grid absolute inset-0 pointer-events-none dark:hidden" />
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(47,143,255,0.06)_0%,transparent_70%)] pointer-events-none dark:hidden" />

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        {/* Greeting pill */}
        <HeroItem delay={reduced ? 0 : 0}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5">
            <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_6px_var(--primary)] animate-pulse" />
            <span className="font-mono text-xs text-primary tracking-widest uppercase">
              Available for opportunities
            </span>
          </div>
        </HeroItem>

        {/* Name */}
        <HeroItem delay={reduced ? 0 : 0.1}>
          <h1
            className="text-gradient-cyan text-6xl font-bold leading-[1.05] tracking-tight md:text-8xl"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            {SITE.name}
          </h1>
        </HeroItem>

        {/* Typewriter role */}
        <HeroItem delay={reduced ? 0 : 0.2}>
          <h2
            className="mt-4 text-xl font-semibold text-primary md:text-2xl"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            {">"} {reduced ? SITE.role : (role || SITE.role)}
            {!reduced && (
              <span className="ml-0.5 inline-block h-[1.1em] w-0.5 bg-primary align-middle animate-[blink_0.9s_step-end_infinite]" />
            )}
          </h2>
        </HeroItem>

        {/* Tagline */}
        <HeroItem delay={reduced ? 0 : 0.3}>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground leading-relaxed">{SITE.tagline}</p>
        </HeroItem>

        {/* Location */}
        <HeroItem delay={reduced ? 0 : 0.35}>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={13} className="text-primary" />
            {SITE.location}
          </p>
        </HeroItem>

        {/* CTAs */}
        <HeroItem delay={reduced ? 0 : 0.45}>
          <div className="mt-9 flex flex-wrap gap-4 rounded-2xl px-1 py-1">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-bold text-primary-foreground transition-all hover:shadow-[0_0_30px_rgba(34,225,255,0.4)] hover:scale-105"
            >
              View My Work
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-primary/30 px-7 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/60 hover:text-primary hover:bg-primary/5"
            >
              Contact Me
            </Link>
          </div>
        </HeroItem>

        {/* Social links */}
        <HeroItem delay={reduced ? 0 : 0.55}>
          <div className="mt-8 flex gap-6">
            {[
              { href: SITE.github, label: "GitHub" },
              { href: SITE.linkedin, label: "LinkedIn" },
            ].map((s) => (
              <Link
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-primary"
              >
                <ExternalLink size={13} />
                {s.label}
              </Link>
            ))}
            <Link
              href={`mailto:${SITE.email}`}
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition hover:text-primary"
            >
              <Mail size={13} />
              Email
            </Link>
          </div>
        </HeroItem>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent pointer-events-none" />
    </section>
  );
}
