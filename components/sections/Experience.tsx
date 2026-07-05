import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeUp } from "@/components/motion/FadeUp";
import { experiences } from "@/data/experience";

const TYPE_COLOR: Record<string, string> = {
  "full-time": "#22e1ff",
  freelance:   "#f59e0b",
  internship:  "#8b5cf6",
  "part-time": "#10b981",
  contract:    "#f43f5e",
};

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <FadeUp>
        <SectionHeading title="Experience" subtitle="My professional journey" />
      </FadeUp>

      <ol className="relative ml-3 border-l border-border">
        {experiences.map((exp, i) => (
          <li key={exp.id} className="mb-12 ml-8">
            {/* Timeline dot */}
            <span
              className="absolute -left-[9px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-background"
              style={{
                backgroundColor: TYPE_COLOR[exp.type] ?? "#22e1ff",
                boxShadow: `0 0 10px ${TYPE_COLOR[exp.type] ?? "#22e1ff"}88`,
              }}
            />

            {/* Card */}
            <FadeUp delay={i * 0.06}>
            <div className="glass rounded-xl p-6 card-hover">
              {/* Header row */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3
                    className="text-lg font-bold text-foreground"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {exp.role}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {exp.company} · {exp.location}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold font-mono"
                    style={{
                      backgroundColor: `${TYPE_COLOR[exp.type] ?? "#22e1ff"}18`,
                      color: TYPE_COLOR[exp.type] ?? "#22e1ff",
                      border: `1px solid ${TYPE_COLOR[exp.type] ?? "#22e1ff"}35`,
                    }}
                  >
                    {exp.type}
                  </span>
                  <time className="text-xs text-muted-foreground font-mono">
                    {exp.startDate} → {exp.endDate}
                  </time>
                </div>
              </div>

              {/* Bullets */}
              <ul className="mt-4 flex flex-col gap-2">
                {exp.bullets.map((bullet, i) => (
                  <li key={i} className="flex gap-2 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                    {bullet}
                  </li>
                ))}
              </ul>

              {/* Tech chips */}
              <div className="mt-5 flex flex-wrap gap-2">
                {exp.techStack.map((tech) => (
                  <span key={tech} className="tag-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
              </FadeUp>
          </li>
        ))}
      </ol>
    </SectionWrapper>
  );
}
