import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  /** Beside the title on wide screens and below it on narrow ones. */
  aside?: ReactNode;
  className?: string;
  children: ReactNode;
}

export function Section({ id, title, aside, className = '', children }: SectionProps) {
  return (
    <section id={id} className={`band ${className}`}>
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
          <h2 className="title">{title}</h2>
          {aside && <div className="max-w-[36rem] text-pretty lg:pb-1">{aside}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}
