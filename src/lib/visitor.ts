import { createStore } from './store';

/**
 * The visitor's name, if they typed it anywhere on the page. Every part that
 * uses a name shares it. It is never stored or sent.
 */
export const visitorName = createStore('');

/** The visitor's first name, or a sample name for the demos. */
export const demoName = (name: string) => name.trim().split(/\s+/)[0].slice(0, 14) || 'Asha';
