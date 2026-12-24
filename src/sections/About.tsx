import { BriefcaseBusiness, GraduationCap, MapPin } from 'lucide-react';
import { InvoiceDashboard } from '@/components/InvoiceDashboard';
import { ResponsivePreview } from '@/components/ResponsivePreview';
import stylesheet from '@/components/dashboard.css?raw';
import { Section } from '@/components/Section';
import { education, experience, profile } from '@/data/resume';

const [job] = experience;
const [degree] = education;

const facts = [
  { icon: BriefcaseBusiness, tone: 'coral', label: 'Current role', value: `${job.title}, ${job.company}`, detail: job.period },
  { icon: GraduationCap, tone: 'sun', label: 'Degree', value: degree.degree, detail: `${degree.start} – ${degree.end}` },
  { icon: MapPin, tone: 'sky', label: 'Location', value: profile.location },
];

export function About() {
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" title="About" className="pb-0 sm:pb-0">
      <div className="mt-8 grid gap-x-20 gap-y-12 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="text-pretty font-display text-[clamp(1.5rem,1.2rem+1.3vw,2.125rem)] font-bold leading-[1.3] tracking-[-0.02em]">
            {lead}
          </p>
          {rest.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[44rem] text-pretty text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        <dl className="grid content-start gap-7">
          {facts.map(({ icon: Icon, tone, label, value, detail }) => (
            <div key={label} className="flex gap-5">
              <span className={`${tone} grid size-14 shrink-0 place-items-center rounded-2xl bg-background text-foreground`}>
                <Icon aria-hidden="true" className="size-7" strokeWidth={1.75} />
              </span>
              <div>
                <dt className="text-base text-muted-foreground">{label}</dt>
                <dd className="text-pretty font-semibold leading-snug">{value}</dd>
                {detail && <dd className="text-base text-muted-foreground">{detail}</dd>}
              </div>
            </div>
          ))}
        </dl>
      </div>

      <div className="sky panel mt-14 lg:mt-20">
        <div className="mb-6 px-1 sm:mb-8 lg:flex lg:items-end lg:justify-between lg:gap-12">
          <h3 className="text-3xl leading-tight sm:text-4xl">The same dashboard, put together</h3>
          <p className="mt-2 max-w-[30rem] text-pretty lg:mt-0">
            This one works, at any width. Select a month in the chart to filter the invoices.
          </p>
        </div>
        <ResponsivePreview stylesheet={stylesheet}>
          <InvoiceDashboard />
        </ResponsivePreview>
      </div>
    </Section>
  );
}
