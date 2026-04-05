// tests/auth.test.js
const request = require("supertest");
const app = require("../src/app");

describe("Auth test", () => {
  it("should reject unauthorized", async () => {
    const res = await request(app).get("/api/feedback");
    expect(res.statusCode).toBe(401);
  });
});