import React from "react";
import { parseCompareIds, filterValidStrainIds } from "../../utils/compare";
import strainsData from "../../data/strains.json";
import { ComparisonTable } from "../components/ComparisonTable";
import { EmptyState } from "../components/EmptyState";
import { DisclaimerBanner } from "../components/DisclaimerBanner";

export const compareHandler = (req: { query: { ids?: string } }): JSX => {
  const { ids } = req.query;
  const rawIds = parseCompareIds(ids, 3);
  const validIdsSet = new Set(strainsData.map((s: any) => s.id));
  const validIds = filterValidStrainIds(rawIds, validIdsSet);
  const validStrains = validIds.map((id: string) => strainsData.find((s: any) => s.id === id)).filter(Boolean);

  if (validStrains.length === 0) {
    return (
      <div>
        <EmptyState mode="no-strains" />
        <DisclaimerBanner />
      </div>
    );
  }

  if (validStrains.length < 2) {
    return (
      <div>
        <EmptyState mode="selection" />
        <DisclaimerBanner />
      </div>
    );
  }

  const threeStrains = validStrains.slice(0, 3);

  return (
    <div>
      <ComparisonTable strains={threeStrains} />
      <DisclaimerBanner />
    </div>
  );
};