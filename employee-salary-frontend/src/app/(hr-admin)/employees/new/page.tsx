import EmployeeForm from "@/components/employee/EmployeeForm";

export default function AddEmployeePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Add Employee
        </h1>

        <p className="mt-2 text-slate-500">
          Create a new employee record.
        </p>
      </div>

      <EmployeeForm />
    </div>
  );
}