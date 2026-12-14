import { describe, it, expect } from "vitest";
import { predictionSchema } from "../lib/schemas";

describe("predictionSchema", () => {
  const valid = { matchId: 1, homeScore: 2, awayScore: 1 };

  it("accepts a valid prediction", () => {
    const result = predictionSchema.safeParse({ ...valid });
    expect(result.success).toBe(true);
  });
  it("rejects a invalid prediction (negative score)", () => {
    const result = predictionSchema.safeParse({ ...valid, homeScore: -2 });
    expect(result.success).toBe(false);
  });
  it("rejects a invalid prediction (exceed maximun score)", () => {
    const result = predictionSchema.safeParse({ ...valid, homeScore: 100 });
    expect(result.success).toBe(false);
  });
});
