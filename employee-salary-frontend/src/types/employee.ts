export interface Salary {
  baseSalary: number;
  bonus: number;
  allowance: number;
  deduction: number;
  currency: string;
}

export interface Employee {
  id: string;
  employeeCode: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  designation: string;
  country: string;
  status: "ACTIVE" | "INACTIVE";
  salaries: Salary[];
}

export interface CreateEmployeePayload {
  employeeCode: string;

  firstName: string;
  lastName: string;
  email: string;

  department: string;
  designation: string;
  country: string;

  status: "ACTIVE" | "INACTIVE";

  salary: Salary;
}