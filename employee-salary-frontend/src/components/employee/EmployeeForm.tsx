"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  createEmployee,
  updateEmployee,
} from "@/services/employee.service";

interface EmployeeFormProps {
  employeeId?: string;
  initialData?: {
    employeeCode: string;
    firstName: string;
    lastName: string;
    email: string;
    department: string;
    designation: string;
    country: string;
    salary: string;
    status: "ACTIVE" | "INACTIVE";
  };
}

export default function EmployeeForm({
  employeeId,
  initialData,
}: EmployeeFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState(
    initialData ?? {
      employeeCode: "",
      firstName: "",
      lastName: "",
      email: "",
      department: "",
      designation: "",
      country: "",
      salary: "",
      status: "ACTIVE" as const,
    }
  );

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
      employeeCode: formData.employeeCode,
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      department: formData.department,
      designation: formData.designation,
      country: formData.country,
      status: formData.status,

      salary: {
        baseSalary: Number(formData.salary),
        bonus: 0,
        allowance: 0,
        deduction: 0,
        currency: "INR",
      },
    };

    if (employeeId) {
      await updateEmployee(employeeId, payload);
    } else {
      await createEmployee(payload);
    }

      router.push("/employees");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to create employee");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-xl border bg-white p-6 shadow-sm"
    >
      <div className="grid grid-cols-2 gap-4">
      <Input
  name="employeeCode"
  placeholder="Employee Code"
  value={formData.employeeCode}
  onChange={handleChange}
/>
        <Input
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={handleChange}
        />

        <Input
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={handleChange}
        />

        <Input
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />

        <Input
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
        />

        <Input
          name="designation"
          placeholder="Designation"
          value={formData.designation}
          onChange={handleChange}
        />

        <Input
          name="country"
          placeholder="Country"
          value={formData.country}
          onChange={handleChange}
        />

        <Input
          name="salary"
          type="number"
          placeholder="Salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <Input
          name="status"
          placeholder="ACTIVE"
          value={formData.status}
          onChange={handleChange}
        />
      </div>

      <div className="flex justify-end gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={() => router.back()}
        >
          Cancel
        </Button>

        <Button
          type="submit"
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Employee"}
        </Button>
      </div>
    </form>
  );
}