import { LockKeyhole, Play } from 'lucide-react';
import { Columns } from '@/components/Columns';
import { LayerStack, type Layer } from '@/components/LayerStack';
import { perMonth } from '@/lib/invoices';
import { useStore } from '@/lib/store';
import { demoName, visitorName } from '@/lib/visitor';

const highest = Math.max(...perMonth);

const rows = (
  <div className="mini-rows">
    {[1, 2, 3, 4, 5].map((row) => (
      <span key={row} />
    ))}
  </div>
);

/** The viewer's name all over the picture, as in the working demo. */
function Watermark() {
  const viewer = useStore(visitorName, demoName);
  return (
    <div className="mini-names">
      {Array.from({ length: 12 }, (_, i) => (
        <span key={i}>{viewer}</span>
      ))}
    </div>
  );
}

/** What each project is made of, from the bottom up, by project id. */
const STACKS: Record<string, { label: string; layers: Layer[] }> = {
  profirm360: {
    label: 'Three layers: a MySQL database, a Node.js and Express.js server, and the dashboard on top',
    layers: [
      { name: 'MySQL', tone: 'coral', content: rows },
      { name: 'Node.js, Express.js', tone: 'sky', content: rows },
      { name: 'Dashboard', tone: 'sun', content: <Columns values={perMonth.map((amount) => amount / highest)} /> },
    ],
  },
  notutor: {
    label: 'A video under three layers of protection: a signed URL, a domain lock and a watermark',
    layers: [
      {
        name: 'Video',
        tone: 'ink',
        content: (
          <div className="mini-badge">
            <Play />
          </div>
        ),
      },
      { name: 'Signed URL', tone: 'blue', content: rows },
      { name: 'Domain lock', tone: 'sky', content: rows },
      { name: 'Watermark', tone: 'sun', content: <Watermark /> },
    ],
  },
  library: {
    label: 'Three layers: a MySQL database, a REST API, and JWT sign-in on top',
    layers: [
      { name: 'MySQL', tone: 'coral', content: rows },
      { name: 'REST API', tone: 'sky', content: rows },
      {
        name: 'JWT sign-in',
        tone: 'blue',
        content: (
          <div className="mini-badge">
            <LockKeyhole strokeWidth={1.5} />
          </div>
        ),
      },
    ],
  },
};

export function ProjectStack({ id }: { id: string }) {
  const stack = STACKS[id];
  return stack && <LayerStack {...stack} />;
}
