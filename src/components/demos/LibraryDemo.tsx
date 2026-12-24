import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { createToken } from '@/lib/signing';
import { useStore } from '@/lib/store';
import { demoName, visitorName } from '@/lib/visitor';

/*
 * A library with a REST API that lives in this page. Every click goes through
 * `request`, which checks the token, changes the loans table and answers with
 * the same status codes a server would.
 */

const BOOKS = [
  { id: 1, title: 'Kanyasulkam', author: 'Gurajada Apparao' },
  { id: 2, title: 'Gitanjali', author: 'Rabindranath Tagore' },
  { id: 3, title: 'Malgudi Days', author: 'R. K. Narayan' },
  { id: 4, title: 'Wings of Fire', author: 'A. P. J. Abdul Kalam' },
];
const MEMBER_ID = 3;
const OTHER_MEMBER_ID = 8;
const LOAN_DAYS = 14;
/** As many requests as fit in the log. */
const LOG_LENGTH = 4;

interface Loan {
  id: number;
  book_id: number;
  member_id: number;
  due: string;
}

interface Exchange {
  id: number;
  method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  path: string;
  status: number;
  meaning: string;
  body: string;
}

const dayFromNow = (days: number) => new Date(Date.now() + days * 864e5).toISOString().slice(0, 10);

export function LibraryDemo() {
  const [token, setToken] = useState('');
  const member = useStore(visitorName, demoName);
  const [loans, setLoans] = useState<Loan[]>(() => [
    { id: 41, book_id: 4, member_id: OTHER_MEMBER_ID, due: dayFromNow(6) },
  ]);
  // What the page asked for to draw itself
  const [log, setLog] = useState<Exchange[]>(() => [
    { id: 2, method: 'GET', path: '/loans', status: 200, meaning: 'OK', body: JSON.stringify(loans) },
    { id: 1, method: 'GET', path: '/books', status: 200, meaning: 'OK', body: JSON.stringify(BOOKS) },
  ]);

  const answer = (exchange: Omit<Exchange, 'id' | 'body'>, body: object | string = '') =>
    setLog((previous) => [
      {
        ...exchange,
        id: previous[0].id + 1,
        body: typeof body === 'string' ? body : JSON.stringify(body),
      },
      ...previous.slice(0, LOG_LENGTH - 1),
    ]);

  const signIn = async () => {
    const created = await createToken({ sub: MEMBER_ID, name: member });
    setToken(created);
    answer({ method: 'POST', path: '/auth/login', status: 200, meaning: 'OK' }, { token: created });
  };

  const signOut = () => setToken('');

  const borrow = (book_id: number) => {
    const call = { method: 'POST', path: '/loans' } as const;
    if (!token) {
      return answer({ ...call, status: 401, meaning: 'Unauthorized' }, { error: 'Sign in first' });
    }
    const current = loans.find((loan) => loan.book_id === book_id);
    if (current) {
      return answer({ ...call, status: 409, meaning: 'Conflict' }, { error: `On loan until ${current.due}` });
    }
    const loan = {
      id: Math.max(40, ...loans.map(({ id }) => id)) + 1,
      book_id,
      member_id: MEMBER_ID,
      due: dayFromNow(LOAN_DAYS),
    };
    setLoans([...loans, loan]);
    answer({ ...call, status: 201, meaning: 'Created' }, loan);
  };

  const renew = (loan: Loan) => {
    const call = { method: 'PATCH', path: `/loans/${loan.id}` } as const;
    if (!token) {
      return answer({ ...call, status: 401, meaning: 'Unauthorized' }, { error: 'Sign in first' });
    }
    const due = dayFromNow(LOAN_DAYS * 2);
    setLoans(loans.map((other) => (other === loan ? { ...loan, due } : other)));
    answer({ ...call, status: 200, meaning: 'OK' }, { id: loan.id, due });
  };

  const giveBack = (loan: Loan) => {
    const call = { method: 'DELETE', path: `/loans/${loan.id}` } as const;
    if (!token) {
      return answer({ ...call, status: 401, meaning: 'Unauthorized' }, { error: 'Sign in first' });
    }
    setLoans(loans.filter((other) => other !== loan));
    answer({ ...call, status: 204, meaning: 'No Content' });
  };

  return (
    <div className="plain demo">
      <h4 className="text-xl leading-snug">Borrow a book through the API</h4>
      <p className="mt-1.5 max-w-[44rem] text-pretty text-muted-foreground">
        Each button sends a request to a small API running in this page. Try borrowing before you
        sign in, or a book that is already on loan.
      </p>

      <div className="mt-5 grid gap-x-8 gap-y-7 xl:grid-cols-2">
        <div>
          <div className="flex min-h-11 items-center justify-between gap-3">
            <p className="font-medium">{token ? `Signed in as ${member}` : 'Not signed in'}</p>
            <Button
              variant={token ? 'outline' : 'default'}
              className="h-11 px-5 text-base"
              onClick={token ? signOut : signIn}
            >
              {token ? 'Sign out' : `Sign in as ${member}`}
            </Button>
          </div>

          <ul className="mt-3 border-t">
            {BOOKS.map(({ id, title, author }) => {
              const loan = loans.find(({ book_id }) => book_id === id);
              const isMine = loan?.member_id === MEMBER_ID;
              return (
                <li
                  key={id}
                  className="flex min-h-[4.25rem] flex-wrap items-center justify-between gap-x-3 border-b py-2"
                >
                  <p className="leading-snug">
                    <span className="font-medium">{title}</span>
                    <br />
                    <span className="text-[0.9375rem] text-muted-foreground">
                      {loan ? `Due back ${loan.due}` : author}
                    </span>
                  </p>
                  {loan && isMine ? (
                    <div className="flex gap-2">
                      <Button variant="outline" className="h-11 px-3.5 text-base" aria-label={`Renew ${title}`} onClick={() => renew(loan)}>
                        Renew
                      </Button>
                      <Button variant="outline" className="h-11 px-3.5 text-base" aria-label={`Return ${title}`} onClick={() => giveBack(loan)}>
                        Return
                      </Button>
                    </div>
                  ) : (
                    <Button variant="outline" className="h-11 px-3.5 text-base" aria-label={`Borrow ${title}`} onClick={() => borrow(id)}>
                      Borrow
                    </Button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="min-w-0">
          <h5 className="flex min-h-11 items-center font-medium">Requests, newest first</h5>
          <ol
            role="log"
            aria-label="API requests"
            className="dark mt-3 h-[17rem] overflow-hidden rounded-md bg-background px-4 py-3.5 font-mono text-[0.875rem] leading-snug text-foreground"
          >
            {log.map(({ id, method, path, status, meaning, body }) => (
              <li key={id} className="arrives pb-3.5">
                <p className="flex flex-wrap gap-x-3">
                  {method} {path}
                  <span className={status < 400 ? 'text-good' : 'text-bad'}>
                    {status} {meaning}
                  </span>
                </p>
                {body && <p className="mt-1 truncate text-muted-foreground">{body}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>

      <h5 className="mt-7 font-medium">The loans table</h5>
      <table className="mt-2 w-full text-left text-sm tabular-nums sm:text-base">
        <thead>
          <tr className="border-b text-sm text-muted-foreground sm:text-[0.9375rem]">
            {['id', 'book_id', 'member_id', 'due'].map((column) => (
              <th key={column} scope="col" className="py-1.5 pl-0 pr-1.5 font-normal last:pr-0 sm:pr-4">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loans.map(({ id, book_id, member_id, due }) => (
            <tr key={id} className="arrives border-b">
              {[id, book_id, member_id, due].map((value, i) => (
                <td key={i} className="whitespace-nowrap py-2 pl-0 pr-1.5 last:pr-0 sm:pr-4">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
