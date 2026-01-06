import { pgTable, text, integer, timestamp, uuid, boolean, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { userSexEnum } from "../enums";
import { schools } from "../schools";
import { parents } from "./parents";
import { classes, grades } from "../academics/classes";

// Standard disability categories used by the Ministry of Education Kenya
export const disabilityTypeEnum = pgEnum("disability_type", [
  "VISUAL_IMPAIRMENT",
  "HEARING_IMPAIRMENT",
  "PHYSICAL_DISABILITY",
  "INTELLECTUAL_DISABILITY",
  "SPEECH_AND_LANGUAGE_DISORDER",
  "LEARNING_DISABILITY", // e.g., Dyslexia
  "AUTISM",
  "ALBINISM",
  "MULTIPLE_DISABILITIES",
  "OTHER",
  "NONE"
]);

export const students = pgTable("students", {
  id: uuid("id").primaryKey().defaultRandom(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  
  firstname: text("firstname").notNull(),
  lastname: text("lastname").notNull(),
  surname: text("surname").notNull(),
  
  admissionNumber: text("admission_number").notNull(),
  upiId: text("upi_id"),
  sex: userSexEnum("sex").notNull(),
  birthday: timestamp("birthday").notNull(),
  
  // Disability & SNE Fields
  hasDisability: boolean("has_disability").default(false).notNull(),
  disabilityType: disabilityTypeEnum("disability_type").default("NONE").notNull(),
  disabilityDetails: text("disability_details"), // e.g., "Requires hearing aid", "Wheelchair user"
  
  // Health & Safety (Critical for Kenyan Boarding Schools)
  bloodGroup: text("blood_group"), // e.g., "O+", "A-"
  allergies: text("allergies"),
  chronicConditions: text("chronic_conditions"),

  // OVC & Vulnerability 
  isOrphan: boolean("is_orphan").default(false).notNull(),
  parentId: text("parent_id").references(() => parents.id),
  
  classId: integer("class_id").notNull().references(() => classes.id),
  gradeId: integer("grade_id").notNull().references(() => grades.id),

  // Audit
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const studentsRelations = relations(students, ({ one }) => ({
  school: one(schools, { fields: [students.schoolId], references: [schools.id] }),
  parent: one(parents, { fields: [students.parentId], references: [parents.id] }),
  class: one(classes, { fields: [students.classId], references: [classes.id] }),
  grade: one(grades, { fields: [students.gradeId], references: [grades.id] }),
}));

export type Student = typeof students.$inferSelect;
export type NewStudent = typeof students.$inferInsert;