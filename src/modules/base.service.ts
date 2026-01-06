import { db } from "../db/index.js";
import { eq, and } from "drizzle-orm";
import { AppError } from "../utils/response.js";

export class BaseService {
  constructor(protected table: any) {}

  // Automatically filters by schoolId for multi-tenancy
  async findAll(schoolId: string) {
    return await db.select().from(this.table).where(eq(this.table.schoolId, schoolId));
  }

  async findById(id: string | number, schoolId: string) {
    const [result] = await db.select().from(this.table).where(
      and(eq(this.table.id, id), eq(this.table.schoolId, schoolId))
    );
    if (!result) throw new AppError("Resource not found", 404);
    return result;
  }

  async create(data: any) {
    return await db.insert(this.table).values(data).returning();
  }
}