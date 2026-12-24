import { MONTHS, seededRandom } from './sample';

/** Made-up invoices for the sample dashboard and the drawing of it. */

const CLIENTS = ['Asha Traders', 'Kiran Stores', 'Meera Textiles', 'Nila Foods', 'Ravi Motors', 'Varun Prints'];

export interface Invoice {
  id: number;
  client: string;
  month: number;
  day: number;
  amount: number;
  status: 'Paid' | 'Due' | 'Overdue';
}

/** A year of invoices, newest first. Only the last months still have some to pay. */
function createInvoices() {
  const random = seededRandom(11);
  const invoices: Invoice[] = [];
  for (let month = 0; month < 12; month++) {
    const count = 6 + Math.floor(random() * 4);
    for (let i = 0; i < count; i++) {
      const luck = random();
      invoices.push({
        id: invoices.length,
        client: CLIENTS[Math.floor(random() * CLIENTS.length)],
        month,
        day: 1 + Math.floor(((i + random()) / count) * 20),
        amount: 22_000 + Math.floor(random() * 640) * 100,
        status: month < 10 ? (luck < 0.94 ? 'Paid' : 'Overdue') : luck < 0.5 ? 'Paid' : luck < 0.85 ? 'Due' : 'Overdue',
      });
    }
  }
  return invoices.reverse();
}

export const invoices = createInvoices();

/** What was invoiced, paid and is overdue in a list of invoices. */
export function getTotals(list: Invoice[]) {
  const sum = (status?: Invoice['status']) =>
    list.reduce((total, invoice) => total + (status && invoice.status !== status ? 0 : invoice.amount), 0);
  return [
    { label: 'Invoiced', amount: sum() },
    { label: 'Paid', amount: sum('Paid') },
    { label: 'Overdue', amount: sum('Overdue') },
  ];
}

export const perMonth = MONTHS.map((_, month) =>
  getTotals(invoices.filter((invoice) => invoice.month === month))[0].amount
);
