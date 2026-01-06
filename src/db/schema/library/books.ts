import { pgTable, serial, text, integer, uuid, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { bookBorrows } from "./book_borrows";

export const books = pgTable("books", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  
  title: text("title").notNull(),
  publisher: text("publisher").notNull(),
  author: text("author").notNull(),
  isbn: text("isbn"), // International Standard Book Number
  
  // Inventory tracking
  totalCopies: integer("total_copies").default(1).notNull(),
  availableCopies: integer("available_copies").default(1).notNull(),

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const booksRelations = relations(books, ({ one, many }) => ({
  school: one(schools, { fields: [books.schoolId], references: [schools.id] }),
  borrows: many(bookBorrows), 
}));

export type Book = typeof books.$inferSelect;
export type NewBook = typeof books.$inferInsert;