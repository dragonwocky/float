import assert from "node:assert/strict";
import { test } from "node:test";

import { spread, type Box } from "./spread.ts";

const boxes: Box[] = Array.from({ length: 30 }, (_, i) => ({
  id: `${i}`,
  width: 100 + ((i * 137) % 500),
  height: 40 + ((i * 311) % 900),
}));

test("spreads boxes out without any overlapping", () => {
  const at = spread(boxes, {}, 50);
  for (const a of boxes) {
    for (const b of boxes.slice(boxes.indexOf(a) + 1)) {
      const [p, q] = [at[a.id], at[b.id]],
        apart =
          Math.max(q.x - p.x - a.width, p.x - q.x - b.width) >= 49
          || Math.max(q.y - p.y - a.height, p.y - q.y - b.height) >= 49;
      assert(apart, `${a.id} and ${b.id}`);
    }
  }
});

test("leaves those already placed where they are, even if they overlap", () => {
  const placed = { "3": { x: 5000, y: -20 }, "4": { x: 5001, y: -20 } },
    at = spread(boxes, placed, 50);
  assert.deepEqual([at["3"], at["4"]], [placed["3"], placed["4"]]);
  assert.equal(Object.keys(at).length, boxes.length);
  assert.deepEqual(spread([], placed, 50), {});
});

test("spreads from the middle, wherever those already placed are", () => {
  const at = spread(boxes, { "3": { x: 5000, y: -20 } }, 50);
  for (const { id } of boxes) {
    if (id !== "3") assert(Math.abs(at[id].x) < 4000 && Math.abs(at[id].y) < 4000, id);
  }
});
