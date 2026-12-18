import assert from "node:assert/strict";
import { test } from "node:test";

import { conflictsIn, diff, splitDiff, splitMerge, withConflicts } from "../src/changes.ts";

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

test("splitMerge takes each side of git's markers, labelled or not, leaving a diff3 base out", () => {
  const merged = "a\n<<<<<<< HEAD\nb\n||||||| base\no\n=======\nx\n>>>>>>> feature\nc\n";
  assert.deepEqual(splitMerge(merged), { current: "a\nb\nc\n", incoming: "a\nx\nc\n" });
  assert.deepEqual(splitMerge(withConflicts("a\nb\n", "a\nc\nd\n")), {
    current: "a\nb\n",
    incoming: "a\nc\nd\n",
  });
  assert.throws(() => splitMerge("<<<<<<<\nb\n=======\n"));
});

test("splitDiff gives each file of a full-context diff, by path", () => {
  const patch = `diff --git a/x.txt b/x.txt
index 1..2 100644
--- a/x.txt
+++ b/x.txt
@@ -1,3 +1,3 @@
 a
-b
+B
 c
diff --git a/old.txt b/new.txt
similarity index 100%
rename from old.txt
rename to new.txt
diff --git a/y.txt b/y.txt
new file mode 100644
--- /dev/null
+++ b/y.txt
@@ -0,0 +1,2 @@
+one
+two
\\ No newline at end of file
`;
  assert.deepEqual(splitDiff(patch), [
    { path: "x.txt", current: "a\nb\nc\n", incoming: "a\nB\nc\n" },
    { path: "y.txt", current: "", incoming: "one\ntwo" },
  ]);
});

test("splitDiff refuses hunks with lines between them, rather than giving part of a file", () => {
  const patch = "--- a/x\n+++ b/x\n@@ -1,2 +1,2 @@\n a\n-b\n+B\n@@ -9,2 +9,2 @@\n i\n-j\n+J\n";
  assert.throws(() => splitDiff(patch), /full context/);
  assert.throws(() => splitDiff("--- a/x\n+++ b/x\n@@ -4,2 +4,2 @@\n d\n-e\n+E\n"), /full context/);
});
