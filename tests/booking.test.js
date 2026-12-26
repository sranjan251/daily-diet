// Run: node --test tests/
const test = require("node:test");
const assert = require("node:assert/strict");
const { validate, message } = require("../js/booking.js");

const ok = { name: "Asha", phone: "+91 98765 43210", email: "", date: "", service: "Weight Management", note: "" };

test("accepts a booking with only the required fields", () => {
  assert.deepEqual(validate(ok, "2026-12-27"), {});
});

test("names each missing required field", () => {
  assert.deepEqual(Object.keys(validate({ ...ok, name: "  ", phone: "" }, "2026-12-27")), ["name", "phone"]);
});

test("rejects phone numbers that are too short, too long or contain letters", () => {
  for (const phone of ["12345", "1234567890123456", "98765abc43210"]) {
    assert.ok(validate({ ...ok, phone }, "2026-12-27").phone, phone);
  }
});

test("rejects a malformed email but allows a blank one", () => {
  assert.ok(validate({ ...ok, email: "asha@" }, "2026-12-27").email);
  assert.equal(validate(ok, "2026-12-27").email, undefined);
});

test("rejects past dates and allows today", () => {
  assert.ok(validate({ ...ok, date: "2026-12-26" }, "2026-12-27").date);
  assert.equal(validate({ ...ok, date: "2026-12-27" }, "2026-12-27").date, undefined);
});

test("leaves blank optional fields out of the message", () => {
  const text = message(ok);
  assert.match(text, /Name: Asha/);
  assert.doesNotMatch(text, /Email|Preferred date|Message/);
});

test("includes optional fields when filled", () => {
  const text = message({ ...ok, email: "a@b.in", date: "2027-01-02", note: "PCOS & diet" });
  assert.match(text, /Email: a@b\.in\nPreferred date: 2027-01-02\nService: Weight Management\nMessage: PCOS & diet$/);
});
