import assert from "node:assert/strict";
import { test } from "node:test";

import { contrast } from "./contrast.ts";

test("contrast runs from 1 to 21, in either order", () => {
  assert.equal(contrast([0, 0, 0], [255, 255, 255]), 21);
  assert.equal(contrast([255, 255, 255], [0, 0, 0]), 21);
  assert.equal(contrast([118, 118, 118], [118, 118, 118]), 1);
  // #767676 on white is the lightest grey that passes AA
  assert.ok(Math.abs(contrast([118, 118, 118], [255, 255, 255]) - 4.54) < 0.01);
});
