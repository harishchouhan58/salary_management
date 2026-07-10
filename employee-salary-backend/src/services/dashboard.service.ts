import { getDashboardStats } from "../repositories/dashboard.repository";

export const getDashboardData = async () => {
  return await getDashboardStats();
};