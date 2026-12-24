import type { CSSProperties } from 'react';
import { ArrowDown, Bug, ChartColumnBig, ShieldCheck } from 'lucide-react';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { experience, projects } from '@/data/resume';

const ICONS: Record<string, typeof Bug> = { profirm360: ChartColumnBig, notutor: ShieldCheck };

export function Experience() {
  return (
    <Section id="experience" title="Experience" className="pb-0 sm:pb-0">
      {experience.map((job) => (
        <article key={job.company} className="mt-8">
          <header className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
            <h3 className="text-2xl leading-snug sm:text-3xl">
              {job.title}, {job.company}
            </h3>
            <p className="text-muted-foreground">{job.period}</p>
          </header>

          {/* The cards pile up on one another while you scroll. */}
          <ul className="mt-8 grid gap-5 sm:auto-rows-fr">
            {job.highlights.map(({ title, text, project = '' }, i) => {
              const { tone } = projects.find(({ id }) => id === project) ?? job;
              const Icon = ICONS[project] ?? Bug;
              return (
                <li
                  key={title}
                  style={{ '--i': i } as CSSProperties}
                  className={`${tone} panel stacks grid content-start gap-x-12 gap-y-5 lg:content-stretch lg:min-h-[19rem] lg:grid-cols-[1fr_1.25fr]`}
                >
                  <div className="flex flex-col items-start justify-between gap-6">
                    <h4 className="max-w-[18rem] font-extrabold text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-[1.08] tracking-[-0.03em]">
                      {title}
                    </h4>
                    <Icon aria-hidden="true" className="size-14 max-lg:hidden" strokeWidth={1.25} />
                  </div>
                  <div className="flex flex-col items-start justify-between gap-6">
                    <p className="text-pretty text-lg leading-relaxed sm:text-xl sm:leading-relaxed">{text}</p>
                    {project && (
                      <Button asChild className="h-12 px-6 text-base has-[>svg]:px-6">
                        <a href={`#${project}`}>
                          See a working model
                          <ArrowDown aria-hidden="true" />
                        </a>
                      </Button>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </article>
      ))}
    </Section>
  );
}
