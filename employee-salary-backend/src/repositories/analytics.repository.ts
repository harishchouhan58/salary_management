import prisma from "../config/prisma";

export const getAnalytics = async () => {
  const [
    departmentPayroll,
    countryDistribution,
    salaryStats,
    topPaidEmployees,
  ] = await Promise.all([
    prisma.employee.groupBy({
      by: ["department"],
      _count: true,
    }),

    prisma.employee.groupBy({
      by: ["country"],
      _count: true,
    }),

    prisma.salary.aggregate({
      _avg: {
        baseSalary: true,
      },
      _min: {
        baseSalary: true,
      },
      _max: {
        baseSalary: true,
      },
    }),

    prisma.salary.findMany({
      take: 10,
      orderBy: {
        baseSalary: "desc",
      },
      include: {
        employee: true,
      },
    }),
  ]);

  return {
    departmentPayroll,
    countryDistribution,
    salaryStats,
    topPaidEmployees,
  };
};