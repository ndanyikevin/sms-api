import { Hono } from "hono";
// import { errorHandler } from "./middleware/error.middleware.js";
// import { tenantMiddleware } from "./middleware/tenant.middleware.js";
// import paymentRoutes from "./modules/finance/payment.routes.js";

const app = new Hono();

// Global Middleware
// app.use("*", tenantMiddleware);
// app.onError(errorHandler);

// // Routes
// app.route("/api/finance/payments", paymentRoutes);

export default app;