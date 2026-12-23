import React from 'react';

export const EmptyState = ({ message, linkText, linkHref }) => {
  const button = '<a ' + 'href="' + linkHref + '" class="browse-link" tabindex="0">' + linkText + '</a>';
  const empty = '<div class="empty-state" role="region" aria-live="polite">' + message + ' ' + button + '</div>';
  return empty;
};