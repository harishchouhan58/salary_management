import { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { CreateEmployeeDto, EmployeeQuery } from "../types/employee";

export const getEmployees = async (query: EmployeeQuery) => {
  const {
    page,
    limit,
    search,
    department,
    country,
    status,
  } = query;

  const skip = (page - 1) * limit;

  const where: Prisma.EmployeeWhereInput = {};

  if (search) {
    where.OR = [
      {
        firstName: {
          contains: search,
        },
      },
      {
        lastName: {
          contains: search,
        },
      },
      {
        employeeCode: {
          contains: search,
        },
      },
      {
        email: {
          contains: search,
        },
      },
    ];
  }

  if (department) {
    where.department = department;
  }

  if (country) {
    where.country = country;
  }

  if (status) {
    where.status = status;
  }

  const [employees, total] = await Promise.all([
    prisma.employee.findMany({
      where,

      include: {
        salaries: {
          orderBy: {
            effectiveFrom: "desc",
          },
          take: 1,
        },
      },

      skip,

      take: limit,

      orderBy: {
        createdAt: "desc",
      },
    }),

    prisma.employee.count({
      where,
    }),
  ]);

  return {
    employees,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const createEmployee = async (data: CreateEmployeeDto) => {
  return prisma.employee.create({
    data: {
      employeeCode: data.employeeCode,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      department: data.department,
      designation: data.designation,
      country: data.country,
      status: data.status,

      salaries: {
        create: {
          baseSalary: data.salary.baseSalary,
          bonus: data.salary.bonus ?? 0,
          allowance: data.salary.allowance ?? 0,
          deduction: data.salary.deduction ?? 0,
          currency: data.salary.currency,
          effectiveFrom: new Date(),
        },
      },
    },

    include: {
      salaries: true,
    },
  });
};

export const getEmployeeById = async (id: string) => {
  return prisma.employee.findUnique({
    where: {
      id,
    },
    include: {
      salaries: {
        orderBy: {
          effectiveFrom: "desc",
        },
        take: 1,
      },
    },
  });
};

export const updateEmployee = async (
  id: string,
  data: CreateEmployeeDto
) => {
  return prisma.employee.update({
    where: {
      id,
    },

    data: {
      employeeCode: data.employeeCode,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      department: data.department,
      designation: data.designation,
      country: data.country,
      status: data.status,

      salaries: {
        create: {
          baseSalary: data.salary.baseSalary,
          bonus: data.salary.bonus ?? 0,
          allowance: data.salary.allowance ?? 0,
          deduction: data.salary.deduction ?? 0,
          currency: data.salary.currency,
          effectiveFrom: new Date(),
        },
      },
    },

    include: {
      salaries: true,
    },
  });
};

export const deleteEmployee = async (id: string) => {
  return prisma.employee.delete({
    where: {
      id,
    },
  });
};