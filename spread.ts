type Point = { x: number; y: number };
type Box = { id: string; width: number; height: number };

// spreads boxes out from the middle, largest first, around any already placed
const spread = (boxes: Box[], placed: Record<string, Point>, gap: number) => {
  const taken = boxes
      .filter(({ id }) => placed[id])
      .map((box): Box & Point => ({ ...box, ...placed[box.id] })),
    middle = (from: "x" | "y", size: "width" | "height") =>
      taken.reduce((sum, box) => sum + box[from] + box[size] / 2, 0) / (taken.length || 1),
    start = { x: middle("x", "width"), y: middle("y", "height") };
  const free = boxes
    .filter(({ id }) => !placed[id])
    .sort((a, b) => b.width * b.height - a.width * a.height);
  for (const box of free) {
    // along a spiral, wider than it's tall as screens are, to the first place it fits
    for (let angle = 0; ; angle += 0.2) {
      const x = start.x + 24 * angle * Math.cos(angle) - box.width / 2,
        y = start.y + 14 * angle * Math.sin(angle) - box.height / 2,
        fits = taken.every(
          (other) =>
            x >= other.x + other.width + gap
            || other.x >= x + box.width + gap
            || y >= other.y + other.height + gap
            || other.y >= y + box.height + gap,
        );
      if (!fits) continue;
      taken.push({ ...box, x: Math.round(x), y: Math.round(y) });
      break;
    }
  }
  return Object.fromEntries(taken.map(({ id, x, y }) => [id, { x, y }]));
};

export { spread, type Box, type Point };
