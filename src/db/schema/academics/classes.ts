import { pgTable, serial, text, integer, uuid, pgEnum, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { students } from "../users/students";
import { staff } from "../users/staff";

// Optional: Enum to distinguish the system type
export const systemTypeEnum = pgEnum("system_type", ["CBC", "844"]);

/**
 * The 'grades' table stores the levels (e.g., "Grade 1", "Form 4").
 */
export const grades = pgTable("grades", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  name: text("name").notNull(), // e.g., "Grade 7" or "Form 1"
  system: systemTypeEnum("system").notNull(), // Distinguishes CBC from 8-4-4
  level: integer("level").notNull(), // Numeric order for sorting (1, 2, 3...)

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

/**
 * The 'classes' table represents the specific streams within a grade.
 */
export const classes = pgTable("classes", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  name: text("name").notNull(), // e.g., "North", "Blue", "A"
  capacity: integer("capacity").notNull(),
  gradeId: integer("grade_id")
    .notNull()
    .references(() => grades.id),
  supervisorId: text("supervisor_id").references(() => staff.id), // Class Teacher

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});


export const gradesRelations = relations(grades, ({ one, many }) => ({
  school: one(schools, { fields: [grades.schoolId], references: [schools.id] }),
  classes: many(classes),
}));

export const classesRelations = relations(classes, ({ one, many }) => ({
  school: one(schools, { fields: [classes.schoolId], references: [schools.id] }),
  grade: one(grades, { fields: [classes.gradeId], references: [grades.id] }),
  students: many(students),
  supervisor: one(staff, { fields: [classes.supervisorId], references: [staff.id] }),
}));

export type Grade = typeof grades.$inferSelect;
export type NewGrade = typeof grades.$inferInsert;

export type Class = typeof classes.$inferSelect;
export type NewClass = typeof classes.$inferInsert;