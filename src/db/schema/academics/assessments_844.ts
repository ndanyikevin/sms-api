import { pgTable, serial, integer, uuid, text, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools.js";
import { students } from "../users/students.js";
import { subjects } from "./subjects.js";
import { terms } from "./calendar.js";

export const assessmentType844 = pgEnum("assessment_type_844", ["CAT_1", "CAT_2", "END_OF_TERM"]);

export const scores844 = pgTable("scores_844", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  studentId: text("student_id").notNull().references(() => students.id),
  subjectId: integer("subject_id").notNull().references(() => subjects.id),
  termId: integer("term_id").notNull().references(() => terms.id),
  type: assessmentType844("type").notNull(),
  score: integer("score").notNull(),
  
  // Timestamps & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"), 
});

// Relationships
export const scores844Relations = relations(scores844, ({ one }) => ({
  school: one(schools, { fields: [scores844.schoolId], references: [schools.id] }),
  student: one(students, { fields: [scores844.studentId], references: [students.id] }),
  subject: one(subjects, { fields: [scores844.subjectId], references: [subjects.id] }),
  term: one(terms, { fields: [scores844.termId], references: [terms.id] }),
}));

// Modern Type Inference
export type Score844 = typeof scores844.$inferSelect;
export type NewScore844 = typeof scores844.$inferInsert;