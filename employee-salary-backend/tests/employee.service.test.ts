import { describe, it, expect, vi, beforeEach } from "vitest";

import {
  getAllEmployees,
  addEmployee,
  getEmployee,
  editEmployee,
  removeEmployee,
} from "../src/services/employee.service";

import * as employeeRepository from "../src/repositories/employee.repository";

vi.mock("../src/repositories/employee.repository");

describe("Employee Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return all employees", async () => {
    const mockResponse = {
      employees: [],
      pagination: {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
      },
    };

    vi.mocked(employeeRepository.getEmployees).mockResolvedValue(mockResponse);

    const result = await getAllEmployees({
      page: 1,
      limit: 10,
    });

    expect(result).toEqual(mockResponse);
    expect(employeeRepository.getEmployees).toHaveBeenCalledOnce();
  });

  it("should create employee", async () => {
    const employee = {
      employeeCode: "EMP001",
      firstName: "Harish",
      lastName: "Chouhan",
      email: "harish@test.com",
      department: "Engineering",
      designation: "Developer",
      country: "India",
      status: "ACTIVE",
      salary: {
        baseSalary: 50000,
        bonus: 0,
        allowance: 0,
        deduction: 0,
        currency: "INR",
      },
    };

    vi.mocked(employeeRepository.createEmployee).mockResolvedValue(employee as any);

    const result = await addEmployee(employee);

    expect(result).toEqual(employee);
    expect(employeeRepository.createEmployee).toHaveBeenCalledOnce();
  });

  it("should return employee by id", async () => {
    const employee = {
      id: "1",
      firstName: "Harish",
    };

    vi.mocked(employeeRepository.getEmployeeById).mockResolvedValue(employee as any);

    const result = await getEmployee("1");

    expect(result).toEqual(employee);
    expect(employeeRepository.getEmployeeById).toHaveBeenCalledWith("1");
  });

  it("should delete employee", async () => {
    vi.mocked(employeeRepository.deleteEmployee).mockResolvedValue({} as any);

    await removeEmployee("1");

    expect(employeeRepository.deleteEmployee).toHaveBeenCalledWith("1");
  });
});