import { api } from "./api";
import { DashboardStats } from "@/types/dashboard";

interface DashboardResponse {
  success: boolean;
  data: DashboardStats;
}

export const getDashboard = async (): Promise<DashboardStats> => {
  const response = await api<DashboardResponse>("/dashboard");
  return response.data;
};