import { profile } from '@/data/resume';

/*
 * Delivers the contact form to profile.email through formsubmit.co, which needs
 * no account. The first message makes FormSubmit email that address a link to
 * confirm it. Until someone clicks the link, FormSubmit keeps the messages and
 * the form can say that they couldn't be sent.
 */

export type Message = Record<'name' | 'email' | 'subject' | 'message', string>;

const TIMEOUT = 30_000;

/** Sends the message. Only true when FormSubmit says that it accepted it. */
export async function sendMessage(message: Message) {
  try {
    const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      // Names that start with _ are settings. The other fields end up in the email.
      body: JSON.stringify({
        ...message,
        _subject: `Portfolio: ${message.subject}`,
        _template: 'table',
        // Without ? and #, so that every message comes from the same address.
        _url: window.location.origin + window.location.pathname,
      }),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    const { success } = await response.json();
    return response.ok && String(success) === 'true';
  } catch {
    return false;
  }
}

/** A link that opens the visitor's own email app with the message filled in. */
export function emailAppLink({ name, email, subject, message }: Message) {
  const body = `${message}\n\n${name}\n${email}`.replace(/\r?\n/g, '\r\n');
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
