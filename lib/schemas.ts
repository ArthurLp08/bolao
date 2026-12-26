import { z } from "zod";

export type PoolInput = z.infer<typeof poolSchema>;
export type MatchInput = z.infer<typeof matchSchema>;
export type MatchOutput = z.output<typeof matchSchema>;
export type PredictionInput = z.infer<typeof predictionSchema>;
export type ResultInput = PredictionInput;
export type JoinInput = z.infer<typeof joinSchema>;

const scoreField = z.number().int("Use um número inteiro").min(0, "Mínimo 0").max(99, "Máximo 99");

export const predictionSchema = z.object({
  matchId: z.number().int().positive(),
  homeScore: scoreField,
  awayScore: scoreField
});

export const resultSchema = predictionSchema;

export const poolSchema = z.object({ name: z.string().min(3, "Mínimo de 3 caracteres").max(50, "Máximo de 50 caracteres") });

const teamName = z
  .string()
  .trim()
  .min(2, "Mínimo 2 caracteres")
  .max(40, "Máximo 40 caracteres");

export const matchSchema = z
  .object({
    poolId: z.number().int().positive(),
    homeTeam: teamName,
    awayTeam: teamName,
    kickOff: z.coerce.date(),
  })
  .refine((d) => d.awayTeam.toLowerCase() !== d.homeTeam.toLowerCase(), {
    message: "Os times devem ser diferentes",
    path: ["awayTeam"],
  })
  .refine((d) => d.kickOff > new Date(), {
    message: "A data do jogo deve estar no futuro",
    path: ["kickOff"],  
  });

  export const joinSchema = z.object({
    inviteCode: z.string().toLowerCase().max(8).min(8)
  })