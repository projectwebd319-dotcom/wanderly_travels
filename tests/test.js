const s = require("../js/script.js");
const assert = require("assert");
assert(s.validName("Ankush Sharma")); assert(!s.validName("A1"));
assert(s.validEmail("a@b.com"));      assert(!s.validEmail("a@b"));
assert(s.validPhone("98765 43210"));  assert(!s.validPhone("12345"));
const today = new Date(2026, 11, 6);
assert(s.validDate("2026-12-06", today)); assert(!s.validDate("2026-12-05", today));
assert.strictEqual(s.totalCost(11500, 4), 46000); assert.strictEqual(s.totalCost(0, 4), null);
console.log("all script tests passed");
