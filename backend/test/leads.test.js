const { test, mock, beforeEach } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("../src/app");
const telegram = require("../src/utils/telegram");
const { validateLead } = require("../src/utils/validateLead");

const lead = { fullName: "Anna Berg", phone: "+971 56 000 0000", email: "anna@example.com" };
const send = (body) => request(app).post("/api/leads").send(body);

beforeEach(() => {
  mock.restoreAll();
  delete process.env.DATABASE_URL;
});

test("health check answers", async () => {
  assert.equal((await request(app).get("/api/health")).body.status, "ok");
});

test("a good lead reaches Telegram", async () => {
  const spy = mock.method(telegram, "sendToTelegram", async () => ({ success: true }));
  const res = await send({ ...lead, message: "x".repeat(5000) });
  assert.equal(res.status, 201);
  assert.equal(spy.mock.calls[0].arguments[0].message.length, 2000);
});

test("the visitor sees an error when the lead is lost", async () => {
  mock.method(telegram, "sendToTelegram", async () => ({ success: false, error: "off" }));
  const res = await send(lead);
  assert.equal(res.status, 502);
  assert.equal(res.body.success, false);
});

test("a bad lead is refused with the field names", async () => {
  const res = await send({ fullName: "A", phone: "12", email: "no" });
  assert.equal(res.status, 400);
  assert.deepEqual(res.body.errors.map((e) => e.field), ["fullName", "email", "phone"]);
});

test("email is optional, other types are refused", () => {
  assert.equal(validateLead({ fullName: "Anna", phone: "+46700000000" }).valid, true);
  assert.equal(validateLead({ fullName: { a: 1 }, phone: ["1"] }).valid, false);
});
