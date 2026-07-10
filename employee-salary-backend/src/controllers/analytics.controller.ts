import { Request, Response } from "express";
import { asyncHandler } from "../utils/asyncHandler";
import { getAnalyticsData } from "../services/analytics.service";

export const getAnalytics = asyncHandler(
  async (req: Request, res: Response) => {
    const analytics = await getAnalyticsData();

    res.json({
      success: true,
      data: analytics,
    });
  }
);