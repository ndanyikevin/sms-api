import { payments, studentBalances } from "../../db/schema/finance/transactions.js";
import { BaseService } from "../base.service.js";
import { db } from "../../db/index.js";
import { eq, sql } from "drizzle-orm";

export class PaymentService extends BaseService {
  constructor() {
    super(payments);
  }

  // Custom logic unique to payments
  async processPayment(data: typeof payments.$inferInsert) {
    return await db.transaction(async (tx) => {
      // 1. Record the payment
      const [newPayment] = await tx.insert(payments).values(data).returning();

      // 2. Update the student balance (Atomic update)
      await tx.update(studentBalances)
        .set({ 
          balance: sql`${studentBalances.balance} - ${data.amount}`,
          updatedAt: new Date()
        })
        .where(eq(studentBalances.studentId, data.studentId));

      return newPayment;
    });
  }
}