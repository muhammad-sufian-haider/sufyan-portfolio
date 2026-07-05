"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeUp } from "@/components/motion/FadeUp";
import { skills } from "@/data/skills";
import type { Skill } from "@/types";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const CATEGORY_CONFIG: Record<Skill["category"], { label: string; color: string; glow: string }> = {
  backend:  { label: "Python & Data Ecosystem", color: "#22e1ff", glow: "rgba(34,225,255,0.15)" },
  other:    { label: "Machine Learning",          color: "#8b5cf6", glow: "rgba(139,92,246,0.15)" },
  frontend: { label: "Dashboards & Frontend",     color: "#f59e0b", glow: "rgba(245,158,11,0.15)" },
  tools:    { label: "Tools & Workflow",           color: "#10b981", glow: "rgba(16,185,129,0.15)" },
  devops:   { label: "DevOps",                    color: "#f43f5e", glow: "rgba(244,63,94,0.15)" },
};

const CATEGORIES: Skill["category"][] = ["backend", "other", "frontend", "tools"];

function AnimatedBar({ proficiency, color, delay = 0 }: { proficiency: number; color: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const reduced = useReducedMotion();

  return (
    <div ref={ref} className="mt-3 h-1 w-full rounded-full bg-muted">
      <motion.div
        className="h-1 rounded-full"
        initial={{ width: 0 }}
        animate={inView || reduced ? { width: `${proficiency}%` } : { width: 0 }}
        transition={reduced ? { duration: 0 } : { duration: 0.9, ease: "easeOut", delay }}
        style={{
          background: `linear-gradient(90deg, ${color}88, ${color})`,
          boxShadow: `0 0 6px ${color}66`,
        }}
      />
    </div>
  );
}

export default function Skills() {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id="skills">
      <FadeUp>
        <SectionHeading title="Skills & Technologies" subtitle="My core technical toolkit" />
      </FadeUp>

      <div className="flex flex-col gap-14">
        {CATEGORIES.map((cat, catIdx) => {
          const cfg = CATEGORY_CONFIG[cat];
          const group = skills.filter((s) => s.category === cat);
          if (!group.length) return null;

          return (
            <FadeUp key={cat} delay={catIdx * 0.08}>
              <div>
                {/* Category label */}
                <div className="mb-5 flex items-center gap-3">
                  <span
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: cfg.color, boxShadow: `0 0 8px ${cfg.color}` }}
                  />
                  <h3 className="text-xs font-bold uppercase tracking-widest" style={{ color: cfg.color }}>
                    {cfg.label}
                  </h3>
                </div>

                {/* Skills grid */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                  {group.map((skill, i) => (
                    <motion.div
                      key={skill.name}
                      className="glass rounded-xl p-4 cursor-default"
                      style={{ ["--glow" as string]: cfg.glow }}
                      whileHover={reduced ? {} : {
                        y: -3,
                        boxShadow: `0 12px 30px ${cfg.color}22`,
                        borderColor: `${cfg.color}44`,
                        transition: { duration: 0.18 },
                      }}
                    >
                      <p className="text-sm font-semibold text-foreground">{skill.name}</p>
                      <AnimatedBar proficiency={skill.proficiency} color={cfg.color} delay={i * 0.04} />
                      <p className="mt-1.5 text-right text-[10px] font-mono" style={{ color: cfg.color }}>
                        {skill.proficiency}%
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeUp>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
