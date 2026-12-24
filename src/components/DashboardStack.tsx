import { useState } from 'react';
import { Columns } from '@/components/Columns';
import { LayerStack, type Layer } from '@/components/LayerStack';
import { getTotals, invoices, perMonth } from '@/lib/invoices';
import { formatRupees, MONTHS } from '@/lib/sample';

/*
 * The sample dashboard taken apart: its tags, its styles and its data, each on
 * a layer of its own. The names are the ones the intro in resume.ts uses.
 */

const totals = getTotals(invoices);
const latest = invoices.slice(0, 3);
const highest = Math.max(...perMonth);

const tags = (
  <div className="mini is-tags">
    <div className="mini-head">&lt;header&gt;</div>
    <div className="mini-totals">
      {totals.map(({ label }) => (
        <span key={label}>&lt;dl&gt;</span>
      ))}
    </div>
    <div className="mini-chart">&lt;figure&gt;</div>
    <div className="mini-list">
      {latest.map(({ id }) => (
        <span key={id}>&lt;li&gt;</span>
      ))}
    </div>
  </div>
);

const styles = (
  <div className="mini is-styles">
    <div className="mini-head">Invoices</div>
    <div className="mini-totals">
      {totals.map(({ label }) => (
        <span key={label}>{label}</span>
      ))}
    </div>
    <div className="mini-chart">
      {MONTHS.map((month) => (
        <i key={month} />
      ))}
    </div>
    <div className="mini-list">
      {latest.map(({ id }) => (
        <span key={id} />
      ))}
    </div>
  </div>
);

/** The finished figures. Pointing at a column shows that month's total. */
function Data() {
  const [month, setMonth] = useState<number | null>(null);

  return (
    <div className="mini is-data">
      <div className="mini-head">Sample data, 2026</div>
      <div className="mini-totals">
        {totals.map(({ label, amount }, i) => {
          const isMonth = i === 0 && month !== null;
          return (
            <span key={label} className={isMonth ? 'is-pointed' : ''}>
              <small>{isMonth ? MONTHS[month] : label}</small>
              {formatRupees(isMonth ? perMonth[month] : amount)}
            </span>
          );
        })}
      </div>
      <div className="mini-chart">
        <Columns values={perMonth.map((amount) => amount / highest)} pointed={month} onPoint={setMonth} />
      </div>
      <div className="mini-list">
        {latest.map(({ id, client, status }) => (
          <span key={id}>
            {client}
            <em>{status}</em>
          </span>
        ))}
      </div>
    </div>
  );
}

const LAYERS: Layer[] = [
  { name: 'HTML5', tone: 'coral', content: tags },
  { name: 'CSS3', tone: 'sky', content: styles },
  { name: 'JavaScript', tone: 'sun', content: <Data /> },
];

export function DashboardStack({ picked }: { picked: string | null }) {
  return (
    <LayerStack
      label="A dashboard taken apart into three layers: HTML5 with its structure, CSS3 with its styles and JavaScript with its data"
      layers={LAYERS}
      picked={picked}
    />
  );
}
