import express from "express";
import cors from "cors";
import employeeRoutes from "./routes/employee.routes";
import dashboardRoutes from "./routes/dashboard.routes";
import analyticsRoutes from "./routes/analytics.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    message: "Employee Salary Management API",
  });
});

app.use("/api/employees", employeeRoutes);

import { errorMiddleware } from "./middleware/error.middleware";

// all routes
app.use("/api/employees", employeeRoutes);
app.use("/api/dashboard", dashboardRoutes); 
app.use("/api/analytics", analyticsRoutes);
// always last
app.use(errorMiddleware);

export default app;