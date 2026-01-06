import { pgTable, serial, text, integer, uuid, timestamp, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { staff } from "../users/staff";
import { subjects } from "./subjects";
import { classes } from "./classes";
import { dayEnum } from "../enums";
import { lessonSlots } from "./lesson_slots";

export const lessons = pgTable("lessons", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  subjectId: integer("subject_id").notNull().references(() => subjects.id),
  teacherId: text("teacher_id").notNull().references(() => staff.id),
  classId: integer("class_id").notNull().references(() => classes.id),
  slotId: integer("slot_id").notNull().references(() => lessonSlots.id), // Syncs with the time
  
  day: dayEnum("day").notNull(),
  roomNumber: text("room_number"),
  isDoubleLesson: boolean("is_double_lesson").default(false), // Kenyan context for Sciences

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const lessonsRelations = relations(lessons, ({ one }) => ({
  school: one(schools, { fields: [lessons.schoolId], references: [schools.id] }),
  subject: one(subjects, { fields: [lessons.subjectId], references: [subjects.id] }),
  teacher: one(staff, { fields: [lessons.teacherId], references: [staff.id] }),
  class: one(classes, { fields: [lessons.classId], references: [classes.id] }),
  slot: one(lessonSlots, { fields: [lessons.slotId], references: [lessonSlots.id] }),
}));

export type Lesson = typeof lessons.$inferSelect;
export type NewLesson = typeof lessons.$inferInsert;