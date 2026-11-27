interface SectionHeadingProps {
  kicker: string;
  title: string;
  headingId: string;
  annotation?: string;
  subtitle?: string;
}

export function SectionHeading({
  kicker,
  title,
  headingId,
  annotation,
  subtitle,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1E1D24]/15">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs uppercase tracking-[0.2em] text-[#3D5A4C] font-semibold">
            {kicker}
          </p>
          {annotation && (
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="text-xl text-[#735BA3]"
            >
              — {annotation}
            </span>
          )}
        </div>
        <h2
          id={headingId}
          className="mt-2.5 font-serif text-4xl sm:text-5xl leading-[1.08] font-medium text-[#1E1D24] text-balance"
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-base text-[#4A4752] max-w-md leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
