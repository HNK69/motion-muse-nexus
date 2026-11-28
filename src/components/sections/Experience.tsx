import { Section, SectionLabel } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { EXPERIENCE } from "@/data/site";

export function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <SectionLabel index="05">Experience &amp; Worked With</SectionLabel>
      </Reveal>

      {/* Compact 2-Column Experience & Collaborations Grid */}
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {EXPERIENCE.map((item, i) => (
          <Reveal key={item.id} delay={(i % 2) * 0.04}>
            <div className="group relative flex h-full flex-col justify-between rounded-xl border border-hairline bg-card/40 p-4 transition-all duration-300 hover:border-primary/50 hover:bg-card/75 sm:p-5">
              <div className="flex items-start gap-4">
                {/* Compact Brand Logo Badge */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-hairline bg-secondary/60 p-2 shadow-inner transition-transform duration-300 group-hover:scale-105 group-hover:border-primary/40">
                  {item.logo ? (
                    <img
                      src={item.logo}
                      alt={`${item.company} logo`}
                      className="max-h-full max-w-full object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <span className="font-display text-sm font-bold tracking-wider text-primary">
                      {item.company.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </div>

                {/* Role, Company & Period */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <h3 className="display text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-xl">
                      {item.company}
                    </h3>
                    <span className="eyebrow shrink-0 text-[10px]">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-0.5 font-serif text-sm italic text-muted-foreground">
                    {item.role}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </div>

              {item.tags && item.tags.length > 0 && (
                <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-hairline/70 pt-3">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-hairline bg-secondary/40 px-2.5 py-0.5 text-[11px] font-medium text-foreground/80 transition-colors group-hover:border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
