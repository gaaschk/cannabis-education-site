/**
 * Parses comma-separated strain IDs from URL query parameters.
 * Deduplicates while preserving URL order, limits to maxValid count.
 * @param ids Comma-separated strain IDs from URL
 * @param maxValid Maximum number of IDs to keep (typically 3)
 * @returns Array of deduped, limited strain IDs
 */
export function parseCompareIds(ids: string, maxValid: number): string[] {
  if (!ids) return [];

  const parts = ids.split(',')
    .map(id => id.trim())
    .filter(id => id.length > 0);

  // Dedupe while preserving order (keep first occurrence)
  const seen = new Set<string>();
  const deduped: string[] = [];

  for (const id of parts) {
    if (!seen.has(id) && id) {
      seen.add(id);
      deduped.push(id);
    }
  }

  return deduped.slice(0, maxValid);
}

/**
 * Filters an array of strain IDs, keeping only those present in the valid dataset.
 * @param ids Array of strain IDs to filter
 * @param validIds Set of valid strain IDs from the dataset
 * @returns Array of IDs that exist in the valid dataset
 */
export function filterValidStrainIds(ids: string[], validIds: Set<string>): string[] {
  return ids.filter(id => validIds.has(id));
}
