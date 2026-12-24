import type { CSSProperties } from 'react';

interface ColumnsProps {
  /** Heights from 0 to 1. */
  values: number[];
  pointed?: number | null;
  onPoint?: (index: number | null) => void;
}

/** A column chart that stands up from a layer in a LayerStack. */
export function Columns({ values, pointed, onPoint }: ColumnsProps) {
  return (
    <div className="columns-3d">
      {values.map((value, i) => (
        <span
          key={i}
          onPointerEnter={() => onPoint?.(i)}
          onPointerLeave={() => onPoint?.(null)}
          className={`column ${i === pointed ? 'is-pointed' : ''}`}
          style={{ '--value': value, '--n': i } as CSSProperties}
        >
          <i />
        </span>
      ))}
    </div>
  );
}
