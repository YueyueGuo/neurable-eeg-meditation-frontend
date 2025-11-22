import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, jsonb, serial } from "drizzle-orm/pg-core";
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
  duration: integer("duration").notNull(),
  averageFocus: integer("average_focus").notNull(),
  timeInZone: integer("time_in_zone").notNull(),
  focusData: jsonb("focus_data").notNull().$type<Array<{
    timestamp: number;
    focus: number;
    state: 'focused' | 'distracted' | 'neutral';
  }>>(),
  completedAt: timestamp("completed_at").defaultNow().notNull()
});

export const insertSessionSchema = createInsertSchema(sessions).omit({
  id: true,
  completedAt: true
});

export type InsertSession = z.infer<typeof insertSessionSchema>;
export type Session = typeof sessions.$inferSelect;
