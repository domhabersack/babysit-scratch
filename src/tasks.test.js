import { test } from "node:test";
import assert from "node:assert/strict";
import { countOpen } from "./tasks.js";

test("counts only open tasks", () => {
  assert.equal(countOpen([{ done: false }, { done: true }]), 1);
});

import { countDueToday } from "./tasks.js";

test("counts open tasks due today", () => {
  const tasks = [
    { done: false, due: "2026-12-24" },
    { done: true, due: "2026-12-24" },
    { done: false, due: "2026-12-25" },
  ];
  assert.equal(countDueToday(tasks, "2026-12-24"), 1);
});
