import { describe, it, expect } from "vitest";
import { calculatePoints } from "../../lib/scoring";

describe("calculatePoints", () => {
  it("should return 5 for an exact score", () => {
    expect(calculatePoints({ home: 2, away: 1 }, { home: 2, away: 1 })).toBe(5);
  });
  it("should return 3 for correct winner", () => {
    expect(calculatePoints({ home: 3, away: 0 }, { home: 1, away: 0 })).toBe(3);
  });
  it("should return 3 for draw with different score", () => {
    expect(calculatePoints({ home: 0, away: 0 }, { home: 2, away: 2 })).toBe(3);
  });
  it("should return 3 for away win", () => {
    expect(calculatePoints({ home: 0, away: 2 }, { home: 1, away: 3 })).toBe(3);
  });
  it("should return 0 for wrong winner", () => {
    expect(calculatePoints({ home: 1, away: 0 }, { home: 0, away: 1 })).toBe(0);
  });
    it("should return 0 when a win is predicted but the match is a draw", () => {
    expect(calculatePoints({ home: 2, away: 1 }, { home: 1, away: 1 })).toBe(0);
  });
});