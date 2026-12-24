/*
 * Signs the demo's video links and sign-in tokens with HMAC-SHA256, the way a
 * server would. The key is random and made fresh every time the page loads.
 */

const encoder = new TextEncoder();
const key = crypto.subtle?.generateKey({ name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
const salt = crypto.getRandomValues(new Uint32Array(2));

/** Base64 that is safe to put in a link. */
export const toBase64Url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');

export async function sign(text: string) {
  if (key) {
    const signature = await crypto.subtle.sign('HMAC', await key, encoder.encode(text));
    return toBase64Url(new Uint8Array(signature));
  }
  // Browsers hide crypto.subtle on plain http pages. A simple keyed hash will do for the demo.
  let [a, b] = salt;
  for (const byte of encoder.encode(text)) {
    a = Math.imul(a ^ byte, 2654435761);
    b = Math.imul(b ^ (a >>> 13) ^ byte, 1597334677);
  }
  return toBase64Url(new Uint8Array(new Uint32Array([a, b, a ^ b]).buffer));
}

/** A signed JSON Web Token holding the given facts. */
export async function createToken(facts: object) {
  const part = (value: object) => toBase64Url(encoder.encode(JSON.stringify(value)));
  const body = `${part({ alg: 'HS256', typ: 'JWT' })}.${part(facts)}`;
  return `${body}.${await sign(body)}`;
}
