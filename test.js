const test = require("node:test");
const assert = require("node:assert");
const COURSES = require("./courses.js");
const { rank, reasons } = require("./compare.js");

test("best match comes first", () => {
  const top = rank(COURSES, { goal: "python", level: "beginner", budget: 10 })[0];
  assert.strictEqual(top.name, "Python First Steps");
});

test("scores stay between 0 and 100", () => {
  for (const c of rank(COURSES, { goal: "", level: "advanced", budget: 0 }))
    assert.ok(c.score >= 0 && c.score <= 100);
});

test("reasons explain the score", () => {
  const r = reasons(COURSES[0], { goal: "python", level: "beginner", budget: 0 });
  assert.deepStrictEqual(r, ["covers python", "matches your level", "within budget"]);
});

test("short forms like js match", () => {
  const top = rank(COURSES, { goal: "js", level: "beginner", budget: 20 })[0];
  assert.strictEqual(top.name, "Web Foundations");
});
