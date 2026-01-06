import { pgTable, serial, text, integer, uuid, timestamp, pgEnum, boolean } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { students } from "../users/students";
import { staff } from "../users/staff";
import { books } from "./books";

export const borrowStatusEnum = pgEnum("borrow_status", ["ISSUED", "RETURNED", "LOST", "DAMAGED"]);

export const bookBorrows = pgTable("book_borrows", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  bookId: integer("book_id").notNull().references(() => books.id),
  
  // Can be borrowed by a student or a staff member
  studentId: uuid("student_id").references(() => students.id),
  staffId: text("staff_id").references(() => staff.id),

  // The unique identifier on the physical book (e.g., "LIB/CHEM/2024/005")
  accessionNumber: text("accession_number").notNull(),
  
  status: borrowStatusEnum("status").default("ISSUED").notNull(),
  issueDate: timestamp("issue_date").defaultNow().notNull(),
  dueDate: timestamp("due_date").notNull(),
  returnDate: timestamp("return_date"),
  
  // Fine management
  isFinePaid: boolean("is_fine_paid").default(false).notNull(),
  remarks: text("remarks"),

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

// Relationships
export const bookBorrowsRelations = relations(bookBorrows, ({ one }) => ({
  school: one(schools, { fields: [bookBorrows.schoolId], references: [schools.id] }),
  book: one(books, { fields: [bookBorrows.bookId], references: [books.id] }),
  student: one(students, { fields: [bookBorrows.studentId], references: [students.id] }),
  staff: one(staff, { fields: [bookBorrows.staffId], references: [staff.id] }),
}));

// Modern Type Inference
export type BookBorrow = typeof bookBorrows.$inferSelect;
export type NewBookBorrow = typeof bookBorrows.$inferInsert;