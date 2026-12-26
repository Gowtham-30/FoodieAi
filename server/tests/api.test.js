const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

process.env.JWT_SECRET = "test-secret-that-is-long-enough";
const app = require("../server");

test("GET /api/health reports service readiness", async () => {
  const response = await request(app).get("/api/health");
  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.service, "FoodieAI API");
});

test("GET /api/order/mine rejects unauthenticated customers", async () => {
  const response = await request(app).get("/api/order/mine");
  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("POST /api/chat rejects invalid conversation payloads", async () => {
  const response = await request(app).post("/api/chat").send({ messages: [] });
  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

test("unknown API routes return a JSON 404", async () => {
  const response = await request(app).get("/api/not-a-route");
  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
});

test("PATCH /api/auth/profile rejects unauthenticated profile changes", async () => {
  const response = await request(app)
    .patch("/api/auth/profile")
    .send({ name: "Test", email: "test@example.test" });
  assert.equal(response.status, 401);
  assert.equal(response.body.success, false);
});

test("Indian food catalogue contains 100 unique dishes across ten categories", () => {
  const foods = require("../data/indianFoods");
  assert.equal(foods.length, 100);
  assert.equal(new Set(foods.map((food) => food.name)).size, 100);
  assert.equal(new Set(foods.map((food) => food.category)).size, 10);
});
