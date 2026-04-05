// tests/feedback.test.js
const request = require("supertest");
const app = require("../src/app");

describe("POST /api/feedback", () => {
  it("should create feedback", async () => {
    const res = await request(app).post("/api/feedback").send({
      title: "Test feedback",
      description: "This is a valid feedback description longer than 20 chars",
      category: "Bug"
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
  });

  it("should fail with short description", async () => {
    const res = await request(app).post("/api/feedback").send({
      title: "Test",
      description: "short",
      category: "Bug"
    });

    expect(res.statusCode).toBe(400);
  });
});