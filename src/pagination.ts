// the first, last and nearby pages, with a gap where the rest are
export const pagesShown = (page: number, pages: number): (number | "…")[] => {
  if (pages <= 7) return Array.from({ length: pages }, (_, i) => i + 1);
  const kept = [...new Set([1, page - 1, page, page + 1, pages])]
    .filter((i) => i >= 1 && i <= pages)
    .sort((a, b) => a - b);
  return kept.flatMap((i, at) => (at && i - kept[at - 1] > 1 ? ["…" as const, i] : [i]));
};
