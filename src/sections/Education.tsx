import type { CSSProperties } from 'react';
import { Section } from '@/components/Section';
import { education } from '@/data/resume';

/** From the newest step to the oldest. */
const STEPS = [
  { tone: 'blue', height: '23rem' },
  { tone: 'sky', height: '18.5rem' },
  { tone: 'sky', height: '15rem' },
];

export function Education() {
  return (
    <Section id="education" title="Education">
      {/* Newest first. Wide screens turn the order around, so the steps lead up to it. */}
      <ol className="mt-10 grid gap-4 lg:grid-cols-[1fr_1fr_1.35fr] lg:items-end">
        {education.map(({ degree, school, start, end, result }, i) => {
          const { tone, height } = STEPS[Math.min(i, STEPS.length - 1)];
          return (
            <li
              key={degree}
              style={{ '--height': height, '--order': -i } as CSSProperties}
              className={`${tone} panel flex flex-col gap-6 p-6 sm:p-7 lg:order-[var(--order)] lg:min-h-[var(--height)] lg:p-8`}
            >
              <p className="flex flex-wrap items-center justify-between gap-3 font-display text-xl font-bold tabular-nums">
                {start} – {end}
                {result && (
                  <span className="rounded-full bg-primary px-4 py-1 text-base text-primary-foreground">{result}</span>
                )}
              </p>
              <div className="mt-auto">
                <h3 className={`leading-[1.12] ${i === 0 ? 'text-3xl lg:text-4xl' : 'text-2xl'}`}>{degree}</h3>
                <p className="mt-3 text-pretty leading-snug text-muted-foreground">{school}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
