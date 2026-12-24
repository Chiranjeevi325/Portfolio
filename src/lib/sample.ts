/** Helpers for the made-up data in the demos. */

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** Random numbers from 0 to 1 that come out the same for every visitor. */
export const seededRandom = (seed: number) => () =>
  (seed = (seed * 16807) % 2147483647) / 2147483647;

export const formatNumber = (value: number) => value.toLocaleString('en-IN');

export const formatRupees = (value: number) => `₹${formatNumber(value)}`;
