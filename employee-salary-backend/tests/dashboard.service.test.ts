import { describe, it, expect, vi, beforeEach } from "vitest";

import { getDashboardData } from "../src/services/dashboard.service";
import * as dashboardRepository from "../src/repositories/dashboard.repository";

vi.mock("../src/repositories/dashboard.repository");

describe("Dashboard Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return dashboard statistics", async () => {
    const dashboard = {
      totalEmployees: 10000,
      activeEmployees: 9000,
      inactiveEmployees: 1000,
      totalPayroll: 120000000,
      averageSalary: 120000,
      totalCountries: 5,
    };

    vi.mocked(
      dashboardRepository.getDashboardStats
    ).mockResolvedValue(dashboard);

    const result = await getDashboardData();

    expect(result).toEqual(dashboard);

    expect(
      dashboardRepository.getDashboardStats
    ).toHaveBeenCalledOnce();
  });
});