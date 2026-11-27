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
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#352744]/20">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-[13px] sm:text-[14px] uppercase tracking-[0.18em] text-[#334E41] font-semibold">
            {kicker}
          </p>
          {annotation && (
            <span
              style={{fontFamily: 'var(--font-note)'}}
              className="text-xl sm:text-2xl text-[#5E478C]"
            >
              — {annotation}
            </span>
          )}
        </div>
        <h2
          id={headingId}
          className="mt-2.5 font-serif text-[clamp(2.25rem,3.4vw,3.15rem)] leading-[1.08] font-semibold text-[#352744] text-balance"
        >
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-[clamp(1.0625rem,1.15vw,1.1875rem)] text-[#514064] max-w-xl leading-[1.72]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
