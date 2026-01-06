import { pgEnum } from "drizzle-orm/pg-core";

export const userSexEnum = pgEnum("user_sex", ["MALE", "FEMALE"]);
export const dayEnum = pgEnum("day", ["MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY"]);
export const userRoleEnum = pgEnum("user_role", ["SUPER_ADMIN", "ADMIN", "TEACHER", "STUDENT", "PARENT", "LIBRARIAN", "BURSAR"]);

export const termEnum = pgEnum("term_name", ["TERM_ONE", "TERM_TWO", "TERM_THREE"]);

export const paymentMethodEnum = pgEnum("payment_method", ["MPESA", "BANK_DEPOSIT", "CASH", "CHEQUE"]);
export const feeTypeEnum = pgEnum("fee_type", ["TUITION", "BOARDING", "ACTIVITY", "TRANSPORT", "UNIFORM", "EXAM"]);