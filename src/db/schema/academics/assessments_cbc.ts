import { pgTable, serial, integer, uuid, text, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { students } from "../users/students";
import { subjects } from "./subjects";

// CBC Performance Levels (Kenyan Standard)
export const performanceLevelEnum = pgEnum("performance_level", [
  "EE", // Exceeding Expectation
  "ME", // Meeting Expectation
  "AE", // Approaching Expectation
  "BE"  // Below Expectation
]);

export const strands = pgTable("strands", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  subjectId: integer("subject_id").notNull().references(() => subjects.id),
  name: text("name").notNull(), 
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const substrands = pgTable("substrands", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  strandId: integer("strand_id").notNull().references(() => strands.id),
  name: text("name").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const cbcAssessments = pgTable("cbc_assessments", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  studentId: text("student_id").notNull().references(() => students.id),
  // Assessment is now linked to the specific substrand
  substrandId: integer("substrand_id").notNull().references(() => substrands.id),
  level: performanceLevelEnum("level").notNull(),
  teacherComments: text("teacher_comments"),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const strandsRelations = relations(strands, ({ one, many }) => ({
  subject: one(subjects, { fields: [strands.subjectId], references: [subjects.id] }),
  substrands: many(substrands),
}));

export const substrandsRelations = relations(substrands, ({ one, many }) => ({
  strand: one(strands, { fields: [substrands.strandId], references: [strands.id] }),
  assessments: many(cbcAssessments),
}));

export const cbcAssessmentsRelations = relations(cbcAssessments, ({ one }) => ({
  school: one(schools, { fields: [cbcAssessments.schoolId], references: [schools.id] }),
  student: one(students, { fields: [cbcAssessments.studentId], references: [students.id] }),
  substrand: one(substrands, { fields: [cbcAssessments.substrandId], references: [substrands.id] }),
}));

// Modern Type Inference
export type Strand = typeof strands.$inferSelect;
export type NewStrand = typeof strands.$inferInsert;

export type Substrand = typeof substrands.$inferSelect;
export type NewSubstrand = typeof substrands.$inferInsert;

export type CbcAssessment = typeof cbcAssessments.$inferSelect;
export type NewCbcAssessment = typeof cbcAssessments.$inferInsert;