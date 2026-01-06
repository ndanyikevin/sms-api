import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools.js";
import { userSexEnum, userRoleEnum } from "../enums.js";

export const staff = pgTable("staff", {
  id: text("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  firstname: text("firstname").notNull(),
  lastname: text("lastname").notNull(),
  surname: text("surname").notNull(),
  tscNumber: text("tsc_number").notNull().unique(),
  phone: text("phone").notNull().unique(),
  img: text("img"),
  sex: userSexEnum("sex").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const staffRelations = relations(staff, ({ one }) => ({
  school: one(schools, { fields: [staff.schoolId], references: [schools.id] }),
}));