import { EmployeeStatus } from "@prisma/client";

export interface CreateEmployeeDto {
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  designation: string;
  country: string;
  status: EmployeeStatus;

  salary: {
    baseSalary: number;
    bonus?: number;
    allowance?: number;
    deduction?: number;
    currency: string;
  };
}

export interface EmployeeQuery {
  page: number;
  limit: number;
  search?: string;
  department?: string;
  country?: string;
  status?: "ACTIVE" | "INACTIVE";
}