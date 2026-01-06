import { pgTable, serial, text, uuid, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { students } from "../users/students";
import { inventoryItems } from "../inventory/items";

export const storeCharges = pgTable("store_charges", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  
  // Link to the student being charged
  studentId: uuid("student_id").notNull().references(() => students.id),
  
  // Link to the inventory item consumed
  itemId: integer("item_id").notNull().references(() => inventoryItems.id),
  
  quantity: integer("quantity").notNull(),
  totalCost: decimal("total_cost", { precision: 12, scale: 2 }).notNull(),
  dateCharged: timestamp("date_charged").defaultNow().notNull(),

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const storeChargesRelations = relations(storeCharges, ({ one }) => ({
  school: one(schools, { fields: [storeCharges.schoolId], references: [schools.id] }),
  student: one(students, { fields: [storeCharges.studentId], references: [students.id] }),
  item: one(inventoryItems, { fields: [storeCharges.itemId], references: [inventoryItems.id] }),
}));

// Modern Type Inference
export type StoreCharge = typeof storeCharges.$inferSelect;
export type NewStoreCharge = typeof storeCharges.$inferInsert;