"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeUp } from "@/components/motion/FadeUp";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const ACCENT_CYCLE = ["#22e1ff", "#f59e0b", "#8b5cf6", "#10b981", "#f43f5e"];

export default function Projects() {
  const reduced = useReducedMotion();

  return (
    <SectionWrapper id="projects">
      <FadeUp>
        <SectionHeading title="Projects" subtitle="Real apps — live on the internet" />
      </FadeUp>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => {
          const accent = ACCENT_CYCLE[i % ACCENT_CYCLE.length];
          return (
            <motion.div
              key={project.slug}
              className="glass rounded-2xl overflow-hidden flex flex-col cursor-pointer"
              initial={reduced ? {} : { opacity: 0, y: 32 }}
              whileInView={reduced ? {} : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, ease: "easeOut", delay: reduced ? 0 : i * 0.07 }}
              whileHover={
                reduced
                  ? {}
                  : {
                      y: -6,
                      boxShadow: `0 24px 60px ${accent}22`,
                      borderColor: `${accent}55`,
                      transition: { duration: 0.22 },
                    }
              }
              style={{ border: "1px solid color-mix(in srgb, var(--primary) 12%, transparent)" }}
            >
              {/* Top accent bar */}
              <div
                className="h-1 w-full flex-shrink-0"
                style={{ background: `linear-gradient(90deg, ${accent}44, ${accent})` }}
              />

              <div className="flex flex-col flex-1 p-6">
                {/* Tags */}
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                  {project.featured && (
                    <span className="tag-chip tag-amber">Featured</span>
                  )}
                </div>

                {/* Title */}
                <h3
                  className="text-base font-bold text-foreground leading-snug"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {project.title}
                </h3>

                {/* Summary */}
                <p className="mt-2 flex-1 text-sm text-muted-foreground leading-relaxed">
                  {project.summary}
                </p>

                {/* Tech stack */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-mono text-muted-foreground border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-mono text-muted-foreground border border-border">
                      +{project.techStack.length - 4} more
                    </span>
                  )}
                </div>

                {/* Links */}
                <div className="mt-5 flex gap-3 border-t border-border pt-4">
                  {project.liveUrl && (
                    <Link
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold transition-colors hover:opacity-80"
                      style={{ color: accent }}
                    >
                      <ExternalLink size={12} /> Live Demo
                    </Link>
                  )}
                  {project.githubUrl && (
                    <Link
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ExternalLink size={12} /> GitHub
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
