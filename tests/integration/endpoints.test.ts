import { describe, expect, it } from "vitest";

const apiBaseUrl = process.env.DL_CHECK_API_BASE_URL;

describe("DL Check API integration tests", () => {
  it.each(["/match", "/image"])("POST %s should return HTTP 501", async (path) => {
    if (!apiBaseUrl) {
      throw new Error("DL_CHECK_API_BASE_URL is not configured");
    }

    const response = await fetch(`${apiBaseUrl}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({}),
    });

    expect(response.status).toBe(501);
  });
});
