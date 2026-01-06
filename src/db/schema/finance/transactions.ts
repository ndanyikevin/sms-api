import { pgTable, serial, text, uuid, integer, decimal, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { schools } from "../schools";
import { students } from "../users/students";
import { staff } from "../users/staff";
import { paymentMethodEnum } from "../enums";

export const payments = pgTable("payments", {
  id: serial("id").primaryKey(),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  studentId: uuid("student_id").notNull().references(() => students.id), // Matches student uuid
  
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  method: paymentMethodEnum("method").notNull(), // MPESA, BANK_DEPOSIT, CASH, CHEQUE
  
  // Unique reference prevents duplicate recording of the same M-Pesa code or Bank Slip
  reference: text("reference").unique().notNull(), 
  
  datePaid: timestamp("date_paid").defaultNow().notNull(),
  receivedById: text("received_by_id").references(() => staff.id), // The Bursar/Accountant who handled it

  // Audit & Soft Delete
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
  deletedAt: timestamp("deleted_at"),
});

export const studentBalances = pgTable("student_balances", {
  // studentId is the PK here because it's a 1-to-1 relationship
  studentId: uuid("student_id").primaryKey().references(() => students.id),
  schoolId: uuid("school_id").notNull().references(() => schools.id),
  
  // Balance: Negative means they owe (Arrears), Positive means they overpaid (Credit)
  balance: decimal("balance", { precision: 12, scale: 2 }).default("0").notNull(),
  
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Relationships
export const paymentsRelations = relations(payments, ({ one }) => ({
  school: one(schools, { fields: [payments.schoolId], references: [schools.id] }),
  student: one(students, { fields: [payments.studentId], references: [students.id] }),
  receivedBy: one(staff, { fields: [payments.receivedById], references: [staff.id] }),
}));

export const studentBalancesRelations = relations(studentBalances, ({ one }) => ({
  student: one(students, { fields: [studentBalances.studentId], references: [students.id] }),
  school: one(schools, { fields: [studentBalances.schoolId], references: [schools.id] }),
}));

// Modern Type Inference
export type Payment = typeof payments.$inferSelect;
export type NewPayment = typeof payments.$inferInsert;

export type StudentBalance = typeof studentBalances.$inferSelect;
export type NewStudentBalance = typeof studentBalances.$inferInsert;