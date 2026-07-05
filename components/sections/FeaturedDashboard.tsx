"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import { useInView } from "framer-motion";
import CountUp from "react-countup";
import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeUp } from "@/components/motion/FadeUp";
import { ChartSkeleton } from "@/components/ui/ChartSkeleton";
import { SITE } from "@/data/site";
import { skills } from "@/data/skills";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/* ── Dynamic chart imports (no SSR, load only when section in view) ─────── */
const SkillRadarChart = dynamic(
  () => import("@/components/charts/SkillRadarChart"),
  { ssr: false, loading: () => <ChartSkeleton /> }
);

const ProjectBarChart = dynamic(
  () => import("@/components/charts/ProjectBarChart"),
  { ssr: false, loading: () => <ChartSkeleton /> }
);

/* ── Data ────────────────────────────────────────────────────────────────── */
export const topSkills = skills
  .filter((s) => s.category === "backend" || s.category === "other")
  .sort((a, b) => b.proficiency - a.proficiency)
  .slice(0, 6);

const PROJECT_TAGS = [
  "Machine Learning",
  "Data Visualization",
  "EDA",
  "Classification",
  "Dashboard",
];

export const projectDomainData = PROJECT_TAGS.map((tag) => ({
  tag,
  count: projects.filter((p) => p.tags.includes(tag)).length,
}));

const ALL_STATS = [
  ...SITE.stats,
  { label: "Live Projects", value: `${projects.length}` },
];

const STAT_COLORS = ["#22e1ff", "#f59e0b", "#8b5cf6", "#10b981"];

function parseStat(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { end: 0, suffix: value };
  return { end: parseInt(match[1], 10), suffix: match[2] };
}

function StatCard({ stat, color }: { stat: { label: string; value: string }; color: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const { end, suffix } = parseStat(stat.value);

  return (
    <div ref={ref} className="glass rounded-xl p-5 text-center card-hover">
      <p
        className="text-3xl font-bold"
        style={{ color, textShadow: `0 0 20px ${color}44`, fontFamily: "var(--font-space-grotesk)" }}
      >
        {reduced || !inView ? (
          stat.value
        ) : (
          <CountUp end={end} duration={2.2} suffix={suffix} enableScrollSpy scrollSpyOnce />
        )}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
    </div>
  );
}

/* ── Section ─────────────────────────────────────────────────────────────── */
export default function FeaturedDashboard() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const chartsInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <SectionWrapper id="dashboard" className="relative">
      {/* Ambient glow */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-[radial-gradient(ellipse,rgba(245,158,11,0.04)_0%,transparent_70%)] pointer-events-none" />

      <FadeUp>
        <SectionHeading title="By the Numbers" subtitle="A snapshot of my technical journey" />
      </FadeUp>

      {/* Animated stat counters */}
      <div className="mb-10 grid grid-cols-2 gap-4 md:grid-cols-4">
        {ALL_STATS.map((stat, i) => (
          <FadeUp key={stat.label} delay={i * 0.08}>
            <StatCard stat={stat} color={STAT_COLORS[i % STAT_COLORS.length]} />
          </FadeUp>
        ))}
      </div>

      {/* Charts — lazy mounted */}
      <div ref={sectionRef} className="grid gap-6 md:grid-cols-2">
        <FadeUp delay={0.1}>
          <div className="glass rounded-2xl p-6">
            <p className="mb-5 text-sm font-bold text-foreground" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Top Skills by Proficiency
            </p>
            {chartsInView ? <SkillRadarChart data={topSkills} /> : <ChartSkeleton />}
          </div>
        </FadeUp>

        <FadeUp delay={0.2}>
          <div className="glass rounded-2xl p-6">
            <p className="mb-5 text-sm font-bold text-foreground" style={{ fontFamily: "var(--font-space-grotesk)" }}>
              Projects by Domain
            </p>
            {chartsInView ? <ProjectBarChart data={projectDomainData} /> : <ChartSkeleton />}
          </div>
        </FadeUp>
      </div>
    </SectionWrapper>
  );
}
