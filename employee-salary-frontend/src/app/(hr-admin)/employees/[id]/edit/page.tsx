import EmployeeForm from "@/components/employee/EmployeeForm";
import { getEmployeeById } from "@/services/employee.service";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditEmployeePage({ params }: Props) {
  const { id } = await params;

  const response = await getEmployeeById(id);

  const employee = response.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Edit Employee
        </h1>

        <p className="text-slate-500">
          Employee Code : {employee.employeeCode}
        </p>
      </div>

      <EmployeeForm
        employeeId={employee.id}
        initialData={{
          employeeCode: employee.employeeCode,
          firstName: employee.firstName,
          lastName: employee.lastName,
          email: employee.email,
          department: employee.department,
          designation: employee.designation,
          country: employee.country,
          salary: employee.salaries[0]?.baseSalary.toString() ?? "",
          status: employee.status,
        }}
      />
    </div>
  );
}