import type { ComponentType } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { LibraryDemo } from '@/components/demos/LibraryDemo';
import { QueryDemo } from '@/components/demos/QueryDemo';
import { VideoDemo } from '@/components/demos/VideoDemo';
import { ProjectStack } from '@/components/ProjectStack';
import { Section } from '@/components/Section';
import { profile, projects } from '@/data/resume';

/** A small working model of the main idea in each project, by project id. */
const DEMOS: Record<string, ComponentType> = {
  profirm360: QueryDemo,
  notutor: VideoDemo,
  library: LibraryDemo,
};

export function Projects() {
  return (
    <Section
      id="projects"
      title="Projects"
      aside={
        <p>
          Profirm360 and NoTutor are company projects, so their code isn’t public. Each demo is a working
          model, built for this page with sample data.{' '}
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link whitespace-nowrap">
            More on GitHub
            <ArrowUpRight aria-hidden="true" className="ml-0.5 inline size-5" />
          </a>
        </p>
      }
    >
      {projects.map(({ id, name, kind, tone, summary, stack }) => {
        const Demo = DEMOS[id];
        return (
          <article
            key={id}
            id={id}
            className={`${tone} panel mt-8 grid scroll-mt-5 gap-x-12 gap-y-8 first-of-type:mt-10 lg:grid-cols-[20rem_minmax(0,1fr)] xl:grid-cols-[23rem_minmax(0,1fr)]`}
          >
            <div className="flex flex-col justify-between gap-8 px-1 pt-2 sm:pt-0">
              <div>
                <h3 className="text-[clamp(2.25rem,1.9rem+1.4vw,3rem)] leading-[1.02] tracking-[-0.04em]">{name}</h3>
                <p className="mt-3 text-xl font-semibold leading-snug">{kind}</p>
                <p className="mt-4 text-pretty">{summary}</p>
                <ul aria-label="Built with" className="mt-5 flex flex-wrap gap-2">
                  {stack.map((tool) => (
                    <li key={tool} className="rounded-full bg-secondary px-3.5 py-1 text-base font-medium">
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mx-auto w-full max-w-[24rem]">
                <ProjectStack id={id} />
              </div>
            </div>
            {Demo && <Demo />}
          </article>
        );
      })}
    </Section>
  );
}
