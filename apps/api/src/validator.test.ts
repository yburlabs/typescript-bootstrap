import type { Hono } from "hono";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import * as z from "zod";
import { createApp } from "./app.ts";
import { zValidator } from "./validator.ts";

const Order = z.object({ id: z.string() });

describe("the validator", () => {
  let app: Hono;

  beforeEach(() => {
    app = createApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("names the wrong field of a request", async () => {
    app.get("/api/orders", zValidator("query", Order), (context) => context.json({}));

    const response = await app.request("/api/orders");

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toStrictEqual({
      message: "query.id: Invalid input: expected string, received undefined",
    });
  });

  it("rejects a body that is not JSON", async () => {
    app.post("/api/orders", zValidator("json", Order), (context) => context.json({}));

    const response = await app.request("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{",
    });

    expect(response.status).toBe(400);
    await expect(response.json()).resolves.toStrictEqual({
      message: "Malformed JSON in request body",
    });
  });

  it.each([
    { body: "", status: 200 },
    { body: '{"id":"a"}', status: 200 },
    { body: '{"id":5}', status: 400 },
  ])("answers the optional body '$body' with $status", async ({ body, status }) => {
    app.post("/api/orders", zValidator("json", Order, { optional: true }), (context) =>
      context.json({}),
    );

    const response = await app.request("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });

    expect(response.status).toBe(status);
  });

  it("logs a wrong answer of the API and hides it from the caller", async () => {
    const log = vi.spyOn(console, "error").mockReturnValue();
    app.get("/api/orders", zValidator("response", Order), (context) => context.json({ id: 5 }));

    const response = await app.request("/api/orders");

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toStrictEqual({ message: "Internal error" });
    expect(log).toHaveBeenCalledWith(
      new Error(
        "GET /api/orders does not match specs/: response.id: Invalid input: expected string, received number",
      ),
    );
  });

  it("leaves out a field that the specs do not have", async () => {
    app.get("/api/orders", zValidator("response", Order), (context) =>
      context.json({ id: "a", secret: "b" }, 201),
    );

    const response = await app.request("/api/orders");

    expect(response.status).toBe(201);
    await expect(response.json()).resolves.toStrictEqual({ id: "a" });
  });

  it("keeps an error answer", async () => {
    app.get("/api/orders", zValidator("response", Order), (context) =>
      context.json({ message: "No order" }, 404),
    );

    const response = await app.request("/api/orders");

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toStrictEqual({ message: "No order" });
  });
});
