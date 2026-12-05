import assert from "node:assert/strict";
import { test } from "node:test";

import { edge } from "./origin.ts";

const anchor = { top: 100, bottom: 130 };

test("pops from the edge touching the anchor", () => {
  assert.equal(edge({ top: 134, bottom: 300 }, anchor), "top");
  // flipped above
  assert.equal(edge({ top: -70, bottom: 96 }, anchor), "bottom");
});
