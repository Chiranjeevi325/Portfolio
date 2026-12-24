import { createStore } from './store';

/*
 * The page opens in light colours. Visitors can switch to dark ones, and
 * index.html brings that choice back before the first paint.
 */

const STORAGE_KEY = 'colours';

export const isDark = createStore(document.documentElement.classList.contains('dark'));

export function toggleTheme() {
  const dark = !isDark.get();
  document.documentElement.classList.toggle('dark', dark);
  isDark.set(dark);
  try {
    localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
  } catch {
    // Storage is blocked, so the choice lasts for this visit only.
  }
}
