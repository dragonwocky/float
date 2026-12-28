import assert from "node:assert/strict";
import { test } from "node:test";

import { arrange, type Box, type Point } from "../src/spread.ts";

const box = (id: string, height = 40) => ({ id, width: 100, height }),
  was = (boxes: Box[], at: Record<string, Point>) => ({
    boxes: new Map(boxes.map((box) => [box.id, box])),
    at,
  });

test("spreads boxes around those that have been moved, which stay", () => {
  const moved = { a: { x: 0, y: 0 }, b: { x: 10, y: 10 } },
    at = arrange([box("a"), box("b"), box("c")], moved);
  assert.deepEqual({ a: at.a, b: at.b }, moved);
  assert.ok(at.c.x >= 174 || at.c.x <= -164 || at.c.y >= 114 || at.c.y <= -104);
});

test("leaves boxes where they were, or have been moved to since, even over each other", () => {
  const boxes = [box("a"), box("b"), box("c")],
    last = was(boxes, { a: { x: 0, y: 0 }, b: { x: 300, y: 0 }, c: { x: 5, y: 5 } });
  assert.deepEqual(arrange(boxes, { b: { x: 9, y: 9 } }, last), {
    ...last.at,
    b: { x: 9, y: 9 },
  });
});

test("a resized box keeps its left edge, and the middle of its height", () => {
  const last = was([box("a", 80)], { a: { x: 5, y: 100 } });
  assert.deepEqual(arrange([{ ...box("a", 40), width: 50 }], {}, last), { a: { x: 5, y: 120 } });
});

test("puts a new box at a point, even if one by its id was moved, and others beside it", () => {
  const last = was([box("away")], { away: { x: -900, y: 0 } }),
    near = { x: 500, y: 300 },
    at = arrange([box("away"), box("a", 60), box("b")], { a: { x: 0, y: 0 } }, last, near);
  assert.deepEqual({ away: at.away, a: at.a }, { ...last.at, a: { x: 450, y: 270 } });
  // just past the gap, rather than somewhere further off
  assert.ok(Math.abs(at.b.x - 450) >= 116 || at.b.y >= 346 || at.b.y <= 214);
  assert.ok(Math.hypot(at.b.x - 450, at.b.y - 280) < 130);
});

test("without a point, puts a new box in free space", () => {
  const last = was([box("a")], { a: { x: -50, y: -20 } }),
    at = arrange([box("a"), box("b")], {}, last);
  assert.deepEqual(at.a, last.at.a);
  assert.ok(Math.abs(at.b.x + 50) >= 164 || Math.abs(at.b.y + 20) >= 104);
});

test("pushes only what's in the way, straight and as little as it can, and what that's pushed into", () => {
  const there = [box("under"), box("next"), box("away")],
    last = was(there, { under: { x: 10, y: 30 }, next: { x: 0, y: 80 }, away: { x: 400, y: 0 } });
  assert.deepEqual(arrange([...there, box("new")], {}, last, { x: 50, y: 20 }), {
    new: { x: 0, y: 0 },
    under: { x: 10, y: 56 },
    next: { x: 0, y: 112 },
    away: { x: 400, y: 0 },
  });
});

test("a box that grows pushes too", () => {
  const last = was([box("a"), box("b")], { a: { x: 0, y: 0 }, b: { x: 0, y: 60 } });
  assert.deepEqual(arrange([box("a", 80), box("b")], {}, last), {
    a: { x: 0, y: -20 },
    b: { x: 0, y: 76 },
  });
});
