import { pgTable, serial, text, uuid, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { schools } from "../schools";

export const lessonSlots = pgTable("lesson_slots", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  
  periodNumber: integer("period_number").notNull(), // e.g., 1, 2, 3
  startTime: text("start_time").notNull(), // e.g., "08:00"
  endTime: text("end_time").notNull(),   // e.g., "08:40"
  isBreak: boolean("is_break").default(false), // To handle Tea Break/Lunch
  label: text("label"), // e.g., "Short Break" or "Lesson 1"

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export type LessonSlot = typeof lessonSlots.$inferSelect;
export type NewLessonSlot = typeof lessonSlots.$inferInsert;