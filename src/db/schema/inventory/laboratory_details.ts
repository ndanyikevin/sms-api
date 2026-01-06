import { pgTable, serial, integer, timestamp, text, pgEnum, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { inventoryItems } from "./items";

export const hazardLevelEnum = pgEnum("hazard_level", ["NONE", "CORROSIVE", "FLAMMABLE", "TOXIC"]);

export const labDetails = pgTable("lab_details", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  itemId: integer("item_id").notNull().references(() => inventoryItems.id),
  
  // Specifics for chemicals/reagents
  expiryDate: timestamp("expiry_date"),
  hazardLevel: hazardLevelEnum("hazard_level").default("NONE"),
  storageInstructions: text("storage_instructions"),

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const labDetailsRelations = relations(labDetails, ({ one }) => ({
  school: one(schools, { fields: [labDetails.schoolId], references: [schools.id] }),
  item: one(inventoryItems, { fields: [labDetails.itemId], references: [inventoryItems.id] }),
}));

// Modern Type Inference
export type LabDetail = typeof labDetails.$inferSelect;
export type NewLabDetail = typeof labDetails.$inferInsert;