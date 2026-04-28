import express from "express";
import { PORT } from "./config/env.js";
import authRouter from "./routes/auth.routes.js";
import useRouter from "./routes/user.routes.js";
import subscriptionRouter from "./routes/subscription.routes.js";
import connectDB from "./database/mongodb.js";
import errorMiddleware from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";
import arcjetMiddlware from "./middlewares/arcjet.middleware.js";
import workflowRouter from "./routes/workflow.route.js";

const app = express();
// Our middlewares (should be before the rest)
app.use(arcjetMiddlware);
// === Our middlewares (should be before the rest) ===

// Built-in middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
// === Built-in middlewares ===

// Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", useRouter);
app.use("/api/v1/subscriptions", subscriptionRouter);
app.use("/api/v1/workflows", workflowRouter);
// === Routes ===

// Our middlewares
app.use(errorMiddleware);
// === Our middlewares ===

app.listen(PORT, async () => {
  console.log(
    `Subscription Tracker API is running on http://localhost:${PORT}`
  );
  await connectDB();
});
