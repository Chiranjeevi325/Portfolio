import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { reducedMotion } from '@/lib/motion';
import { formatNumber, formatRupees, MONTHS, seededRandom } from '@/lib/sample';
import { watchView } from '@/lib/view';

/*
 * One query over a table of sample invoices, run for real in the browser: once
 * by reading every row, once through an index. Only the speed is slowed down.
 */

const BLOCKS = 480;
const BLOCK_ROWS = 100;
const ROWS = BLOCKS * BLOCK_ROWS;
const BLOCKS_ACROSS = 48;
const CLIENTS = [14, 187, 302, 466];

function createTable() {
  const client = new Uint16Array(ROWS);
  const month = new Uint8Array(ROWS);
  const amount = new Uint16Array(ROWS);
  const index = new Map<number, number[]>();

  const random = seededRandom(20260101);
  for (let row = 0; row < ROWS; row++) {
    client[row] = 1 + Math.floor(random() * 480);
    month[row] = Math.floor(random() * 12);
    amount[row] = 1500 + Math.floor(random() * 11000);
    const rows = index.get(client[row]);
    if (rows) rows.push(row);
    else index.set(client[row], [row]);
  }
  return { client, month, amount, index };
}

type Table = ReturnType<typeof createTable>;

/** Runs the query over a share of the rows it has to read, from 0 to 1. */
function runQuery(table: Table, client: number, hasIndex: boolean, share: number) {
  const indexed = hasIndex ? (table.index.get(client) ?? []) : null;
  const rowsRead = Math.round((indexed?.length ?? ROWS) * share);
  const totals = MONTHS.map(() => 0);
  const read = new Set<number>();
  const matched = new Set<number>();
  let found = 0;

  for (let i = 0; i < rowsRead; i++) {
    const row = indexed ? indexed[i] : i;
    const block = Math.floor(row / BLOCK_ROWS);
    read.add(block);
    if (table.client[row] !== client) continue;
    matched.add(block);
    totals[table.month[row]] += table.amount[row];
    found++;
  }
  return { rowsRead, found, totals, read, matched };
}

const blockPath = (blocks: Iterable<number>) =>
  Array.from(blocks, (block) => {
    const x = (block % BLOCKS_ACROSS) * 10;
    return `M${x} ${Math.floor(block / BLOCKS_ACROSS) * 10}h8v8h-8z`;
  }).join('');
const ALL_BLOCKS = Array.from({ length: BLOCKS }, (_, i) => i);

export function QueryDemo() {
  const [table] = useState(createTable);
  const [client, setClient] = useState(CLIENTS[0]);
  const [hasIndex, setHasIndex] = useState(false);
  const [share, setShare] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animation = useRef(0);

  const run = (withIndex: boolean) => {
    cancelAnimationFrame(animation.current);
    const start = performance.now();
    const length = withIndex ? 350 : 1800;
    const step = (now: number) => {
      const next = reducedMotion.matches ? 1 : Math.min(1, Math.max(0, now - start) / length);
      setShare(next);
      if (next < 1) animation.current = requestAnimationFrame(step);
    };
    animation.current = requestAnimationFrame(step);
  };

  // Runs once by itself when it scrolls into view.
  useEffect(() => {
    const stopWatching = watchView(
      ref.current!,
      (isInView) => {
        if (!isInView) return;
        stopWatching();
        run(false);
      },
      { threshold: 0.35 }
    );
    return () => {
      stopWatching();
      cancelAnimationFrame(animation.current);
    };
  }, []);

  const { rowsRead, found, totals, read, matched } = runQuery(table, client, hasIndex, share);

  return (
    <div ref={ref} className="plain demo">
      <h4 className="text-xl leading-snug">The same query, with and without an index</h4>
      <p className="mt-1.5 max-w-[44rem] text-pretty text-muted-foreground">
        Turn the index on to see how many of {formatNumber(ROWS)} sample invoices the query has to
        read. It’s slowed down so you can follow it.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <label className="flex items-center gap-2.5 font-medium">
          Client
          <select
            value={client}
            onChange={(event) => {
              setClient(Number(event.target.value));
              run(hasIndex);
            }}
            className="h-11 rounded-md border border-input bg-background px-3 font-normal"
          >
            {CLIENTS.map((id) => (
              <option key={id}>{id}</option>
            ))}
          </select>
        </label>
        <label className="flex min-h-11 cursor-pointer items-center gap-2.5 font-medium">
          <Switch
            checked={hasIndex}
            className="dark:data-[state=unchecked]:bg-input"
            onCheckedChange={(checked) => {
              setHasIndex(checked);
              run(checked);
            }}
          />
          Index on client_id
        </label>
        <Button className="h-11 px-5 text-base" onClick={() => run(hasIndex)}>
          Run query
        </Button>
      </div>

      <code className="dark mt-5 block rounded-md bg-background px-4 py-3 font-mono text-[0.875rem] leading-relaxed text-foreground">
        SELECT month, SUM(amount) FROM invoices WHERE client_id ={' '}
        <span className="text-primary">{client}</span> GROUP BY month;
      </code>

      <p className="mt-6 flex flex-wrap items-baseline gap-x-2.5">
        <strong className="text-4xl leading-tight tracking-tight">{formatNumber(rowsRead)}</strong>
        {rowsRead === 1 ? 'row' : 'rows'} read to find {formatNumber(found)} invoices
      </p>
      <svg viewBox="0 0 478 98" aria-hidden="true" className="mt-3 w-full">
        <path d={blockPath(ALL_BLOCKS.filter((block) => !read.has(block)))} className="fill-foreground/10" />
        <path d={blockPath(read)} className="fill-chart/30" />
        <path d={blockPath(matched)} className="fill-chart" />
      </svg>
      <ul className="mt-2.5 flex flex-wrap gap-x-6 text-[0.9375rem] text-muted-foreground">
        <li className="flex items-center gap-2">
          <span className="size-3 bg-chart/30" />
          Read, 100 rows each
        </li>
        <li className="flex items-center gap-2">
          <span className="size-3 bg-chart" />
          Holds an invoice of client {client}
        </li>
      </ul>

      <h5 className="mt-7 font-medium">Invoiced per month, client {client}</h5>
      <dl className="mt-2 grid grid-cols-3 border-b md:grid-cols-6 lg:grid-cols-4 xl:grid-cols-6">
        {totals.map((total, i) => (
          <div key={MONTHS[i]} className="border-t py-2">
            <dt className="text-sm text-muted-foreground">{MONTHS[i]}</dt>
            <dd className="tabular-nums">{formatRupees(total)}</dd>
          </div>
        ))}
      </dl>
      <p role="status" className="sr-only">
        {share === 1 && `Read ${formatNumber(rowsRead)} rows to find ${found} invoices.`}
      </p>
    </div>
  );
}
