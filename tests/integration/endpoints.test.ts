import { describe, expect, it } from "vitest";

const endpoints = [
  {
    name: "First DL Check endpoint",
    url: process.env.DL_CHECK_ENDPOINT_1_URL,
  },
  {
    name: "Second DL Check endpoint",
    url: process.env.DL_CHECK_ENDPOINT_2_URL,
  },
];

describe("DL Check API integration tests", () => {
  it.each(endpoints)("$name should return HTTP 501", async ({ url }) => {
    if (!url) {
      throw new Error("DL Check endpoint URL is not configured");
    }

    const response = await fetch(url);

    expect(response.status).toBe(501);
  });
});
