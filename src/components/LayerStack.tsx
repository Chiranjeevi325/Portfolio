import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { watchView } from '@/lib/view';
import './layers.css';

export interface Layer {
  name: string;
  tone: 'blue' | 'ink' | 'sky' | 'sun' | 'coral';
  /** Drawn on the layer, above its name. */
  content?: ReactNode;
}

interface LayerStackProps {
  /** What the drawing shows, for people who can't see it. */
  label: string;
  /** From the bottom up. */
  layers: Layer[];
  /** Name of the layer that sticks out of the stack. */
  picked?: string | null;
}

/** Flat layers floating above one another in 3D. The stack opens when it comes into view. */
export function LayerStack({ label, layers, picked }: LayerStackProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const stopWatching = watchView(
      ref.current!,
      (isInView) => {
        if (!isInView) return;
        setIsOpen(true);
        stopWatching();
      },
      { threshold: 0.4 }
    );
    return stopWatching;
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className={`layers ${isOpen ? '' : 'is-closed'}`}
      style={{ '--count': layers.length } as CSSProperties}
    >
      <div className="layers-stage">
        {layers.map(({ name, tone, content }, i) => (
          <div
            key={name}
            data-tone={tone}
            className={`layer ${name === picked ? 'is-picked' : ''}`}
            style={{ '--i': i } as CSSProperties}
          >
            <div className="layer-content">{content}</div>
            {i < layers.length - 1 && <span className="layer-shade" />}
            <span className="layer-name">{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
