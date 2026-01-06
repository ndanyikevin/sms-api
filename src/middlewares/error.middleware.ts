import type { Context, Next } from "hono";
import { AppError } from "../utils/response.js";

export const tenantMiddleware = async (c: Context, next: Next) => {
  const schoolId = c.req.header("x-school-id");
  
  if (!schoolId) {
    throw new AppError("School context is required", 401);
  }

  // Set the schoolId in Hono's context for use in Services
  c.set("schoolId", schoolId);
  
  await next();
};