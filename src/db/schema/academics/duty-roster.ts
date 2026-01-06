import { pgTable, serial, text, integer, uuid, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { staff } from "../users/staff";
import { weeks } from "./calendar";

// Types of duties common in Kenyan schools
export const dutyTypeEnum = pgEnum("duty_type", ["TOD", "POD", "DINING_HALL", "GAMES", "SANITATION"]);

export const dutyAssignments = pgTable("duty_assignments", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  staffId: text("staff_id").notNull().references(() => staff.id),
  weekId: integer("week_id").notNull().references(() => weeks.id),
  
  type: dutyTypeEnum("type").notNull(),
  remarks: text("remarks"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const dutyObservations = pgTable("duty_observations", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  assignmentId: integer("assignment_id").notNull().references(() => dutyAssignments.id),
  
  observationDate: timestamp("observation_date").defaultNow().notNull(),
  title: text("title").notNull(), // e.g., "Late for Preps", "Dining Hall Squabble"
  description: text("description").notNull(),
  actionTaken: text("action_taken"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const dutyAssignmentsRelations = relations(dutyAssignments, ({ one, many }) => ({
  staff: one(staff, { fields: [dutyAssignments.staffId], references: [staff.id] }),
  week: one(weeks, { fields: [dutyAssignments.weekId], references: [weeks.id] }),
  observations: many(dutyObservations),
}));

export const dutyObservationsRelations = relations(dutyObservations, ({ one }) => ({
  assignment: one(dutyAssignments, { fields: [dutyObservations.assignmentId], references: [dutyAssignments.id] }),
}));

export type DutyAssignment = typeof dutyAssignments.$inferSelect;
export type NewDutyAssignment = typeof dutyAssignments.$inferInsert;

export type DutyObservation = typeof dutyObservations.$inferSelect;
export type NewDutyObservation = typeof dutyObservations.$inferInsert;