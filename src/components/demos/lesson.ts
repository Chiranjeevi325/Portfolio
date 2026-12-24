import { watchView } from '@/lib/view';

/*
 * The sample video in the NoTutor demo: a short lesson about waves, drawn live
 * on a canvas 640 units wide. The water really moves the way the lesson says.
 */

const LENGTH = 40;
const WIDTH = 640;
/** From the sea floor to the surface. The captions go in the space above it. */
const DEPTH = 200;
const HEIGHT = 24;
const K = (Math.PI * 2) / 300;
const SPEED = 1.7;
const MARKED_X = 219;

const CAPTIONS = [
  'Watch the marked particles.',
  'The wave travels on, but each particle only moves in a circle.',
  'Deeper down, the circles get smaller.',
  'So a wave carries energy across the sea, not water.',
];

/** Where a particle that rests at x, this far below the surface, is right now. */
function particleAt(x: number, below: number, time: number) {
  const radius = HEIGHT * Math.exp(-K * below);
  const phase = K * x - SPEED * time;
  return { x: x - radius * Math.sin(phase), y: below + radius * Math.cos(phase), radius };
}

export function startLesson(
  canvas: HTMLCanvasElement,
  onProgress: (seconds: number, length: number, caption: string) => void
) {
  const ctx = canvas.getContext('2d')!;
  let scale = 1;
  let time = 0;
  let last = 0;
  let request = 0;
  let isPlaying = false;
  let isInView = false;

  function dot(x: number, y: number, radius: number) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
  }

  function draw() {
    const surface = canvas.height / scale - DEPTH;

    // y = 0 is the surface of the sea at rest
    ctx.setTransform(scale, 0, 0, scale, 0, surface * scale);
    ctx.fillStyle = '#11163b';
    ctx.fillRect(0, -surface, WIDTH, surface + DEPTH);

    ctx.beginPath();
    ctx.moveTo(-60, DEPTH);
    for (let x = -60; x <= WIDTH + 60; x += 6) {
      const { x: waterX, y } = particleAt(x, 0, time);
      ctx.lineTo(waterX, y);
    }
    ctx.lineTo(WIDTH + 60, DEPTH);
    ctx.fillStyle = '#2434c9';
    ctx.fill();
    ctx.strokeStyle = '#b9ccff';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
    for (let below = 24; below < DEPTH; below += 34) {
      for (let x = 15; x < WIDTH; x += 34) {
        const particle = particleAt(x, below, time);
        dot(particle.x, particle.y, 2.4);
        ctx.fill();
      }
    }

    // Three marked particles with the circles they travel
    ctx.lineWidth = 1.5;
    for (const below of [24, 92, 160]) {
      const particle = particleAt(MARKED_X, below, time);
      ctx.strokeStyle = 'rgba(255, 210, 63, 0.75)';
      dot(MARKED_X, below, Math.max(2, particle.radius));
      ctx.stroke();
      ctx.fillStyle = '#ffd23f';
      dot(particle.x, particle.y, 6);
      ctx.fill();
    }

    onProgress(time, LENGTH, CAPTIONS[Math.floor((time / LENGTH) * CAPTIONS.length)]);
  }

  function tick(now: number) {
    time = (time + Math.min(0.05, Math.max(0, now - last) / 1000)) % LENGTH;
    last = now;
    draw();
    request = requestAnimationFrame(tick);
  }

  /** Runs while the lesson is playing and on screen. */
  function update() {
    cancelAnimationFrame(request);
    if (!isPlaying || !isInView) return;
    last = performance.now();
    request = requestAnimationFrame(tick);
  }

  const stopWatching = watchView(canvas, (inView) => {
    isInView = inView;
    update();
  });
  const observer = new ResizeObserver(() => {
    const ratio = Math.min(2, window.devicePixelRatio);
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
    scale = canvas.width / WIDTH;
    draw();
  });
  observer.observe(canvas);

  return {
    setPlaying(playing: boolean) {
      isPlaying = playing;
      update();
    },
    stop() {
      cancelAnimationFrame(request);
      stopWatching();
      observer.disconnect();
    },
  };
}
