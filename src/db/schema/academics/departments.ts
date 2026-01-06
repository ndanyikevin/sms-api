import { pgTable, serial, text, uuid, timestamp, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools.js";
import { staff } from "../users/staff.js";
import { subjects } from "./subjects.js";

export const departments = pgTable("departments", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  name: text("name").notNull(), // e.g., "Department of Sciences"
  
  // Leadership Roles (Optional because a dept might be created before roles are assigned)
  hodId: text("hod_id").references(() => staff.id),
  secretaryId: text("secretary_id").references(() => staff.id),
  
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Junction table to handle department membership (Many-to-Many)
// A teacher might belong to both "Sciences" and "Mathematics"
export const departmentMembers = pgTable("department_members", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  departmentId: integer("department_id").notNull().references(() => departments.id),
  staffId: text("staff_id").notNull().references(() => staff.id),
  joinedAt: timestamp("joined_at").defaultNow().notNull(),
});


export const departmentsRelations = relations(departments, ({ one, many }) => ({
  school: one(schools, { fields: [departments.schoolId], references: [schools.id] }),
  hod: one(staff, { fields: [departments.hodId], references: [staff.id] }),
  secretary: one(staff, { fields: [departments.secretaryId], references: [staff.id] }),
  members: many(departmentMembers),
  subjects: many(subjects), 
}));

export const departmentMemberRelations = relations(departmentMembers, ({ one }) => ({
  department: one(departments, { fields: [departmentMembers.departmentId], references: [departments.id] }),
  staff: one(staff, { fields: [departmentMembers.staffId], references: [staff.id] }),
}));