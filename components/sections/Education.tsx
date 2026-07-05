import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { education } from "@/data/education";

export default function Education() {
  return (
    <SectionWrapper id="education">
      <SectionHeading title="Education" subtitle="Academic foundation" />

      <div className="flex flex-col gap-6">
        {education.map((edu) => (
          <div key={edu.id} className="glass rounded-2xl p-7 card-hover">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3
                  className="text-xl font-bold text-foreground"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {edu.field}
                </h3>
                <p className="mt-1 text-sm font-semibold text-primary">{edu.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {edu.institution} · {edu.location}
                </p>
              </div>
              <div className="text-right">
                <span className="inline-block rounded-full border border-[rgba(245,158,11,0.3)] bg-[rgba(245,158,11,0.08)] px-3 py-1 text-xs font-mono text-[#f59e0b]">
                  {edu.startDate} → {edu.endDate}
                </span>
              </div>
            </div>

            {edu.description && (
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{edu.description}</p>
            )}

            {/* Honors */}
            {edu.honors && edu.honors.length > 0 && (
              <div className="mt-5">
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-[#f59e0b]">
                  Achievements & Certifications
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.honors.map((h) => (
                    <span key={h} className="tag-chip tag-amber">
                      🏆 {h}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
