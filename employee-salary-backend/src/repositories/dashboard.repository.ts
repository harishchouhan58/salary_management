import prisma from "../config/prisma";

export const getDashboardStats = async () => {
  const [
    totalEmployees,
    activeEmployees,
    inactiveEmployees,
    salaryStats,
    countries,
  ] = await Promise.all([
    prisma.employee.count(),

    prisma.employee.count({
      where: {
        status: "ACTIVE",
      },
    }),

    prisma.employee.count({
      where: {
        status: "INACTIVE",
      },
    }),

    prisma.salary.aggregate({
      _sum: {
        baseSalary: true,
      },
      _avg: {
        baseSalary: true,
      },
    }),

    prisma.employee.groupBy({
      by: ["country"],
    }),
  ]);

  return {
    totalEmployees,

    activeEmployees,

    inactiveEmployees,

    totalPayroll: salaryStats._sum.baseSalary ?? 0,

    averageSalary: Math.round(
      salaryStats._avg.baseSalary ?? 0
    ),

    totalCountries: countries.length,
  };
};