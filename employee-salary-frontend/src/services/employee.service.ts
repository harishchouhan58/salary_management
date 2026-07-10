import { api } from "./api";
import { Employee, CreateEmployeePayload } from "@/types/employee";


interface EmployeeResponse {
  success: boolean;
  data: {
    employees: Employee[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  };
}

interface EmployeeQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  department?: string;
  country?: string;
  status?: "ACTIVE" | "INACTIVE";
}

export const getEmployees = async (
  params: EmployeeQueryParams = {}
): Promise<EmployeeResponse> => {
  const query = new URLSearchParams();

  if (params.page) query.append("page", params.page.toString());
  if (params.limit) query.append("limit", params.limit.toString());
  if (params.search) query.append("search", params.search);
  if (params.department) query.append("department", params.department);
  if (params.country) query.append("country", params.country);
  if (params.status) query.append("status", params.status);

  return api<EmployeeResponse>(`/employees?${query.toString()}`);
};

export const createEmployee = async (
  employee: CreateEmployeePayload
) => {
  return api("/employees", {
    method: "POST",
    body: JSON.stringify(employee),
  });
};

interface EmployeeByIdResponse {
  success: boolean;
  data: Employee;
}

export const getEmployeeById = async (id: string) => {
  return api<EmployeeByIdResponse>(`/employees/${id}`);
};

export const updateEmployee = async (
  id: string,
  employee: CreateEmployeePayload
) => {
  return api(`/employees/${id}`, {
    method: "PUT",
    body: JSON.stringify(employee),
  });
};

export const deleteEmployee = async (id: string) => {
  return api(`/employees/${id}`, {
    method: "DELETE",
  });
};