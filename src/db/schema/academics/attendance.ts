import { pgTable, serial, boolean, timestamp, uuid, text, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { students } from "../users/students";
import { terms, weeks } from "./calendar";

export const dailyAttendance = pgTable("daily_attendance", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  studentId: text("student_id").notNull().references(() => students.id),
  termId: integer("term_id").notNull().references(() => terms.id),
  weekId: integer("week_id").notNull().references(() => weeks.id),
  date: timestamp("date", { withTimezone: true }).notNull(),
  
  isPresentAM: boolean("is_present_am").default(true).notNull(),
  isPresentPM: boolean("is_present_pm").default(true).notNull(),
  remarks: text("remarks"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const dailyAttendanceRelations = relations(dailyAttendance, ({ one }) => ({
  school: one(schools, { fields: [dailyAttendance.schoolId], references: [schools.id] }),
  student: one(students, { fields: [dailyAttendance.studentId], references: [students.id] }),
  term: one(terms, { fields: [dailyAttendance.termId], references: [terms.id] }),
  week: one(weeks, { fields: [dailyAttendance.weekId], references: [weeks.id] }),
}));

export type DailyAttendance = typeof dailyAttendance.$inferSelect;
export type NewDailyAttendance = typeof dailyAttendance.$inferInsert;