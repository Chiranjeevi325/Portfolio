import { useState, type KeyboardEvent } from 'react';
import { formatRupees, MONTHS } from '@/lib/sample';

const AXIS_TOP = 600_000;
const AXIS_STEPS = [200_000, 400_000, 600_000];
/** Height of a value in the plot, above the month names and below the top label. */
const heightOf = (value: number) => `calc((100% - 3rem) * ${value / AXIS_TOP})`;
const above = (value: number, gap = '0rem') => `calc(1.5rem + ${gap} + (100% - 3rem) * ${value / AXIS_TOP})`;

interface MonthChartProps {
  values: number[];
  selected: number | null;
  onSelect: (month: number | null) => void;
}

/** Monthly totals as bars that filter by month. Selecting a bar again clears the filter. */
export function MonthChart({ values, selected, onSelect }: MonthChartProps) {
  const [pointed, setPointed] = useState<number | null>(null);
  const [tabStop, setTabStop] = useState(0);
  const labelled = pointed ?? selected ?? values.indexOf(Math.max(...values));

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const change = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!change) return;
    event.preventDefault();
    const next = (tabStop + change + MONTHS.length) % MONTHS.length;
    (event.currentTarget.children[next] as HTMLElement).focus();
  };

  return (
    <div className="chart relative min-h-40 flex-1">
      {AXIS_STEPS.map((step) => (
        <div key={step} className="absolute inset-x-0 border-t" style={{ bottom: above(step) }}>
          <span className="absolute top-1 text-xs leading-none text-muted-foreground">₹{step / 100_000}L</span>
        </div>
      ))}
      <div
        role="group"
        aria-label="Invoiced per month. Select a month to filter."
        onKeyDown={handleKeyDown}
        className="absolute inset-y-0 left-7 right-0 flex"
      >
        {values.map((value, month) => (
          <button
            key={MONTHS[month]}
            type="button"
            tabIndex={month === tabStop ? 0 : -1}
            aria-pressed={month === selected}
            aria-label={`${MONTHS[month]}, ${formatRupees(value)}`}
            onClick={() => onSelect(month === selected ? null : month)}
            onFocus={() => {
              setTabStop(month);
              setPointed(month);
            }}
            onBlur={() => setPointed(null)}
            onPointerEnter={(event) => event.pointerType === 'mouse' && setPointed(month)}
            onPointerLeave={() => setPointed(null)}
            className="relative flex flex-1 flex-col items-center justify-end rounded-sm"
          >
            <span
              className={`w-3/5 max-w-6 rounded-t bg-chart transition-opacity ${
                selected !== null && selected !== month ? 'opacity-30' : ''
              }`}
              style={{ height: heightOf(value) }}
            />
            <span className="flex h-6 w-full items-end justify-center border-t border-foreground/40 text-xs leading-none">
              {MONTHS[month][0]}
              <span className="month-rest">{MONTHS[month].slice(1)}</span>
            </span>
            {month === labelled && (
              <span
                className={`pointer-events-none absolute z-10 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-xs leading-none ${
                  month < 2 ? 'left-0' : month > 9 ? 'right-0' : ''
                }`}
                style={{ bottom: above(value, '0.375rem') }}
              >
                <strong>{formatRupees(value)}</strong> {MONTHS[month]}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
