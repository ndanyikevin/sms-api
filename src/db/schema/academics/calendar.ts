import { pgTable, serial, varchar, timestamp, uuid, integer, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { termEnum } from "../enums";

export const academicYear = pgTable("academic_year", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  year: varchar("year", { length: 4 }).notNull(),
  isCurrent: boolean("is_current").default(false).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const terms = pgTable("terms", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  academicYearId: integer("academic_year_id").notNull().references(() => academicYear.id),
  name: termEnum("name").notNull(), 
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),

  
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const weeks = pgTable("weeks", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  termId: integer("term_id").notNull().references(() => terms.id),
  weekNumber: integer("week_number").notNull(),
  endDate: timestamp("end_date").notNull(), // Only tracking the end date per your request

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const academicYearRelations = relations(academicYear, ({ many }) => ({
  terms: many(terms),
}));

export const termsRelations = relations(terms, ({ one, many }) => ({
  academicYear: one(academicYear, { fields: [terms.academicYearId], references: [academicYear.id] }),
  weeks: many(weeks),
}));

export const weeksRelations = relations(weeks, ({ one }) => ({
  term: one(terms, { fields: [weeks.termId], references: [terms.id] }),
  school: one(schools, { fields: [weeks.schoolId], references: [schools.id] }),
}));

export type AcademicYear = typeof academicYear.$inferSelect;
export type NewAcademicYear = typeof academicYear.$inferInsert;

export type Term = typeof terms.$inferSelect;
export type NewTerm = typeof terms.$inferInsert;

export type Week = typeof weeks.$inferSelect;
export type NewWeek = typeof weeks.$inferInsert;