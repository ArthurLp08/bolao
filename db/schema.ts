import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

export const pools = pgTable("pools", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  inviteCode: text("invite_code").unique().notNull(),
  ownerId: text("owner_id").notNull()
});

export const members = pgTable("members", {
    userId: text("user_id").notNull(),
    poolId: serial("pool_id").notNull().references(() => pools.id, {onDelete: "cascade"})
})

export const matches = pgTable("matches", {
    id: serial("id").primaryKey(),
    poolId: serial("pool_id").notNull().references(() => pools.id, {onDelete: "cascade"}),
    homeTeam: integer("home_team"),
    awayTeam: integer("away_team"),
    kickOff: timestamp("kick_off").notNull()
})

export const predictions = pgTable("predictions", {
    id: serial("id").primaryKey(),
    userId: text("user_id").notNull(),
    matchId: serial("match_id").notNull().references(() => matches.id, {onDelete: "cascade"}),
    homeScore: integer("home_score").notNull(),
    awayScore: integer("away_score").notNull()
})