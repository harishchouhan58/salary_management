import { getAnalytics } from "../repositories/analytics.repository";

export const getAnalyticsData = async () => {
  return getAnalytics();
};