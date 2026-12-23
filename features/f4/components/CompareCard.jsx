import React from 'react';

export const CompareCard = ({ strain, showNeedsSource }) => {
  const renderField = (label, value) => {
    if (!value) {
      const aria = showNeedsSource ? ' aria-live="polite"' : '';
      return '<p' + aria + '>[NEEDS SOURCE]</p>';
    }
    return '<p>' + value + '</p>';
  };
  const card = '<div class="compare-card" role="region" aria-label="Comparison: ' + strain.name + '">' +
    '<h2>' + strain.name + '</h2>' +
    '<p><strong>Type:</strong> ' + renderField('type', strain.type) + '</p>' +
    '<p><strong>THC Range:</strong> ' + renderField('thc_range', strain.thc_range) + '</p>' +
    '<p><strong>CBD Range:</strong> ' + renderField('cbd_range', strain.cbd_range) + '</p>' +
    (strain.terpenes && strain.terpenes.length > 0 ?
      '<p><strong>Terpenes:</strong> ' + strain.terpenes.join(', ') + '</p>' :
      renderField('terpenes', null)) +
    (strain.flavours && strain.flavours.length > 0 ?
      '<p><strong>Flavours:</strong> ' + strain.flavours.join(', ') + '</p>' :
      renderField('flavours', null)) +
    '<p><strong>Effects:</strong> ' + renderField('effects', strain.effects) + '</p>' +
    '<p><strong>Description:</strong> ' + renderField('description', strain.description) + '</p>' +
  '</div>';
  return card;
};