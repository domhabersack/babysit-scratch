import { test } from "node:test";
import assert from "node:assert/strict";
import { countOpen, countOverdue } from "./tasks.js";

test("counts only open tasks", () => {
  assert.equal(countOpen([{ done: false }, { done: true }]), 1);
});

test("countOverdue counts open tasks due before today", () => {
  const tasks = [
    { done: false, due: "2026-12-20" },
    { done: true, due: "2026-12-20" },
    { done: false, due: "2026-12-30" },
  ];
  assert.equal(countOverdue(tasks, "2026-12-25"), 1);
});
