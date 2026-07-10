import { describe, it, expect, vi, beforeEach } from "vitest";

import { getAnalyticsData } from "../src/services/analytics.service";
import * as analyticsRepository from "../src/repositories/analytics.repository";

vi.mock("../src/repositories/analytics.repository");

describe("Analytics Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("should return analytics data", async () => {
    const analytics = {
      departmentPayroll: [],
      countryDistribution: [],
      salaryStats: {
        _avg: {
          baseSalary: 100000,
        },
        _min: {
          baseSalary: 30000,
        },
        _max: {
          baseSalary: 250000,
        },
      },
      topPaidEmployees: [],
    };

    vi.mocked(
      analyticsRepository.getAnalytics
    ).mockResolvedValue(analytics as any);

    const result = await getAnalyticsData();

    expect(result).toEqual(analytics);

    expect(
      analyticsRepository.getAnalytics
    ).toHaveBeenCalledOnce();
  });
});