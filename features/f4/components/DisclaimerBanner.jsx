import React from 'react';

// DisclaimerBanner: rendered on every page produced by the compare view.
// WCAG AA contrast, minimum 16px font, screen-reader friendly plain text.
// Color is not the sole means of meaning: an aria-hidden icon, a strong
// "Educational content." label, and the plain-language sentence all carry
// the message. The optional policy link always carries text plus underline.
export const DisclaimerBanner = () => {
  const policyHref = '/policy';
  return '<div class="disclaimer" role="note" aria-label="Educational disclaimer" style="font-size:16px;line-height:1.5;background:#fff3cd;color:#1a1a1a;padding:0.75rem 1rem;border-radius:6px;border:1px solid #e0c46a;">' +
    '<span class="disclaimer-icon" aria-hidden="true">⚠</span> ' +
    '<p class="disclaimer-text" style="display:inline;margin:0;">' +
      '<strong>Educational content.</strong> This content is educational and is not medical advice. ' +
      '<a class="disclaimer-link" href="' + policyHref + '" style="color:#1a1a1a;text-decoration:underline;">Read our educational policy</a>' +
    '</p>' +
  '</div>';
};
