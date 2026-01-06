import { pgTable, serial, text, uuid, integer, decimal, boolean, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { terms } from "../academics/calendar";
import { grades } from "../academics/classes"; // Corrected import path
import { feeTypeEnum } from "../enums";

export const feeStructures = pgTable("fee_structures", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  termId: integer("term_id").notNull().references(() => terms.id),
  gradeId: integer("grade_id").notNull().references(() => grades.id),
  
  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const feeItems = pgTable("fee_items", {
  id: serial("id").primaryKey(),
  feeStructureId: integer("fee_structure_id").notNull().references(() => feeStructures.id),
  name: feeTypeEnum("name").notNull(), // e.g., TUITION, LUNCH, TRANSPORT, UNIFORM
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  isOptional: boolean("is_optional").default(false).notNull(),

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const feeStructureRelations = relations(feeStructures, ({ one, many }) => ({
  school: one(schools, { fields: [feeStructures.schoolId], references: [schools.id] }),
  term: one(terms, { fields: [feeStructures.termId], references: [terms.id] }),
  grade: one(grades, { fields: [feeStructures.gradeId], references: [grades.id] }),
  items: many(feeItems),
}));

export const feeItemRelations = relations(feeItems, ({ one }) => ({
  structure: one(feeStructures, { fields: [feeItems.feeStructureId], references: [feeStructures.id] }),
}));

// Modern Type Inference
export type FeeStructure = typeof feeStructures.$inferSelect;
export type NewFeeStructure = typeof feeStructures.$inferInsert;

export type FeeItem = typeof feeItems.$inferSelect;
export type NewFeeItem = typeof feeItems.$inferInsert;