import { describe, it, expect } from "vitest";
import { matchSchema, predictionSchema } from "../lib/schemas";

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

describe("matchSchema", () => {
  const valid = {
    poolId: 1,
    homeTeam: "Flamengo",
    awayTeam: "Vasco",
    kickOff: "2030-01-01T20:00",
  };

  it("accepts a valid match", () => {
    expect(matchSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects equal teams and reports the error on awayTeam", () => {
    const result = matchSchema.safeParse({ ...valid, awayTeam: "Flamengo" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.awayTeam).toBeDefined();
    }
  });

  it("rejects a team name with only one letter", () => {
    expect(matchSchema.safeParse({ ...valid, homeTeam: "F" }).success).toBe(
      false,
    );
  });

  it("rejects an invalid date", () => {
    expect(
      matchSchema.safeParse({ ...valid, kickOff: "not-a-date" }).success,
    ).toBe(false);
  });

  it("rejects a missing date", () => {
    const { kickOff, ...withoutDate } = valid;
    expect(matchSchema.safeParse(withoutDate).success).toBe(false);
  });
  
  it("rejects teams that differ only by case or spaces", () => {
    const result = matchSchema.safeParse({ ...valid, awayTeam: "flamengo " });
    expect(result.success).toBe(false);
  });

  it("rejects a kickoff in the past", () => {
    const result = matchSchema.safeParse({
      ...valid,
      kickOff: "2000-01-01T20:00",
    });
    expect(result.success).toBe(false);
  });
});
