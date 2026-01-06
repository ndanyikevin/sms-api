import { pgTable, serial, integer, uuid, text, decimal, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { inventoryItems } from "./items";
import { staff } from "../users/staff";

export const transactionTypeEnum = pgEnum("transaction_type", [
  "STOCK_IN",   // New purchases or donations
  "STOCK_OUT",  // Issued to teachers/departments
  "DISPOSED",   // Expired chemicals or broken equipment
  "RETURNED"    // Unused items brought back to the store
]);

export const inventoryTransactions = pgTable("inventory_transactions", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  itemId: integer("item_id").notNull().references(() => inventoryItems.id),
  
  // The staff member responsible for the move (Storekeeper or HOD)
  staffId: text("staff_id").notNull().references(() => staff.id),
  
  type: transactionTypeEnum("type").notNull(),
  quantity: decimal("quantity", { precision: 10, scale: 2 }).notNull(),
  reason: text("reason"), // e.g., "Chemistry Form 4 Practical" or "Purchase Order #502"

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const inventoryTransactionsRelations = relations(inventoryTransactions, ({ one }) => ({
  school: one(schools, { fields: [inventoryTransactions.schoolId], references: [schools.id] }),
  item: one(inventoryItems, { fields: [inventoryTransactions.itemId], references: [inventoryItems.id] }),
  staff: one(staff, { fields: [inventoryTransactions.staffId], references: [staff.id] }),
}));

// Modern Type Inference
export type InventoryTransaction = typeof inventoryTransactions.$inferSelect;
export type NewInventoryTransaction = typeof inventoryTransactions.$inferInsert;