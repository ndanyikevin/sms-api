import { pgTable, text, timestamp, uuid, pgEnum, boolean, integer } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { students } from "./students";

// Categorizing the type of care to handle orphans or sponsored students
export const guardianCategoryEnum = pgEnum("guardian_category", [
  "PARENT", 
  "RELATIVE", 
  "SPONSOR", 
  "NGO_REPRESENTATIVE", 
  "CHILDRENS_HOME_MATRON"
]);

export const parents = pgTable("parents", {
  id: text("id").primaryKey(), // Can be National ID or Passport
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  
  category: guardianCategoryEnum("category").default("PARENT").notNull(),
  relationshipToStudent: text("relationship_to_student"), // e.g., "Aunt", "Sponsor", "Priest"
  
  name: text("name").notNull(),
  surname: text("surname").notNull(),
  phone: text("phone").notNull(),
  email: text("email"),
  address: text("address").notNull(),

  // For orphans/vulnerable children (OVC) status
  isLegalGuardian: boolean("is_legal_guardian").default(true),
  emergencyPriority: integer("emergency_priority").default(1),

  // Audit
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const parentsRelations = relations(parents, ({ one, many }) => ({
  school: one(schools, { fields: [parents.schoolId], references: [schools.id] }),
  students: many(students),
}));

export type Parent = typeof parents.$inferSelect;
export type NewParent = typeof parents.$inferInsert;