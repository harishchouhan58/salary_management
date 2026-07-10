import { getAnalytics } from "@/services/analytics.service";

export default async function TopPaidEmployees() {
  const response = await getAnalytics();

  const employees = response.data.topPaidEmployees;

  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold">
        Top 10 Highest Paid Employees
      </h2>

      <table className="w-full">
        <thead className="border-b">
          <tr>
            <th className="pb-3 text-left">Employee</th>
            <th className="pb-3 text-left">Department</th>
            <th className="pb-3 text-left">Country</th>
            <th className="pb-3 text-right">Salary</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((salary) => (
            <tr
              key={salary.id}
              className="border-b last:border-0"
            >
              <td className="py-3">
                <div className="font-medium">
                  {salary.employee.firstName}{" "}
                  {salary.employee.lastName}
                </div>

                <div className="text-sm text-slate-500">
                  {salary.employee.employeeCode}
                </div>
              </td>

              <td>{salary.employee.department}</td>

              <td>{salary.employee.country}</td>

              <td className="text-right font-semibold">
                ₹{salary.baseSalary.toLocaleString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}