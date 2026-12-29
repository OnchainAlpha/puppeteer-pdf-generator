const test = require("node:test");
const assert = require("node:assert/strict");
const { printPlan } = require("./model.js");
test("portrait reserves space for the repeating header", () => {
  const r = printPlan();
  assert.equal(r.capacity, 30);
  assert.deepEqual(
    r.pages.map((p) => p.count),
    [30, 30, 10],
  );
  assert.equal(printPlan({ rows: 60 }).pages.length, 2);
});
test("orientation changes capacity and keeps every row", () => {
  const r = printPlan({ landscape: true });
  assert.equal(r.capacity, 19);
  assert.equal(r.pages.length, 4);
  assert.deepEqual(r.pages.at(-1), { first: 58, last: 70, count: 13 });
});
test("letter paper and setting boundaries", () => {
  assert.equal(printPlan({ format: "Letter", margin: 40 }).capacity, 22);
  assert.throws(() => printPlan({ rows: 0 }));
  assert.throws(() => printPlan({ margin: 80 }));
});
