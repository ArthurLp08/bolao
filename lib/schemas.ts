import { z } from "zod";

export const predictionSchema = z.object({
    matchId: z.number().int().positive(),
    homeScore: z.number().int("Use um número inteiro").min(0, "Mínimo 0").max(99, "Máximo 99"),
    awayScore: z.number().int("Use um número inteiro").min(0, "Mínimo 0").max(99, "Máximo 99")
})

export const poolSchema = z.object({ name: z.string().min(3).max(50) });

export type PoolInput = {
  name: string
}