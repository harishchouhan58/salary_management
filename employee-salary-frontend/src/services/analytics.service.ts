import { api } from "./api";
import { AnalyticsResponse } from "@/types/analytics";

export const getAnalytics = async () => {
  return api<AnalyticsResponse>("/analytics");
};