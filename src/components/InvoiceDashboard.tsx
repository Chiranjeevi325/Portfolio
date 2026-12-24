import { useRef, useState, type MouseEvent } from 'react';
import { CircleAlert, CircleCheck, Clock, X } from 'lucide-react';
import { MonthChart } from '@/components/MonthChart';
import { getTotals, invoices, perMonth } from '@/lib/invoices';
import { formatRupees, MONTHS } from '@/lib/sample';
import './dashboard.css';

/*
 * A small working dashboard with made-up invoices. dashboard.css lays it out,
 * and ResponsivePreview shows that same file beside it.
 */

const STATUS = {
  Paid: { icon: CircleCheck, style: 'text-good' },
  Due: { icon: Clock, style: 'text-muted-foreground' },
  Overdue: { icon: CircleAlert, style: 'text-bad' },
};

export function InvoiceDashboard() {
  const ref = useRef<HTMLDivElement>(null);
  const [month, setMonth] = useState<number | null>(null);
  const shown = month === null ? invoices : invoices.filter((invoice) => invoice.month === month);

  const clearMonth = (event: MouseEvent) => {
    // The button disappears, so keyboard users (detail is 0) continue from the month they chose.
    if (event.detail === 0) ref.current!.querySelector<HTMLElement>('[aria-pressed="true"]')?.focus();
    setMonth(null);
  };

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Sample invoice dashboard"
      className="dashboard h-full content-start p-4 sm:p-5 lg:grid-rows-[auto_auto_1fr]"
    >
      <div data-part className="head flex min-h-8 flex-wrap items-center justify-between gap-x-4">
        <p className="flex items-center gap-2.5">
          <strong className="text-xl tracking-tight">Invoices</strong>
          {month === null ? (
            '2026'
          ) : (
            <button
              type="button"
              onClick={clearMonth}
              aria-label={`Clear the filter for ${MONTHS[month]}`}
              className="flex h-8 items-center gap-1.5 rounded-md bg-accent px-2.5 text-[0.9375rem] font-medium text-accent-foreground"
            >
              {MONTHS[month]} 2026
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </p>
        <p className="text-sm text-muted-foreground">Sample data</p>
      </div>

      <dl className="totals grid gap-x-6 gap-y-1.5">
        {getTotals(shown).map(({ label, amount }) => (
          <div key={label} data-part className="total flex items-baseline justify-between">
            <dt className="text-sm text-muted-foreground">{label}</dt>
            <dd className="text-lg font-semibold leading-snug tracking-tight">{formatRupees(amount)}</dd>
          </div>
        ))}
      </dl>

      <div data-part className="flex min-w-0 flex-col">
        <p className="text-sm text-muted-foreground">Invoiced per month. Select a month to filter.</p>
        <MonthChart values={perMonth} selected={month} onSelect={setMonth} />
      </div>

      <ul data-part className="min-w-0 border-t">
        {shown.slice(0, 6).map(({ id, client, amount, month, day, status }) => {
          const { icon: Icon, style } = STATUS[status];
          return (
            <li key={id} className="row gap-x-3 border-b py-2 text-[0.9375rem] leading-snug">
              <span className="truncate font-medium">{client}</span>
              <span className="text-right tabular-nums">{formatRupees(amount)}</span>
              <span className="text-sm text-muted-foreground">
                {day} {MONTHS[month]}
              </span>
              <span className={`flex items-center justify-end gap-1 text-sm ${style}`}>
                <Icon aria-hidden="true" className="size-3.5" />
                {status}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
