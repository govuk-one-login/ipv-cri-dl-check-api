import { describe, expect, it } from "vitest";
import { handler } from "../../src/lambdas/match/driver-match-handler";

describe("Driver Match Lambda", () => {
  it("returns HTTP 501 Not Implemented", async () => {
    const response = await handler();

    expect(response.statusCode).toBe(501);
    expect(JSON.parse(response.body)).toEqual({
      message: "Not implemented",
    });
  });
});
