import { describe, it, expect } from "vitest";
import { buildRanking } from "../lib/rankings";
import type { RankingMatch, RankingPrediction } from "../lib/rankings";

const matches: RankingMatch[] = [
  { id: 1, homeScore: 2, awayScore: 1 }, // resultado: 2x1
  { id: 2, homeScore: 0, awayScore: 0 }, // resultado: 0x0
  { id: 3, homeScore: null, awayScore: null }, // sem resultado
];

const p = (
  userId: string,
  matchId: number,
  homeScore: number,
  awayScore: number
): RankingPrediction => ({ userId, matchId, homeScore, awayScore });

describe("build ranking", () => {
    it("returns an empty list", () => {
        expect(buildRanking([], [])).toEqual([])
    })
    it("returns ana and bia (in this order)", () => {
        expect(buildRanking(matches, [p("ana",1,2,1), p("bia",1,3,0)])).toEqual([{ userId: "ana", points: 5, exactScores: 1 },
    { userId: "bia", points: 3, exactScores: 0 },])
    })
    it("returns an empty list (game with no result)", () => {
        expect(buildRanking(matches, [p("ana",3,1,0)])).toEqual([])
    })
    it("returns ana with 10pts (sum of points)", () => {
        expect(buildRanking(matches, [p("ana",1,2,1), p("ana",2,0,0)])).toEqual([{ userId: "ana", points: 10, exactScores: 2 }])
    })
})