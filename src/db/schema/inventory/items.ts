import { pgTable, serial, text, uuid, integer, pgEnum, decimal, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { departments } from "../academics/departments";
import { inventoryTransactions } from "./transactions";

export const storeTypeEnum = pgEnum("store_type", ["LABORATORY", "GENERAL"]);
export const itemTypeEnum = pgEnum("item_type", ["CONSUMABLE", "NON_CONSUMABLE"]);

export const inventoryItems = pgTable("inventory_items", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  departmentId: integer("department_id").references(() => departments.id),
  
  name: text("name").notNull(), // e.g., "Concentrated Sulphuric Acid" or "Chalk"
  sku: text("sku").unique(), // Barcode for scanning with a mobile app
  description: text("description"),
  storeType: storeTypeEnum("store_type").notNull(),
  itemType: itemTypeEnum("item_type").notNull(),
  
  // Quantities
  unitOfMeasure: text("unit_of_measure").notNull(), // e.g., "Litres", "Pieces", "Packets"
  currentStock: decimal("current_stock", { precision: 10, scale: 2 }).default("0").notNull(),
  reorderLevel: decimal("reorder_level", { precision: 10, scale: 2 }).default("5").notNull(),
  
  location: text("location"), // e.g., "Shelf A, Cabinet 2"

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const inventoryItemsRelations = relations(inventoryItems, ({ one, many }) => ({
  school: one(schools, { fields: [inventoryItems.schoolId], references: [schools.id] }),
  department: one(departments, { fields: [inventoryItems.departmentId], references: [departments.id] }),
  transactions: many(inventoryTransactions),
}));

// Modern Type Inference
export type InventoryItem = typeof inventoryItems.$inferSelect;
export type NewInventoryItem = typeof inventoryItems.$inferInsert;