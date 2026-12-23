import { useState, type ReactNode } from 'react';

export interface DisclaimerBannerProps {
  children?: ReactNode;
  onAccept?: () => void;
}

const DEFAULT_DISCLAIMER = `This site is for general education only and is not medical advice. Cannabis type labels are shorthand, not a regulated classification, and cannabinoid ranges, terpene notes and effect tags are reported or subject to change — verify with qualified professionals and current local law before acting.`;

/**
 * DisclaimerBanner — visible disclaimer rendered on every page.
 * role='alert' makes the text announced to assistive tech on mount; tabIndex={0}
 * makes the banner focusable. Pages must render it immediately after the skip
 * link so it is the first focusable element in main content. Focus outline uses
 * high-contrast dark colors; primary (#3b82f6) is decorative (border only) and
 * never carries text, so WCAG AA contrast is preserved by the dark text on white.
 */
export default function DisclaimerBanner({ children, onAccept }: DisclaimerBannerProps) {
  const [acknowledged, setAcknowledged] = useState(false);

  function handleAccept() {
    setAcknowledged(true);
    onAccept?.();
  }

  return (
    <div
      role='alert'
      tabIndex={0}
      aria-label='Educational disclaimer'
      className='rounded-lg border-l-4 border-primary bg-surface p-4 text-slate-900 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900'
    >
      <p className='text-sm leading-relaxed'>{children ?? DEFAULT_DISCLAIMER}</p>
      {onAccept && (
        <div className='mt-2 flex flex-wrap items-center gap-3'>
          <button
            type='button'
            onClick={handleAccept}
            className='rounded-md border border-slate-300 bg-surface px-3 py-1.5 text-sm font-medium text-slate-900 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900'
          >
            {acknowledged ? 'Acknowledged' : 'Acknowledge'}
          </button>
          {acknowledged && (
            <span className='text-sm text-muted'>Acknowledged — the disclaimer still applies to all content.</span>
          )}
        </div>
      )}
      <span aria-live='polite' aria-atomic='true' className='sr-only'>
        {acknowledged ? 'Disclaimer acknowledged.' : ''}
      </span>
    </div>
  );
}
