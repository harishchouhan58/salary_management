import { z } from "zod";

export const createEmployeeSchema = z.object({
  employeeCode: z.string(),

  firstName: z.string(),

  lastName: z.string(),

  email: z.string().email(),

  department: z.string(),

  designation: z.string(),

  country: z.string(),

  status: z.enum(["ACTIVE", "INACTIVE"]),

  salary: z.object({
    baseSalary: z.number(),

    bonus: z.number().optional(),

    allowance: z.number().optional(),

    deduction: z.number().optional(),

    currency: z.string(),
  }),
});