export interface AnalyticsResponse {
  success: boolean;
  data: {
    departmentPayroll: {
      department: string;
     _count: number;
    }[];

    countryDistribution: {
      country: string;
     _count: number;
    }[];

    salaryStats: {
      _avg: {
        baseSalary: number | null;
      };
      _min: {
        baseSalary: number | null;
      };
      _max: {
        baseSalary: number | null;
      };
    };

    topPaidEmployees: any[];
  };
}