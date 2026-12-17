import assert from "node:assert/strict";
import { test } from "node:test";

import { conflictsIn, diff, withConflicts } from "../src/changes.ts";

test("diff keeps the same lines, by their place in the new code", () => {
  const lines = diff("a\nb\nc\nd", "a\nx\nc\nd")!;
  assert.equal(
    lines.map((line) => `${line.sign}${line.text}${line.index}`).join(),
    " a0,-b1,+x1, c2, d3",
  );
});

test("withConflicts puts each change's sides between bare markers, the rest as it was", () => {
  const merged = withConflicts("a\nb\nc\n", "a\nx\nc\nd\n");
  assert.equal(merged, "a\n<<<<<<<\nb\n=======\nx\n>>>>>>>\nc\n<<<<<<<\n=======\nd\n>>>>>>>\n");
  assert.equal(conflictsIn(merged).length, 2);
});

test("conflictsIn finds a stray end or a labelled open, but not a Markdown heading", () => {
  assert.equal(conflictsIn("a\n>>>>>>>\nb").length, 1);
  assert.equal(conflictsIn("<<<<<<< x\na").length, 1);
  assert.equal(conflictsIn("Title\n=======\n").length, 0);
});
