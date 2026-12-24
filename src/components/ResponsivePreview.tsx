import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { GripVertical, Monitor, Smartphone, Tablet } from 'lucide-react';
import { reducedMotion } from '@/lib/motion';

/*
 * A piece of interface beside the stylesheet that lays it out. Dragging the
 * divider between them resizes the interface, and the stylesheet marks which
 * of its rules apply at that width. Small screens only get the interface.
 */

const SIZES = [
  { name: 'Phone', icon: Smartphone, width: 340 },
  { name: 'Tablet', icon: Tablet, width: 560 },
  { name: 'Desktop', icon: Monitor, width: 736 },
];
const MIN_WIDTH = 300;
/** Room for the divider and its handle when the preview is at its widest. */
const EDGE = 16;
/** Leaves just enough room to read the whole stylesheet. */
const START = 'calc(100% - 28.5rem)';

/** Splits a stylesheet at its blank lines and reads the width each part starts at. */
const readRules = (stylesheet: string) =>
  stylesheet
    .trim()
    .split(/\n\s*\n/)
    .map((code) => ({ code, minWidth: Number(code.match(/min-width: (\d+)px/)?.[1] ?? 0) }));

/** Colours comments, container queries and property names. */
const highlight = (code: string) =>
  code.split(/(\/\*.*?\*\/|@container[^{]*|[\w-]+(?=: ))/).map((part, i) => {
    if (i % 2 === 0) return part;
    const colour = part.startsWith('/*') ? 'text-muted-foreground' : part.startsWith('@') ? 'text-warn' : 'text-primary';
    return (
      <span key={i} className={colour}>
        {part}
      </span>
    );
  });

interface ResponsivePreviewProps {
  stylesheet: string;
  children: ReactNode;
}

export function ResponsivePreview({ stylesheet, children }: ResponsivePreviewProps) {
  const panesRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const grabbedAt = useRef<number | null>(null);
  const animation = useRef(0);
  const [width, setWidth] = useState(0);
  const [room, setRoom] = useState(0);

  const rules = readRules(stylesheet);
  const layoutAt = (at: number) => rules.filter(({ minWidth }) => at >= minWidth).length - 1;
  const layout = Math.max(0, layoutAt(width));

  const resize = (target: number) => {
    const panes = panesRef.current!;
    const frame = frameRef.current!;
    const next = Math.min(panes.clientWidth - EDGE, Math.max(MIN_WIDTH, target));
    const parts = [...frame.querySelectorAll('[data-part]')];
    const measure = () => parts.map((part) => part.getBoundingClientRect());

    const hasNewLayout = layoutAt(next) !== layoutAt(frame.clientWidth);
    const before = hasNewLayout ? measure() : [];
    panes.style.setProperty('--share', `${(next / panes.clientWidth) * 100}%`);
    if (!hasNewLayout || reducedMotion.matches) return;

    // When the layout changes, every part glides from its old place to its new one.
    measure().forEach(({ left, top }, i) => {
      parts[i].animate(
        { transform: [`translate(${before[i].left - left}px, ${before[i].top - top}px)`, 'none'] },
        { duration: 320, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' }
      );
    });
  };

  const glideTo = (target: number) => {
    cancelAnimationFrame(animation.current);
    const from = frameRef.current!.clientWidth;
    let start: number | undefined;
    const step = (now: number) => {
      start ??= now;
      const t = reducedMotion.matches ? 1 : Math.min(1, (now - start) / 500);
      resize(from + (target - from) * (1 - (1 - t) ** 3));
      if (t < 1) animation.current = requestAnimationFrame(step);
    };
    animation.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setWidth(frameRef.current!.clientWidth);
      setRoom(panesRef.current!.clientWidth - EDGE);
    });
    observer.observe(frameRef.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animation.current);
    };
  }, []);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(animation.current);
    event.currentTarget.setPointerCapture(event.pointerId);
    grabbedAt.current = event.clientX - frameRef.current!.clientWidth;
  };
  const handlePointerMove = (event: PointerEvent) => {
    if (grabbedAt.current !== null) resize(event.clientX - grabbedAt.current);
  };
  const handleKeyDown = (event: KeyboardEvent) => {
    const current = frameRef.current!.clientWidth;
    const target = {
      ArrowRight: current + 20,
      ArrowLeft: current - 20,
      Home: MIN_WIDTH,
      End: room,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    cancelAnimationFrame(animation.current);
    resize(target);
  };

  return (
    <div className="plain overflow-hidden rounded-2xl bg-card text-card-foreground sm:rounded-3xl">
      <div className="hidden items-center gap-6 border-b px-3 py-3 lg:flex">
        <div role="group" aria-label="Preview size" className="flex gap-1">
          {SIZES.map(({ name, icon: Icon, width: size }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === layout}
              onClick={() => glideTo(size)}
              className="flex h-10 items-center gap-2 rounded-full px-4 text-base font-medium text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-accent aria-pressed:text-accent-foreground"
            >
              <Icon aria-hidden="true" className="size-4" />
              {name}
            </button>
          ))}
        </div>
        <p className="tabular-nums">{width} px</p>
        <p className="ml-auto pr-3 text-base text-muted-foreground">
          Drag the divider. One stylesheet handles every size.
        </p>
      </div>

      <div
        ref={panesRef}
        style={{ '--share': START } as React.CSSProperties}
        className="lg:grid lg:h-[33rem] lg:grid-cols-[clamp(300px,var(--share),100%-16px)_8px_minmax(0,1fr)]"
      >
        <div ref={frameRef} className="min-w-0 overflow-hidden [container-type:inline-size]">
          {children}
        </div>

        <div
          role="slider"
          tabIndex={0}
          aria-label="Width of the preview"
          aria-valuemin={MIN_WIDTH}
          aria-valuemax={room}
          aria-valuenow={width}
          aria-valuetext={`${width} pixels, ${SIZES[layout].name.toLowerCase()} layout`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={() => (grabbedAt.current = null)}
          onPointerCancel={() => (grabbedAt.current = null)}
          onKeyDown={handleKeyDown}
          className="group relative z-10 hidden cursor-ew-resize touch-none select-none border-x bg-secondary before:absolute before:-inset-x-2 before:inset-y-0 lg:block"
        >
          <span className="absolute left-1/2 top-1/2 grid h-14 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-primary-foreground ring-2 ring-card transition-transform group-hover:scale-110 group-active:scale-110">
            <GripVertical aria-hidden="true" className="size-4" />
          </span>
        </div>

        <pre className="dark hidden overflow-hidden bg-background px-5 py-4 font-mono text-[0.8125rem] leading-[1.55] text-foreground lg:block">
          {rules.map(({ code, minWidth }) => {
            const applies = width >= minWidth;
            return (
              <code
                key={minWidth}
                className={`mb-3 block border-l-2 py-1 pl-4 transition-colors duration-300 ${
                  applies ? 'border-primary' : 'border-transparent text-muted-foreground'
                }`}
              >
                {applies ? highlight(code) : code}
              </code>
            );
          })}
        </pre>
      </div>
    </div>
  );
}
