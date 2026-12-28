type Point = { x: number; y: number };
type Box = { id: string; width: number; height: number };
type Placed = Box & Point;
type Points = Record<string, Point>;

// between items
const GAP = 64,
  // around those put near a point, so they're closer to it, and between them and those they push
  NEAR_GAP = 16;

const points = (boxes: Placed[]): Points =>
  Object.fromEntries(boxes.map(({ id, x, y }) => [id, { x, y }]));

const clear = (a: Placed, b: Placed, gap: number) =>
  a.x >= b.x + b.width + gap
  || b.x >= a.x + a.width + gap
  || a.y >= b.y + b.height + gap
  || b.y >= a.y + a.height + gap;

// spreads boxes out from a point, or the middle, largest first, around any already placed
const spread = (boxes: Box[], placed: Points, from?: Point) => {
  const gap = from ? NEAR_GAP : GAP,
    taken = boxes
      .filter(({ id }) => placed[id])
      .map((box): Placed => ({ ...box, ...placed[box.id] })),
    free = boxes
      .filter(({ id }) => !placed[id])
      .sort((a, b) => b.width * b.height - a.width * a.height);
  for (const box of free) {
    // along a spiral to the first place it fits: tight around a point, to be as close as it can be,
    // or loose, and wider than it's tall as screens are
    for (let angle = 0; ; angle += 0.2) {
      const to = {
        ...box,
        x: Math.round((from?.x ?? 0) + (from ? 2 : 24) * angle * Math.cos(angle) - box.width / 2),
        y: Math.round((from?.y ?? 0) + (from ? 2 : 14) * angle * Math.sin(angle) - box.height / 2),
      };
      if (!taken.every((other) => clear(to, other, gap))) continue;
      taken.push(to);
      break;
    }
  }
  return points(taken);
};

// pushes boxes out of the way of others, by their ids, each straight to the nearest place that's
// clear, and what's there on in turn. the rest stay where they are, even over each other, as
// they've been dragged there
const push = (boxes: Box[], at: Points, by: string[]) => {
  const all = new Map(boxes.map((box): [string, Placed] => [box.id, { ...box, ...at[box.id] }])),
    // those that aren't pushed, or not again
    fixed: Placed[] = [],
    fix = (box: Placed) => {
      const fits = (at: Point) => {
          const to = { ...box, ...at };
          return fixed.every((other) => clear(to, other, NEAR_GAP));
        },
        far = ({ x, y }: Point) => Math.abs(x - box.x) + Math.abs(y - box.y),
        beside = (other: Placed) => [
          { x: other.x + other.width + NEAR_GAP, y: box.y },
          { x: other.x - box.width - NEAR_GAP, y: box.y },
          { x: box.x, y: other.y + other.height + NEAR_GAP },
          { x: box.x, y: other.y - box.height - NEAR_GAP },
        ],
        // past the furthest of them is always clear
        to = fits(box)
          ? box
          : fixed
              .flatMap(beside)
              .sort((a, b) => far(a) - far(b))
              .find(fits)!;
      all.delete(box.id);
      fixed.push({ ...box, ...to });
    };
  for (const id of by) fix(all.get(id)!);
  // grows as it goes, by those it pushes
  for (const other of fixed) {
    for (const box of all.values()) if (!clear(box, other, NEAR_GAP)) fix(box);
  }
  return points([...fixed, ...all.values()]);
};

// where boxes go: spread out around those that have been moved, or, given how they were last, left
// there with new ones added near a point, or the middle, pushing only what's in the way
const arrange = (
  boxes: Box[],
  moved: Points,
  last?: { boxes: Map<string, Box>; at: Points },
  near?: Point,
) => {
  if (!last) return spread(boxes, moved);
  const at = { ...last.at, ...moved },
    fresh = boxes.filter(({ id }) => !last.boxes.has(id)),
    grown: Box[] = [];
  for (const box of boxes) {
    const was = last.boxes.get(box.id);
    if (!was) continue;
    // its left edge stays put, and the middle of its height
    const { x, y } = at[box.id];
    at[box.id] = { x, y: y + (was.height - box.height) / 2 };
    if (box.width > was.width || box.height > was.height) grown.push(box);
  }
  return push(
    boxes,
    near ? { ...at, ...spread(fresh, {}, near) } : spread(boxes, at),
    // new ones first, as they stay where they're put
    [...fresh, ...grown].map(({ id }) => id),
  );
};

export { arrange, type Box, type Point };
