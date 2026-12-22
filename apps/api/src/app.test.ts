import { HTTPException } from "hono/http-exception";
import { afterEach, describe, expect, it, vi } from "vitest";
import { createApp } from "./app.ts";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("the API", () => {
  it("answers the health check", async () => {
    const response = await createApp().request("/api/health");

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toStrictEqual({ status: "ok" });
  });

  it("answers an unknown path with a JSON error", async () => {
    const response = await createApp().request("/api/nothing");

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toStrictEqual({ message: "Not found" });
  });

  it("answers an HTTP exception with its status and message", async () => {
    const app = createApp();
    app.get("/api/refused", () => {
      throw new HTTPException(403, { message: "Refused" });
    });

    const response = await app.request("/api/refused");

    expect(response.status).toBe(403);
    await expect(response.json()).resolves.toStrictEqual({ message: "Refused" });
  });

  it("logs a fault and hides its detail from the caller", async () => {
    const log = vi.spyOn(console, "error").mockReturnValue();
    const fault = new Error("a secret detail");
    const app = createApp();
    app.get("/api/fault", () => {
      throw fault;
    });

    const response = await app.request("/api/fault");

    expect(response.status).toBe(500);
    await expect(response.json()).resolves.toStrictEqual({ message: "Internal error" });
    expect(log).toHaveBeenCalledWith(fault);
  });
});
