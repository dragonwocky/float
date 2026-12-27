import assert from "node:assert/strict";
import { test } from "node:test";

import { createTypeahead } from "../src/typeahead.ts";

const items = ["Mail", "Sales", "Search", "Settings", "Users"];
// types each key 100ms after the last, from the item it left off at
const type = (keys: string, at = -1) => {
  const find = createTypeahead((item: string) => item);
  [...keys].forEach((key, i) => {
    const found = find(items, at, { key, timeStamp: 1000 + i * 100 });
    if (found) at = items.indexOf(found);
  });
  return items[at];
};

test("more of a word narrows it, and a key again steps on, whatever its case", () => {
  assert.equal(type("s"), "Sales");
  assert.equal(type("se"), "Search");
  assert.equal(type("set"), "Settings");
  assert.equal(type("ss"), "Search");
  assert.equal(type("SSS"), "Settings");
  // past the last, back to the first
  assert.equal(type("SSSS"), "Sales");
  assert.equal(type("m", 4), "Mail");
});

test("after a pause, a new word is begun", () => {
  const find = createTypeahead((item: string) => item);
  find(items, -1, { key: "s", timeStamp: 1000 });
  assert.equal(find(items, 1, { key: "u", timeStamp: 1600 }), "Users");
});
