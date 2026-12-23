import React from "react";

interface ComparisonTableProps {
  strains: Array<{
    name: string;
    type: string;
    thcRange: string;
    cbdRange: string;
    terpenes: string[];
    flavours: string[];
    effects: string[];
    description: string;
  }>;
}

const rowLabels = [
  "Reported type",
  "THC range",
  "CBD range",
  "Commonly reported effects",
  "Flavour notes",
  "Terpenes"
] as const;

const renderCellValue = (
  value: string | string[] | undefined,
  hasSource: boolean
) => {
  if (value === undefined || value === null || value === "") {
    return (
      <span className="needs-source" aria-live="polite">[NEEDS SOURCE]</span>
    );
  }
  if (Array.isArray(value)) {
    if (value.length === 0) {
      return (
        <span className="needs-source" aria-live="polite">[NEEDS SOURCE]</span>
      );
    }
    return (
      <div className="tags">
        {value.map((item, i) => (
          <span key={i} className="tag" role="button" tabindex="0" aria-label="{item}">
            {item}
          </span>
        ))}
      </div>
    );
  }
  return <div className="value">{value}</div>;
};

export const ComparisonTable: React.FC<ComparisonTableProps> = ({ strains }) => {
  const strainCount = strains.length;

  return (
    <table
      role="table"
      aria-label="Strain comparison"
      className="comparison-table"
      style={{ width: "100%" }}
    >
      <thead>
        <tr>
          <th colSpan={strainCount} className="sticky-header">
            <div style={{ display: "flex", gap: "1rem" }}>
              {Array.from({ length: strainCount }, (_, i) => (
                <div style={{ flex: 1, textAlign: "center" }}>
                  <span className="strain-col-label" style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    Strain {i + 1}
                  </span>
                </div>
              ))}
            </div>
          </th>
        </tr>
      </thead>
      <tbody>
        {rowLabels.map((label, rowIdx) => (
          <tr key={rowIdx} style={{ display: "flex" }}>
            <th style={{ width: "20%", padding: "0.75rem", fontWeight: "500" }} className="sticky-label">{label}</th>
            {Array.from({ length: strainCount }, (_, colIdx) => (
              <td
                key={colIdx}
                style={{ padding: "0.75rem", borderBottom: "1px solid #e2e8f0" }}
              >
                {renderCellValue(
                  // Each strain provides data for this row position
                  // We'll map based on row index
                  strains[colIdx]?.type === rowLabels[rowIdx]
                    ? strains[colIdx].type
                    : rowIdx === 1
                      ? strains[colIdx].thcRange
                      : rowIdx === 2
                        ? strains[colIdx].cbdRange
                        : rowIdx === 3
                          ? strains[colIdx].effects
                          : rowIdx === 4
                            ? strains[colIdx].flavours
                            : strains[colIdx].terpenes,
                  strains[colIdx].type !== undefined && strains[colIdx].type !== ""
                    ,
                  false
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

// Helper to get field by row index
const getFieldValue = (strain: any, rowIdx: number): string | string[] | undefined => {
  switch (rowIdx) {
    case 0:
      return strain.type;
    case 1:
      return strain.thcRange;
    case 2:
      return strain.cbdRange;
    case 3:
      return strain.effects;
    case 4:
      return strain.flavours;
    case 5:
      return strain.terpenes;
    default:
      return undefined;
  }
};

// Re-export for use in render (inline for simplicity)
// The renderCellValue logic is embedded above for self-containment
 return null; // unreachable but satisfies strict checking
};
