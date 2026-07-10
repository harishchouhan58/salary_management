import {
  createEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} from "../repositories/employee.repository";

import {
  CreateEmployeeDto,
  EmployeeQuery,
} from "../types/employee";

export const getAllEmployees = async (
  query: EmployeeQuery
) => {
  return await getEmployees(query);
};

export const addEmployee = async (
  data: CreateEmployeeDto
) => {
  return await createEmployee(data);
};

export const getEmployee = async (id: string) => {
  return await getEmployeeById(id);
};

export const editEmployee = async (
  id: string,
  data: CreateEmployeeDto
) => {
  return await updateEmployee(id, data);
};

export const removeEmployee = async (id: string) => {
  return await deleteEmployee(id);
};