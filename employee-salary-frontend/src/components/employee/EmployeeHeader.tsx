import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function EmployeeHeader() {
  return (
    <div className="flex items-center justify-between">
      <div>
        <h1 className="text-3xl font-bold">
          Employees
        </h1>

        <p className="text-slate-500">
          Manage employee salary records.
        </p>
      </div>

      <Button >
        <Link href="/employees/new">
          Add Employee
        </Link>
      </Button>
    </div>
  );
}