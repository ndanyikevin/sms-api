import { db } from "@/db/index.js";
import { dutySessions, teacherDutyAssignments, prefectDutyAssignments } from "@/db/schema/academics/duty-roster.js";

export class DutyService {
  static async assignWeeklyDuty(data: {
    schoolId: string;
    weekId: number;
    teachers: { id: string, role?: string }[];
    prefects: { id: string, position?: string }[];
  }) {
    return await db.transaction(async (tx) => {
      // 1. Create the Session
      const [session] = await tx.insert(dutySessions).values({
        schoolId: data.schoolId,
        weekId: data.weekId,
      }).returning();

      // 2. Bulk Insert Teachers
      if (data.teachers.length > 0) {
        await tx.insert(teacherDutyAssignments).values(
          data.teachers.map(t => ({
            dutySessionId: session.id,
            teacherId: t.id,
            role: t.role
          }))
        );
      }

      // 3. Bulk Insert Prefects
      if (data.prefects.length > 0) {
        await tx.insert(prefectDutyAssignments).values(
          data.prefects.map(p => ({
            dutySessionId: session.id,
            prefectId: p.id,
            position: p.position
          }))
        );
      }

      return session;
    });
  }
}