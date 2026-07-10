import { render, screen } from "@testing-library/react";
import EmployeeTable from "../EmployeeTable";
import { Employee } from "@/types/employee";

jest.mock("next/link", () => {
  return ({ children }: { children: React.ReactNode }) => children;
});

jest.mock("../DeleteEmployeeDialog", () => {
  return function MockDeleteDialog() {
    return <div>Delete Button</div>;
  };
});

const mockEmployees: Employee[] = [
  {
    id: "1",
    employeeCode: "EMP001",
    firstName: "Harish",
    lastName: "Chouhan",
    email: "harish@test.com",
    department: "Engineering",
    designation: "Developer",
    country: "India",
    status: "ACTIVE",
    salaries: [
      {
        baseSalary: 50000,
        bonus: 0,
        allowance: 0,
        deduction: 0,
        currency: "INR",
      },
    ],
  },
];

describe("EmployeeTable", () => {
  it("renders employee data", () => {
    render(
      <EmployeeTable
        data={mockEmployees}
        onDelete={jest.fn()}
      />
    );

    expect(screen.getByText("EMP001")).toBeInTheDocument();
    expect(screen.getByText("Harish Chouhan")).toBeInTheDocument();
    expect(screen.getByText("Engineering")).toBeInTheDocument();
    expect(screen.getByText("India")).toBeInTheDocument();
  });

  it("shows empty state when no employees exist", () => {
    render(
      <EmployeeTable
        data={[]}
        onDelete={jest.fn()}
      />
    );

    expect(
      screen.getByText("No Employees Found")
    ).toBeInTheDocument();
  });
});