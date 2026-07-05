import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  if (!testimonials.length) {
    return null; // Hidden until real testimonials are added
  }

  return (
    <SectionWrapper id="testimonials">
      <SectionHeading title="Testimonials" subtitle="What people say about working with me" />
      <div className="grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.id} className="rounded-xl border p-6">
            <p className="text-sm text-gray-600">&quot;{t.quote}&quot;</p>
            <div className="mt-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gray-200" />
              <div>
                <p className="text-sm font-semibold">{t.name}</p>
                <p className="text-xs text-gray-400">
                  {t.role}, {t.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
