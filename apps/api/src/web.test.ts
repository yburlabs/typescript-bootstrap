import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import type { Hono } from "hono";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createApp } from "./app.ts";
import { serveWeb } from "./web.ts";

describe("the web build", () => {
  let root: string;
  let app: Hono;

  beforeEach(() => {
    root = mkdtempSync(path.join(tmpdir(), "web-"));
    mkdirSync(path.join(root, "assets"));
    writeFileSync(path.join(root, "index.html"), "the page");
    writeFileSync(path.join(root, "assets", "index-1a2b.js"), "the script");
    app = createApp();
    serveWeb(app, root);
  });

  afterEach(() => {
    rmSync(root, { recursive: true });
  });

  it.each(["/", "/orders/7"])("answers %s with the page", async (url) => {
    const response = await app.request(url);

    expect(response.status).toBe(200);
    await expect(response.text()).resolves.toBe("the page");
    expect(response.headers.get("Cache-Control")).toBeNull();
  });

  it("lets a browser keep an asset", async () => {
    const response = await app.request("/assets/index-1a2b.js");

    await expect(response.text()).resolves.toBe("the script");
    expect(response.headers.get("Cache-Control")).toContain("immutable");
  });

  it.each(["/api/nothing", "/assets/old.js"])("answers %s with a 404", async (url) => {
    const response = await app.request(url);

    expect(response.status).toBe(404);
  });

  it("keeps the API", async () => {
    const response = await app.request("/api/health");

    await expect(response.json()).resolves.toStrictEqual({ status: "ok" });
  });
});
