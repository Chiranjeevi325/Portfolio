/** Calls back whenever the element comes into view or leaves it. Returns a stop function. */
export function watchView(
  element: Element,
  onChange: (isInView: boolean) => void,
  options?: IntersectionObserverInit
) {
  const observer = new IntersectionObserver((entries) => {
    // Several changes can arrive at once. Only the last one is still true.
    onChange(entries[entries.length - 1].isIntersecting);
  }, options);
  observer.observe(element);
  return () => observer.disconnect();
}
