/** The site's mark: three layers, like the drawing at the top of the page. */
export function Mark() {
  return (
    <svg viewBox="0 0 28 24" aria-hidden="true" className="h-6 w-7 shrink-0">
      <path d="M14 10l13 7-13 7-13-7z" fill="#ff7446" />
      <path d="M14 5l13 7-13 7-13-7z" fill="#9dbbff" />
      <path d="M14 0l13 7-13 7-13-7z" fill="#ffd23f" />
    </svg>
  );
}
