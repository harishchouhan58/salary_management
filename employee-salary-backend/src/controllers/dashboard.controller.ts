import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { getDashboardData } from "../services/dashboard.service";

export const getDashboard = asyncHandler(
  async (req: Request, res: Response) => {
    const dashboard = await getDashboardData();

    res.status(200).json({
      success: true,
      data: dashboard,
    });
  }
);