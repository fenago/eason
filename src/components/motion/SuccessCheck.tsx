/**
 * Success tick for form confirmation states: the circle and check draw themselves once (stroke-dashoffset,
 * CSS keyframes in motion.css). The resting state IS the drawn tick, so reduced motion (animations off)
 * shows the final icon immediately. Decorative — the status text next to it carries the meaning.
 */
export function SuccessCheck() {
  return (
    <svg className="success-check" viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false">
      <circle className="success-check__ring" cx="14" cy="14" r="12" pathLength="1" />
      <path className="success-check__tick" d="M8.5 14.5l3.8 3.8 7.2-8" pathLength="1" />
    </svg>
  );
}
