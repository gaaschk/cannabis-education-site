/**
 * Reusable inline educational disclaimer.
 * Contract: no props; returns a <p> with class 'disclaimer' containing the
 * mandated text. Styling is owned by the design-system tokens / global CSS
 * (className 'disclaimer'), so do not add inline styles here.
 */
export function Disclaimer() {
  return (
    <p className="disclaimer" role="note">
      This content is educational and not medical advice.
    </p>
  );
}
