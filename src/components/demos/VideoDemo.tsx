import { useEffect, useRef, useState } from 'react';
import { Ban, Globe, Pause, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { reducedMotion } from '@/lib/motion';
import { sign } from '@/lib/signing';
import { useStore } from '@/lib/store';
import { watchView } from '@/lib/view';
import { demoName, visitorName } from '@/lib/visitor';
import { startLesson } from './lesson';

/*
 * Three ways to copy a paid lesson, and the layer of protection that answers
 * each one. The links are signed and checked for real in the browser.
 */

const LINK_SECONDS = 20;
const HOME = 'notutor.example';
const COPYCAT = 'freelessons.example';

const TABS = [
  { id: 'link', label: 'Share the link' },
  { id: 'embed', label: 'Embed elsewhere' },
  { id: 'record', label: 'Record the screen' },
];

const clock = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
const now = () => Math.floor(Date.now() / 1000);

const signatureFor = async (viewer: string, expires: string) =>
  (await sign(`lesson-4|${viewer}|${expires}`)).slice(0, 16);

async function createLink(viewer: string) {
  const expires = String(now() + LINK_SECONDS);
  const query = new URLSearchParams({ viewer, expires, sig: await signatureFor(viewer, expires) });
  return `https://cdn.${HOME}/lesson-4.mp4?${query}`;
}

/** Checks a link the way the video server would. */
async function readLink(link: string) {
  const query = new URLSearchParams(link.split('?')[1]);
  const viewer = query.get('viewer') ?? '';
  const expires = query.get('expires') ?? '';
  return {
    isGenuine: query.get('sig') === (await signatureFor(viewer, expires)),
    expires: Number(expires),
  };
}

export function VideoDemo() {
  const [tab, setTab] = useState('link');
  const typedName = useStore(visitorName, (name) => name);
  const viewer = demoName(typedName);
  const [isPlaying, setIsPlaying] = useState(() => !reducedMotion.matches);

  const [link, setLink] = useState('');
  const [check, setCheck] = useState({ link: '', isGenuine: true, expires: Infinity });
  const [time, setTime] = useState(now);
  const [site, setSite] = useState(COPYCAT);
  const [recorded, setRecorded] = useState<number | null>(null);

  const ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLSpanElement>(null);
  const lesson = useRef<ReturnType<typeof startLesson> | null>(null);

  const isExpired = check.link === link && time >= check.expires;
  const isForged = check.link === link && !check.isGenuine;
  const secondsLeft = Math.max(0, check.expires - time);
  const refusal =
    tab === 'link' && isForged
      ? { title: '403 Forbidden', reason: 'This link was changed, so its signature no longer matches.' }
      : tab === 'link' && isExpired
        ? { title: '403 Link expired', reason: `It only worked for ${LINK_SECONDS} seconds.` }
        : tab === 'embed' && site === COPYCAT
          ? { title: '403 Domain not allowed', reason: `This lesson only plays on ${HOME}.` }
          : null;
  const isRunning = isPlaying && !refusal;

  useEffect(() => {
    lesson.current = startLesson(canvasRef.current!, (seconds, length, caption) => {
      progressRef.current!.style.width = `${(seconds / length) * 100}%`;
      clockRef.current!.textContent = `${clock(seconds)} / ${clock(length)}`;
      captionRef.current!.textContent = caption;
    });
    return lesson.current.stop;
  }, []);

  useEffect(() => {
    lesson.current?.setPlaying(isRunning);
  }, [isRunning]);

  // Makes a new link whenever the demo comes into view, so nobody arrives to an expired one.
  useEffect(
    () =>
      watchView(
        ref.current!,
        (isInView) => {
          if (isInView) createLink(viewer).then(setLink);
        },
        { rootMargin: '-40% 0px' }
      ),
    [viewer]
  );

  useEffect(() => {
    let isCurrent = true;
    if (link) readLink(link).then((result) => isCurrent && setCheck({ link, ...result }));
    return () => {
      isCurrent = false;
    };
  }, [link]);

  const isCounting = tab === 'link' && link !== '' && !isExpired;
  useEffect(() => {
    if (!isCounting) return;
    const timer = setInterval(() => setTime(now()), 250);
    return () => clearInterval(timer);
  }, [isCounting]);

  const isRecording = recorded !== null && recorded < 4;
  useEffect(() => {
    if (!isRecording) return;
    const timer = setTimeout(() => setRecorded((seconds) => (seconds ?? 0) + 1), 1000);
    return () => clearTimeout(timer);
  }, [isRecording, recorded]);

  const renewLink = () => {
    setTime(now());
    createLink(viewer).then(setLink);
  };

  const addAnHour = () => {
    setLink(link.replace(/expires=(\d+)/, (_, expires) => `expires=${Number(expires) + 3600}`));
  };

  const openTab = (next: string) => {
    setTab(next);
    setRecorded(null);
    if (next === 'link') renewLink();
    if (next === 'embed') setSite(COPYCAT);
  };

  const page = tab === 'embed' ? site : HOME;

  return (
    <div ref={ref} className="plain demo">
      <h4 className="text-xl leading-snug">Test the content protection</h4>
      <p className="mt-1.5 max-w-[44rem] text-pretty text-muted-foreground">
        There are three common ways to copy a paid video. Try each one to see which layer stops it.
      </p>

      <Tabs value={tab} onValueChange={openTab} className="mt-4 gap-0">
        <TabsList className="grid h-auto w-full grid-cols-3 rounded-none border-b bg-transparent p-0 sm:flex sm:justify-start sm:gap-8">
          {TABS.map(({ id, label }) => (
            <TabsTrigger
              key={id}
              value={id}
              className="-mb-px min-h-12 flex-none whitespace-normal rounded-none border-0 border-b-2 border-transparent px-1 text-base sm:px-0 font-medium leading-tight text-muted-foreground shadow-none transition-colors hover:text-foreground focus-visible:outline-[3px] focus-visible:ring-0 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none dark:text-muted-foreground dark:data-[state=active]:border-primary dark:data-[state=active]:bg-transparent dark:data-[state=active]:text-foreground"
            >
              {label}
            </TabsTrigger>
          ))}
        </TabsList>

        <div className="dark mt-5 overflow-hidden rounded-md bg-background text-foreground">
          <p className="flex items-center gap-2 px-4 py-2 text-[0.9375rem]">
            <Globe aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
            {page}/lesson-4
            {recorded !== null && (
              <span className="ml-auto flex items-center gap-2 font-medium">
                <span className={`size-2.5 rounded-full bg-bad ${isRecording ? 'motion-safe:animate-pulse' : ''}`} />
                {isRecording ? `Recording ${clock(recorded)}` : 'Your copy'}
              </span>
            )}
          </p>

          <div className="screen relative aspect-[4/3] overflow-hidden sm:aspect-video">
            <canvas
              ref={canvasRef}
              role="img"
              aria-label="A wave passing through water, with marked particles moving in circles"
              className="size-full"
            />
            <p className="absolute inset-x-0 top-0 px-4 py-3 leading-snug sm:px-6 sm:py-5 sm:text-lg sm:leading-snug">
              <strong className="font-medium sm:text-xl">Lesson 4: How waves move</strong>
              <br />
              <span ref={captionRef} className="text-foreground/80" />
            </p>
            <span
              className={`watermark ${isRunning ? '' : 'is-still'} ${
                recorded === 4 ? 'font-medium text-warn' : 'text-foreground/70'
              }`}
            >
              {viewer}
            </span>
            {refusal && (
              <div
                role="alert"
                className="absolute inset-0 grid place-content-center justify-items-center gap-1 bg-card p-6 text-center"
              >
                <Ban aria-hidden="true" className="size-9 text-bad" />
                <p className="mt-1 text-xl font-semibold">{refusal.title}</p>
                <p className="max-w-[24rem] text-balance">{refusal.reason}</p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 px-2 py-1">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={Boolean(refusal)}
              aria-label={isPlaying ? 'Pause lesson' : 'Play lesson'}
              className="grid size-11 place-items-center rounded-md transition-colors hover:bg-secondary disabled:opacity-40"
            >
              {isRunning ? <Pause className="size-5 fill-current" /> : <Play className="size-5 fill-current" />}
            </button>
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-foreground/20">
              <div ref={progressRef} className="h-full bg-primary" />
            </div>
            <span ref={clockRef} className="pr-2 text-[0.9375rem] tabular-nums" />
          </div>
        </div>

        <TabsContent value="link" className="mt-5 gap-3 data-[state=active]:grid">
          <label className="font-medium">
            Signed link for {viewer}. You can edit it.
            <input
              value={link}
              onChange={(event) => setLink(event.target.value)}
              spellCheck={false}
              className="mt-2 h-11 w-full rounded-md border border-input bg-background px-3 font-mono text-base font-normal sm:text-[0.875rem]"
            />
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="outline" className="h-11 px-4 text-base" onClick={addAnHour} disabled={!link}>
              Add an hour to the link
            </Button>
            <Button className="h-11 px-4 text-base" onClick={renewLink}>
              Get a new link
            </Button>
            {link && !refusal && <p className="tabular-nums">Works for {Math.min(secondsLeft, LINK_SECONDS)} more seconds</p>}
          </div>
          <p className="max-w-[44rem] text-pretty text-muted-foreground">
            <strong className="font-medium text-foreground">Signed URLs.</strong> The server signs
            every link together with its expiry time. A link stops working when the time is up, and
            changing it breaks the signature.
          </p>
        </TabsContent>

        <TabsContent value="embed" className="mt-5 gap-3 data-[state=active]:grid">
          <fieldset className="flex flex-wrap items-center gap-3">
            <legend className="sr-only">Site that shows the lesson</legend>
            {[COPYCAT, HOME].map((option) => (
              <Button
                key={option}
                variant={site === option ? 'default' : 'outline'}
                aria-pressed={site === option}
                className="h-11 px-4 text-base"
                onClick={() => setSite(option)}
              >
                {option}
              </Button>
            ))}
          </fieldset>
          <p className="max-w-[44rem] text-pretty text-muted-foreground">
            <strong className="font-medium text-foreground">Domain lock.</strong> The player checks
            which site it is on and refuses to load on any other than its own.
          </p>
        </TabsContent>

        <TabsContent value="record" className="mt-5 gap-3 data-[state=active]:grid">
          <div className="flex flex-wrap items-end gap-3">
            <label className="font-medium">
              Your name
              <input
                value={typedName}
                onChange={(event) => visitorName.set(event.target.value)}
                placeholder={viewer}
                autoComplete="off"
                className="mt-2 block h-11 w-52 rounded-md border border-input bg-background px-3 font-normal placeholder:text-muted-foreground"
              />
            </label>
            <Button className="h-11 px-4 text-base" disabled={isRecording} onClick={() => setRecorded(0)}>
              {recorded === null ? 'Start recording' : 'Record again'}
            </Button>
          </div>
          <p role="status" className="font-medium empty:hidden">
            {recorded === 4 && `Your copy shows “${viewer}” in every frame, so it can be traced back to you.`}
          </p>
          <p className="max-w-[44rem] text-pretty text-muted-foreground">
            <strong className="font-medium text-foreground">Dynamic watermark.</strong> A website
            can’t block a screen recorder. So the viewer’s name moves across the picture, where
            cropping can’t remove it.
          </p>
        </TabsContent>
      </Tabs>
    </div>
  );
}
