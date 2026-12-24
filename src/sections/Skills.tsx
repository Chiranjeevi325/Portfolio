import { useState, type PointerEvent, type ReactNode } from 'react';
import { Section } from '@/components/Section';
import { experience, projects, skills } from '@/data/resume';

const places = [
  ...experience.map(({ company, title, tone }) => ({
    name: company,
    short: company,
    kind: title,
    tone,
    href: '#experience',
  })),
  ...projects.map(({ name, short, kind, id, tone }) => ({
    name,
    short: short ?? name,
    kind,
    tone,
    href: `#${id}`,
  })),
];
const allSkills = skills.flatMap(({ items }) => items);
const findPlace = (name: string) => places.find((place) => place.name === name);
const findUses = (name: string) => allSkills.find((skill) => skill.name === name)?.uses ?? {};

/** What to show for a skill (where it was used) or a place (the skills that went into it). */
function getDetails(name: string) {
  const place = findPlace(name);
  if (place) {
    // Skills with the same note share an entry.
    const names = new Map<string, string[]>();
    for (const { name: skill, uses } of allSkills) {
      const note = uses[name];
      if (note) names.set(note, [...(names.get(note) ?? []), skill]);
    }
    return { kind: place.kind, entries: [...names].map(([note, same]) => ({ label: same.join(', '), note })) };
  }
  return { kind: '', entries: Object.entries(findUses(name)).map(([label, note]) => ({ label, note })) };
}

/** A small square in the colour of a place, or an empty one. */
function Swatch({ tone }: { tone?: string }) {
  return (
    <span
      className={`size-3 shrink-0 rounded-[3px] shadow-[inset_0_0_0_1.5px_currentColor] ${
        tone ? `${tone} bg-background` : 'opacity-25'
      }`}
    />
  );
}

function Details({ name }: { name: string }) {
  const { kind, entries } = getDetails(name);

  return (
    <>
      {kind && <p className="mb-4 font-medium leading-snug">{kind}</p>}
      {/* A skill has a few entries at most, so they can be larger than the long lists of a place. */}
      <ul className={`grid gap-3.5 ${kind ? '' : 'lg:gap-6 lg:text-xl'}`}>
        {entries.map(({ label, note }) => {
          const place = findPlace(label);
          return (
            <li key={label} className="leading-snug">
              {place ? (
                <a href={place.href} className="link -my-1.5 inline-block py-1.5">
                  {label}
                </a>
              ) : (
                <span className="font-semibold">{label}</span>
              )}
              <p className={`mt-0.5 text-pretty text-base leading-snug text-muted-foreground ${kind ? '' : 'lg:text-lg lg:leading-snug'}`}>
                {note}
              </p>
            </li>
          );
        })}
      </ul>
    </>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col">
      <h3 className="text-xl tracking-tight">{title}</h3>
      <ul className="mt-3 grid gap-2 lg:flex-1 lg:grid-rows-4">{children}</ul>
    </div>
  );
}

export function Skills() {
  const [picked, setPicked] = useState('Node.js');
  const [hovered, setHovered] = useState<string | null>(null);
  const shown = hovered ?? picked;
  const panelTone = findPlace(shown)?.tone ?? 'blue';

  /** A button for a skill or a place. Hovering previews and clicking keeps it. Touches only click. */
  const option = (name: string, tone: string | undefined, label: ReactNode) => (
    <li key={name}>
      <button
        type="button"
        aria-pressed={name === picked}
        onClick={() => setPicked(name)}
        onPointerEnter={(event: PointerEvent) => event.pointerType === 'mouse' && setHovered(name)}
        onPointerLeave={() => setHovered(null)}
        className={`w-full rounded-xl text-left font-medium leading-tight lg:h-full ${
          name === picked ? 'ring-[3px] ring-ring ring-offset-2 ring-offset-muted focus-visible:outline-offset-[7px]' : ''
        }`}
      >
        <span
          className={`flex h-full min-h-12 items-center justify-between gap-3 rounded-xl px-4 py-2 transition-colors ${
            tone ? `${tone} bg-background text-foreground` : 'bg-card hover:bg-accent'
          }`}
        >
          {label}
        </span>
      </button>
      {/* Without room for the panel at the side, the details open right under the button. */}
      {name === picked && (
        <div className={`${panelTone} mt-2 rounded-xl bg-background p-5 text-foreground lg:hidden`}>
          <Details name={picked} />
        </div>
      )}
    </li>
  );

  return (
    <Section
      id="skills"
      title="Skills"
      className="bg-muted"
      aside={<p>Each square stands for a place where I’ve used the skill. Select a skill or a project for the details.</p>}
    >
      <div className="mt-10 grid gap-x-8 gap-y-10 lg:grid-cols-[minmax(0,1fr)_21rem] xl:grid-cols-[minmax(0,1fr)_23rem] xl:gap-x-10">
        <div className="grid gap-x-5 gap-y-9 sm:grid-cols-2 xl:grid-cols-3">
          <Group title="Work and projects">
            {places.map(({ name, short, tone }) =>
              option(
                name,
                name === shown || findUses(shown)[name] ? tone : undefined,
                <>
                  {short}
                  <Swatch tone={tone} />
                </>
              )
            )}
          </Group>
          {skills.map(({ group, items }) => (
            <Group key={group} title={group}>
              {items.map(({ name, uses }) =>
                option(
                  name,
                  name === shown ? 'blue' : uses[shown] && findPlace(shown)?.tone,
                  <>
                    {name}
                    <span className="flex gap-1">
                      {places.map((place) => (
                        <Swatch key={place.name} tone={uses[place.name] && place.tone} />
                      ))}
                    </span>
                  </>
                )
              )}
            </Group>
          ))}
        </div>

        {/* The longest lists lie unseen behind the one that shows, so the panel keeps its height. */}
        <aside
          className={`${panelTone} hidden rounded-[2rem] bg-background p-8 text-foreground transition-colors lg:grid lg:[&>*]:[grid-area:1/1]`}
        >
          {[shown, ...places.map(({ name }) => name)].map((name, i) => (
            <div key={i} className={i === 0 ? '' : 'invisible'}>
              <h3 className="mb-4 text-3xl leading-tight">{name}</h3>
              <Details name={name} />
            </div>
          ))}
        </aside>
      </div>
      <p role="status" className="sr-only">
        {picked}: {getDetails(picked).entries.map(({ label, note }) => `${label}, ${note}`).join('. ')}
      </p>
    </Section>
  );
}
