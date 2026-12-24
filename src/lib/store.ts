import { useSyncExternalStore } from 'react';

/** A value shared by React components and the canvas drawings, which run outside React. */
export function createStore<T>(value: T) {
  const listeners = new Set<() => void>();

  return {
    get: () => value,
    set(next: T) {
      value = next;
      listeners.forEach((listener) => listener());
    },
    subscribe(listener: () => void) {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

type Store<T> = ReturnType<typeof createStore<T>>;

/** Re-renders the component when the selected part of the store changes. */
export const useStore = <T, R>(store: Store<T>, select: (value: T) => R) =>
  useSyncExternalStore(store.subscribe, () => select(store.get()));
