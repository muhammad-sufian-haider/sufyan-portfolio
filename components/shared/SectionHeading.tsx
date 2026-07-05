interface SectionHeadingProps {
  title: string;
  subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-14">
      <div className="flex items-center gap-3 mb-3">
        <span className="h-px flex-1 max-w-[40px] bg-primary opacity-60" />
        <span className="font-mono text-xs uppercase tracking-widest text-primary">
          {subtitle}
        </span>
      </div>
      <h2
        className="text-4xl font-bold text-foreground md:text-5xl"
        style={{ fontFamily: "var(--font-space-grotesk)" }}
      >
        {title}
      </h2>
    </div>
  );
}
