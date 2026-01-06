import { pgTable, text, timestamp, uuid, boolean } from "drizzle-orm/pg-core";

export const schools = pgTable("schools", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").unique().notNull(), // e.g., "greenwood-high"
  schooCode: text("school_code").unique().notNull(),
  schoolContact: text("school_contact").unique().notNull(),
  schoolPostalCode: text("school_postal_code"),
  schoolPostalAddress: text("school_postal_address"),
  schoolPostalOffice: text("school_postal_office"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});