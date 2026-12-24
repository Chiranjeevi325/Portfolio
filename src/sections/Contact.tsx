import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, CircleAlert, CircleCheck, Copy, FileText, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { profile } from '@/data/resume';
import { emailAppLink, sendMessage, type Message } from '@/lib/contact';
import { useStore } from '@/lib/store';
import { visitorName } from '@/lib/visitor';

const address = (url: string) => url.replace(/^https:\/\/(www\.)?/, '');

const details = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}`, copy: true },
  { icon: Phone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, copy: true },
  { icon: Linkedin, label: 'LinkedIn', value: address(profile.linkedin), href: profile.linkedin },
  { icon: Github, label: 'GitHub', value: address(profile.github), href: profile.github },
  { icon: FileText, label: 'Resume', value: 'Download resume (PDF)', href: profile.resume, download: true },
];

const fieldStyle = 'mt-2 bg-card text-base font-normal shadow-none dark:bg-card md:text-base';

const localTime = new Intl.DateTimeFormat('en-IN', {
  timeZone: profile.timeZone,
  hour: 'numeric',
  minute: '2-digit',
});

function LocalTime() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(timer);
  }, []);

  return localTime.format(now);
}

const readForm = (form: HTMLFormElement) => Object.fromEntries(new FormData(form)) as Message;

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'ready' | 'sending' | 'sent' | 'failed'>('ready');
  const [copied, setCopied] = useState('');
  const visitor = useStore(visitorName, (name) => name);

  const handleCopy = async (label: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    setStatus('sending');
    const isSent = await sendMessage(readForm(form));
    setStatus(isSent ? 'sent' : 'failed');
    if (isSent) form.reset();
  };

  const openEmailApp = () => {
    window.location.href = emailAppLink(readForm(formRef.current!));
  };

  return (
    <section id="contact" className="blue band bg-background text-foreground">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 className="title">Get in touch</h2>
          <p className="mt-5 max-w-[32rem] text-pretty text-xl leading-normal sm:text-2xl sm:leading-normal">
            Have a role or a project in mind? {profile.availability}
          </p>

          <dl className="mt-8 grid gap-1">
            {details.map(({ icon: Icon, label, value, href, copy, download }) => (
              <div key={label} className="flex items-center gap-4">
                <dt className="grid size-11 shrink-0 place-items-center rounded-full bg-secondary">
                  <Icon aria-hidden="true" className="size-5" />
                  <span className="sr-only">{label}</span>
                </dt>
                <dd className="flex min-w-0 flex-1 items-center gap-2">
                  <a
                    href={href}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    download={download}
                    className="py-2.5 font-medium leading-snug underline-offset-4 [overflow-wrap:anywhere] hover:underline"
                  >
                    {/* A long address breaks before the @ */}
                    {value.split(/(?=@)/).flatMap((part, i) => (i ? [<wbr key={part} />, part] : part))}
                  </a>
                  {copy && (
                    <button
                      type="button"
                      onClick={() => handleCopy(label, value)}
                      aria-label={`Copy ${label.toLowerCase()}`}
                      className="grid size-11 shrink-0 place-items-center rounded-full transition-colors hover:bg-secondary"
                    >
                      {copied === label ? <Check className="size-5 text-good" /> : <Copy className="size-5" />}
                    </button>
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-muted-foreground">
            It’s <LocalTime /> in {profile.location.split(',')[0]} right now.
          </p>
          <p aria-live="polite" className="sr-only">
            {copied && `${copied} copied`}
          </p>
        </div>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="plain -mx-3 grid content-start gap-5 rounded-3xl bg-card p-5 text-card-foreground sm:mx-0 sm:grid-cols-2 sm:rounded-[2rem] sm:p-9"
        >
          <label className="font-semibold">
            Your name
            <Input
              name="name"
              autoComplete="name"
              spellCheck={false}
              required
              value={visitor}
              onChange={(event) => visitorName.set(event.target.value)}
              className={`h-12 ${fieldStyle}`}
            />
          </label>
          <label className="font-semibold">
            Your email
            <Input type="email" name="email" autoComplete="email" required className={`h-12 ${fieldStyle}`} />
          </label>
          <label className="font-semibold sm:col-span-2">
            Subject
            <Input name="subject" autoComplete="off" required className={`h-12 ${fieldStyle}`} />
          </label>
          <label className="font-semibold sm:col-span-2">
            Message
            <Textarea name="message" required rows={6} className={`min-h-40 ${fieldStyle}`} />
          </label>
          {/* People never see this field, so only spam programs fill it in. */}
          <input name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
            <Button
              type="submit"
              aria-disabled={status === 'sending'}
              className="h-14 w-full px-8 text-lg aria-disabled:opacity-60 sm:w-auto"
            >
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </Button>
            <div role="status" className="min-w-56 flex-1 text-base leading-snug">
              {status === 'sent' ? (
                <p className="flex gap-2">
                  <CircleCheck aria-hidden="true" className="size-5 shrink-0 text-good" />
                  Message sent. Thank you for reaching out, I’ll get back to you soon.
                </p>
              ) : status === 'failed' ? (
                <p className="flex gap-2">
                  <CircleAlert aria-hidden="true" className="size-5 shrink-0 text-bad" />
                  <span>
                    Your message couldn’t be sent.{' '}
                    <button type="button" onClick={openEmailApp} className="link">
                      Send it from your email app
                    </button>{' '}
                    instead.
                  </span>
                </p>
              ) : (
                <p className="text-muted-foreground">Delivered to my inbox by FormSubmit.</p>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
