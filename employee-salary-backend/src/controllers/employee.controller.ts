import { Request, Response } from "express";
import { createEmployeeSchema } from "../validators/employee.validator";
import { asyncHandler } from "../utils/asyncHandler";

import {
  addEmployee,
  getAllEmployees,
  getEmployee,
  editEmployee,
  removeEmployee,
} from "../services/employee.service";

export const getEmployees = asyncHandler(
  async (req: Request, res: Response) => {
    const query = {
      page: Number(req.query.page) || 1,
      limit: Number(req.query.limit) || 10,
      search: req.query.search?.toString(),
      department: req.query.department?.toString(),
      country: req.query.country?.toString(),
      status: req.query.status as "ACTIVE" | "INACTIVE" | undefined,
    };

    const employees = await getAllEmployees(query);

    res.status(200).json({
      success: true,
      data: employees,
    });
  }
);

export const createEmployee = asyncHandler(
  async (req: Request, res: Response) => {
    const body = createEmployeeSchema.parse(req.body);

    const employee = await addEmployee(body);

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: employee,
    });
  }
);

export const getEmployeeById = asyncHandler(
  async (req: Request, res: Response) => {
    const employee = await getEmployee( req.params.id as string);

    res.status(200).json({
      success: true,
      data: employee,
    });
  }
);

export const updateEmployee = asyncHandler(
  async (req: Request, res: Response) => {
    const body = createEmployeeSchema.parse(req.body);

    const employee = await editEmployee(
      req.params.id as string,
      body
    );

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      data: employee,
    });
  }
);

export const deleteEmployee = asyncHandler(
  async (req: Request, res: Response) => {
    const id = req.params.id as string;

    await removeEmployee(id);

    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
    });
  }
);