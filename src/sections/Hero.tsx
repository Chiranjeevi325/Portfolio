import { useState, type PointerEvent } from 'react';
import { Github, Linkedin } from 'lucide-react';
import { DashboardStack } from '@/components/DashboardStack';
import { Button } from '@/components/ui/button';
import { profile } from '@/data/resume';
import { reducedMotion } from '@/lib/motion';

const socials = [
  { icon: Github, label: 'GitHub', href: profile.github },
  { icon: Linkedin, label: 'LinkedIn', href: profile.linkedin },
];

/** Words in the intro that pull a layer out of the drawing, in the colour of that layer. */
const LAYERS: Record<string, string> = { HTML5: 'coral', CSS3: 'sky', JavaScript: 'sun' };
const introParts = profile.intro.split(new RegExp(`(${Object.keys(LAYERS).join('|')})`));

const buttonSize = 'h-14 px-5 text-base max-sm:flex-1 sm:px-7 sm:text-lg';

export function Hero() {
  const [picked, setPicked] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  /** Turns the drawing a little towards the mouse. */
  const handlePointerMove = ({ clientX, clientY, pointerType, currentTarget }: PointerEvent<HTMLElement>) => {
    if (pointerType !== 'mouse' || reducedMotion.matches) return;
    const stage = currentTarget.querySelector<HTMLElement>('.layers-stage')!;
    stage.style.setProperty('--turn', String((clientX / window.innerWidth - 0.5) * 16));
    stage.style.setProperty('--tilt', String((0.5 - clientY / window.innerHeight) * 10));
  };

  return (
    <section
      id="hero"
      onPointerMove={handlePointerMove}
      className="blue overflow-hidden bg-background text-foreground"
    >
      <div className="wrap grid items-center gap-x-6 gap-y-8 pb-14 pt-10 sm:pt-14 lg:min-h-[min(46rem,calc(100svh-4.5rem))] lg:grid-cols-[1fr_1.08fr] lg:py-6">
        <div>
          <h1>
            <span className="block w-min text-[clamp(3.25rem,14.5vw,6rem)] leading-[0.96] tracking-[-0.045em] lg:text-[clamp(4.25rem,5.9vw,6.25rem)]">
              {profile.name}
            </span>
            <span className="mt-4 block text-[clamp(1.625rem,1.2rem+1.6vw,2.25rem)] font-bold leading-tight tracking-[-0.025em] text-muted-foreground">
              {profile.role}
            </span>
          </h1>

          <p className="mt-5 max-w-[30rem] text-xl leading-[1.7] sm:text-[1.375rem] sm:leading-[1.7]">
            {introParts.map((part) =>
              LAYERS[part] ? (
                <button
                  key={part}
                  type="button"
                  aria-pressed={part === picked}
                  onClick={() => setPicked(part === picked ? null : part)}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setHovered(part)}
                  onPointerLeave={() => setHovered(null)}
                  className={`${LAYERS[part]} rounded-[0.5rem] bg-background px-2 font-semibold leading-normal text-foreground transition-shadow [--ring:0_0%_100%] hover:shadow-[0_0_0_3px_#fff] aria-pressed:shadow-[0_0_0_3px_#fff]`}
                >
                  {part}
                </button>
              ) : (
                part
              )
            )}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild className={buttonSize}>
              <a href="#projects">View projects</a>
            </Button>
            <Button asChild variant="outline" className={buttonSize}>
              <a href={profile.resume} download>
                Download resume
              </a>
            </Button>
            <div className="-ml-3 flex w-full gap-1 sm:ml-0 sm:w-auto lg:-ml-3 lg:w-full xl:ml-0 xl:w-auto">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-12 place-items-center rounded-full transition-colors hover:bg-secondary"
                >
                  <Icon className="size-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[36rem] lg:-mr-6 lg:max-w-none">
          <DashboardStack picked={hovered ?? picked} />
        </div>
      </div>
    </section>
  );
}
