import React from 'react';

export const ComparisonTable = ({ strains, needsSourceFlags }) => {
  const renderCell = (strain, field) => {
    const value = strain[field];
    const missing = value === undefined || value === null || value === '';
    if (missing) {
      return '<td aria-live="polite">[NEEDS SOURCE]</td>';
    }
    return '<td>' + value + '</td>';
  };

  const headers = ['Reported type', 'THC range', 'CBD range', 'Terpenes', 'Flavours', 'Commonly reported effects'];
  const rows = strains.map((strain, sIndex) => {
    const needsSource = needsSourceFlags ? needsSourceFlags[sIndex] : [];
    const cells = headers.map((header, hIndex) => {
      const fieldMap = {
        'Reported type': 'type',
        'THC range': 'thc_range',
        'CBD range': 'cbd_range',
        'Terpenes': 'terpenes',
        'Flavours': 'flavours',
        'Commonly reported effects': 'effects'
      };
      const field = fieldMap[header];
      return renderCell(strain, field);
    });
    return '<tr>' + cells.join('') + '</tr>';
  });

  const table = '<table role="table" aria-label="Strain comparison" class="comparison-table">' +
    '<thead>' +
      '<tr>' +
        headers.map(h => '<th>' + h + '</th>').join('') +
      '</tr>' +
    '</thead>' +
    '<tbody>' + rows.join('') + '</tbody>' +
  '</table>';

  return '<div class="comparison-wrapper">' + table + '</div>';
};