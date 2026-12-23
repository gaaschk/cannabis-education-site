import React from "react";

interface CompareCardProps {
  name: string;
  type: string;
  thcRange: string;
  cbdRange: string;
  terpenes: string[];
  flavours: string[];
  effects: string[];
  description: string;
}

export const CompareCard: React.FC<CompareCardProps> = ({
  name,
  type,
  thcRange,
  cbdRange,
  terpenes,
  flavours,
  effects,
  description,
}) => {
  const renderCell = (label: string, value: string | string[] | undefined) => {
    if (!value) {
      return <span className="needs-source" aria-live="polite">[NEEDS SOURCE]</span>;
    }
    if (Array.isArray(value)) {
      if (value.length === 0) {
        return <span className="needs-source" aria-live="polite">[NEEDS SOURCE]</span>;
      }
      return (
        <div>
          {value.map((item, i) => (
            <span key={i} className="tag">
              {item}
            </span>
          ))}
        </div>
      );
    }
    return <div>{value}</div>;
  };

  return (
    <article className="compare-card" aria-label={"Strain comparison: " + name}>
      <header>
        <h3 className="strain-name">{name}</h3>
      </header>
      <section className="details">
        <div className="row">
          <span className="label">Reported type</span>
          <span className="value">{type || "[NEEDS SOURCE]"}</span>
        </div>
        <div className="row">
          <span className="label">THC range</span>
          {renderCell("THC range", thcRange)}
        </div>
        <div className="row">
          <span className="label">CBD range</span>
          {renderCell("CBD range", cbdRange)}
        </div>
        <div className="row">
          <span className="label">Commonly reported effects</span>
          {renderCell("effects", effects)}
        </div>
        <div className="row">
          <span className="label">Flavour notes</span>
          {renderCell("flavours", flavours)}
        </div>
        <div className="row">
          <span className="label">Terpenes</span>
          {renderCell("terpenes", terpenes)}
        </div>
      </section>
      <p className="description">{description}</p>
    </article>
  );
};