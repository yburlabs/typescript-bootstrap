import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { App } from "./app.tsx";

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("the web app", () => {
  it("shows that the API answers", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>().mockResolvedValue(Response.json({ status: "ok" })),
    );

    render(<App />);

    expect(screen.getByRole("status").textContent).toBe("Loading…");
    await expect(screen.findByText("The API answers.")).resolves.toBeDefined();
  });

  it("lets the user try again after a failure", async () => {
    const request = vi
      .fn<typeof fetch>()
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValue(Response.json({ status: "ok" }));
    vi.stubGlobal("fetch", request);

    render(<App />);
    fireEvent.click(await screen.findByRole("button", { name: "Try again" }));

    await expect(screen.findByText("The API answers.")).resolves.toBeDefined();
  });

  it("treats an error answer as a failure", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn<typeof fetch>().mockResolvedValue(Response.json({ message: "x" }, { status: 500 })),
    );

    render(<App />);

    await expect(screen.findByText("The API does not answer")).resolves.toBeDefined();
  });
});
