"use client";

import { Eye, Pencil, Trash2 } from "lucide-react";
import { Employee } from "@/types/employee";
import Link from "next/link";
import DeleteEmployeeDialog from "./DeleteEmployeeDialog";

interface Props {
  data: Employee[];
  onDelete: () => void;
}

export default function EmployeeTable({
  data,
  onDelete,
}: Props) {
  return (
    <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
      <table className="w-full">
        <thead className="bg-slate-100">
          <tr>
            <th className="p-3 text-left">Employee ID</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Department</th>
            <th className="p-3 text-left">Country</th>
            <th className="p-3 text-left">Salary</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {data.map((employee) => (
            <tr
              key={employee.id}
              className="border-t hover:bg-slate-50"
            >
              <td className="p-3">{employee.employeeCode}</td>

              <td className="p-3 font-medium">
                {employee.firstName} {employee.lastName}
              </td>

              <td className="p-3">{employee.department}</td>

              <td className="p-3">{employee.country}</td>

              <td className="p-3 font-medium">
                ₹{(employee.salaries?.[0]?.baseSalary ?? 0).toLocaleString()}
              </td>

              <td className="p-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    employee.status === "ACTIVE"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {employee.status}
                </span>
              </td>

              <td className="p-3">
                <div className="flex items-center justify-center gap-2">
                  <Link
                    href={`/employees/${employee.id}`}
                    className="rounded-md p-2 hover:bg-slate-100"
                  >
                    <Eye size={18} />
                  </Link>

                  <Link
                    href={`/employees/${employee.id}/edit`}
                    className="rounded-md p-2 hover:bg-slate-100"
                >
                    <Pencil size={18}/>
                </Link>

                  <DeleteEmployeeDialog
                    id={employee.id}
                    onDelete={onDelete}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {data.length === 0 && (
        <div className="py-20 text-center">

          <h3 className="text-xl font-semibold">
              No Employees Found
          </h3>

          <p className="text-slate-500 mt-2">
              Try changing your search filters.
          </p>

      </div>
      )}
    </div>
  );
}