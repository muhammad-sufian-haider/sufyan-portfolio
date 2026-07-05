"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/useReducedMotion";

interface FadeUpProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  /** How far to travel upward before appearing (px). Default 28. */
  distance?: number;
}

/**
 * Scroll-triggered fade-up wrapper.
 * Automatically disabled when prefers-reduced-motion is set.
 */
export function FadeUp({
  children,
  delay = 0,
  className,
  distance = 28,
}: FadeUpProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}

/** Staggered container — wraps children that will each fade up with a delay offset */
export function StaggerContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;
  return <div className={className}>{children}</div>;
}

/** Single stagger child — use inside StaggerContainer, pass index as delay multiplier */
export function StaggerItem({
  children,
  className,
  index = 0,
  distance = 24,
}: {
  children: React.ReactNode;
  className?: string;
  index?: number;
  distance?: number;
}) {
  const reduced = useReducedMotion();

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.08 }}
    >
      {children}
    </motion.div>
  );
}
