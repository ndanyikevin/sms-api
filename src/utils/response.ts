import type { Context } from "hono";

export const sendResponse = (c: Context, data: any, message = "Success", status = 200) => {
  return c.json({
    success: true,
    message,
    data,
    schoolId: c.get("schoolId"), // Echo back the tenant context for safety
  }, status as any);
};

export class AppError extends Error {
  constructor(public message: string, public statusCode: number = 400) {
    super(message);
  }
}