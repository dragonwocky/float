import assert from "node:assert/strict";
import { test } from "node:test";

import { pagesShown } from "../src/pagination.ts";

test("pagesShown leaves a gap either side of the nearby pages", () => {
  assert.equal(pagesShown(5, 10).join(), "1,…,4,5,6,…,10");
});

test("pagesShown has no page before the first", () => {
  assert.equal(pagesShown(1, 10).join(), "1,2,…,10");
});
