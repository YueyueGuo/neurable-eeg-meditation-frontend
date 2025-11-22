import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, serial, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  start: doublePrecision("start").notNull(), // Unix timestamp
  label: text("label").notNull(),
  duration: integer("duration").notNull(),
  averageFocus: doublePrecision("average_focus").notNull(), // 0-1 scale
  timeInZone: integer("time_in_zone").notNull(),
  timeseries: jsonb("timeseries").notNull().$type<Array<{
    timestamp: number; // Unix timestamp
    focus: number | null; // 0-1 scale, null for missing data
  }>>(),
  completedAt: timestamp("completed_at").defaultNow().notNull()
});

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
  completedAt: true
});

export type InsertSession = z.infer<typeof insertSessionSchema>;
export type Session = typeof sessions.$inferSelect;
