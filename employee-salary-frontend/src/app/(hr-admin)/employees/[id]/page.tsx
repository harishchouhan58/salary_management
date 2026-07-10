import { getEmployeeById } from "@/services/employee.service";
import { formatCurrency } from "@/lib/format";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function EmployeeDetailsPage({
  params,
}: Props) {
  const { id } = await params;

  const response = await getEmployeeById(id);

  const employee = response.data;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Employee Details
        </h1>

        <p className="text-slate-500">
          View employee information
        </p>
      </div>

      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <div className="grid grid-cols-2 gap-6">

          <div>
            <p className="text-sm text-slate-500">
              Employee Code
            </p>

            <p className="font-semibold">
              {employee.employeeCode}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Name
            </p>

            <p className="font-semibold">
              {employee.firstName} {employee.lastName}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Department
            </p>

            <p className="font-semibold">
              {employee.department}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Country
            </p>

            <p className="font-semibold">
              {employee.country}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Designation
            </p>

            <p className="font-semibold">
              {employee.designation}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Salary
            </p>

            <p className="font-semibold">
              {formatCurrency(
                employee.salaries[0]?.baseSalary ?? 0
              )}
            </p>
          </div>

          <div>
            <p className="text-sm text-slate-500">
              Status
            </p>

            <span
              className={`rounded-full px-3 py-1 text-sm ${
                employee.status === "ACTIVE"
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {employee.status}
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}