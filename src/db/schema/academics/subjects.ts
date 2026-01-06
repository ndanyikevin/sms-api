import { pgTable, serial, text, uuid, pgEnum, integer, timestamp, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { departments } from "./departments";

export const curriculumTypeEnum = pgEnum("curriculum_type", ["844", "CBC"]);

// Expanded categories to cover both 8-4-4 and CBC Senior School groups
export const subjectCategoryEnum = pgEnum("subject_category", [
  "LANGUAGES",
  "SCIENCES",
  "APPLIED_SCIENCES",
  "HUMANITIES",
  "TECHNICALS",
  "CREATIVE_ARTS",
  "SOCIAL_SCIENCES",
  "STEM",
  "SPORTS_SCIENCE"
]);

// For CBC Senior School specialization pathways
export const pathwayEnum = pgEnum("pathway", [
  "STEM",
  "SOCIAL_SCIENCES",
  "ARTS_AND_SPORTS",
  "NONE" // For Primary, JSS, and 8-4-4
]);

export const subjects = pgTable("subjects", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  name: text("name").notNull(),
  code: text("code"), // e.g., "121" (Math) or "ENG"
  
  category: subjectCategoryEnum("category").notNull(),
  curriculumType: curriculumTypeEnum("curriculum_type").default("844").notNull(),
  
  // New: Specifically for CBC Senior School (Grades 10-12)
  pathway: pathwayEnum("pathway").default("NONE").notNull(),
  isOptional: boolean("is_optional").default(false).notNull(),

  departmentId: integer("department_id").references(() => departments.id),

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const subjectsRelations = relations(subjects, ({ one }) => ({
  school: one(schools, { fields: [subjects.schoolId], references: [schools.id] }),
  department: one(departments, { fields: [subjects.departmentId], references: [departments.id] }),
}));

// Modern Type Inference
export type Subject = typeof subjects.$inferSelect;
export type NewSubject = typeof subjects.$inferInsert;