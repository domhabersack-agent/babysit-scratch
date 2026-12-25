import { test } from "node:test";
import assert from "node:assert/strict";
import { countOpen } from "./tasks.js";

test("counts only open tasks", () => {
  assert.equal(countOpen([{ done: false }, { done: true }]), 1);
});
