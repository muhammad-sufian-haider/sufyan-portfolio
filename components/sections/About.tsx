"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion/FadeUp";
import { SITE } from "@/data/site";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const STAT_COLORS = ["var(--primary)", "var(--chart-2)", "var(--chart-3)"];

/** Parse a stat value string like "4+" → { end: 4, suffix: "+" } */
function parseStat(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return { end: 0, suffix: value };
  return { end: parseInt(match[1], 10), suffix: match[2] };
}

function AnimatedStat({
  stat,
  color,
}: {
  stat: { label: string; value: string };
  color: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const { end, suffix } = parseStat(stat.value);

  return (
    <div ref={ref} className="glass rounded-xl p-4 text-center card-hover">
      <p className="text-2xl font-bold" style={{ color }}>
        {reduced || !inView ? (
          stat.value
        ) : (
          <CountUp end={end} duration={2} suffix={suffix} enableScrollSpy scrollSpyOnce />
        )}
      </p>
      <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
    </div>
  );
}

export default function About() {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id="about" className="relative">
      <FadeUp>
        <SectionHeading title="About Me" subtitle="Who I am & what I do" />
      </FadeUp>

      <div className="grid gap-14 md:grid-cols-2 md:items-center">
        {/* Profile photo — slide in from left */}
        <FadeUp delay={0.1}>
          <div className="flex justify-center md:justify-start">
            <div className="relative">
              {/* Glow ring */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-br from-primary to-secondary opacity-30 blur-sm" />
              <div className="relative h-72 w-72 overflow-hidden rounded-2xl border border-primary/25">
                <Image
                  src={SITE.avatar}
                  alt={`${SITE.name} profile photo`}
                  fill
                  sizes="288px"
                  className="object-cover"
                  priority
                />
              </div>
              {/* Floating badge */}
              <motion.div
                className="absolute -bottom-3 -right-3 glass rounded-xl px-3 py-2 border border-primary/20"
                animate={reduced ? {} : { y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="font-mono text-xs text-primary">Available ✓</p>
              </motion.div>
            </div>
          </div>
        </FadeUp>

        {/* Bio — slide in from right */}
        <FadeUp delay={0.2}>
          <div className="flex flex-col gap-5">
            <p className="text-muted-foreground leading-relaxed">{SITE.bio}</p>
            <p className="text-muted-foreground leading-relaxed">
              Currently pursuing my{" "}
              <span className="text-primary font-semibold">BS in Computer Science</span> at
              Government College University Hyderabad (2026–2030). I&apos;ve been sharpening my
              craft since 2024 through competitive hackathons and real-world ML projects.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether it&apos;s cleaning a messy dataset, training a classification model, or shipping
              a Streamlit dashboard — I care about translating raw numbers into clear,
              decision-ready insights.
            </p>

            {/* Animated stat counters */}
            <StaggerContainer className="mt-4 grid grid-cols-3 gap-4">
              {SITE.stats.map((stat, i) => (
                <StaggerItem key={stat.label} index={i}>
                  <AnimatedStat stat={stat} color={STAT_COLORS[i]} />
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </FadeUp>
      </div>
    </SectionWrapper>
  );
}
