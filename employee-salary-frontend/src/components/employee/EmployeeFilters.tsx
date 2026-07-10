"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import AppSelect from "@/components/common/AppSelect";
import {
  countries,
  departments,
  statuses,
} from "@/constants/employee";

interface EmployeeFiltersProps {
  search: string;
  department: string;
  country: string;
  status: "" | "ACTIVE" | "INACTIVE";

  onSearchChange: (value: string) => void;
  onDepartmentChange: (value: string) => void;
  onCountryChange: (value: string) => void;
  onStatusChange: (value: "" | "ACTIVE" | "INACTIVE") => void;

  onReset: () => void;
}

export default function EmployeeFilters({
  search,
  department,
  country,
  status,
  onSearchChange,
  onDepartmentChange,
  onCountryChange,
  onStatusChange,
  onReset,
}: EmployeeFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 rounded-xl border bg-white p-4">
      <div className="relative">
        <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />

        <Input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search employee..."
          className="w-72 pl-10"
        />
      </div>

      <AppSelect
  value={department}
  placeholder="Department"
  options={departments}
  onValueChange={onDepartmentChange}
/>

      <AppSelect
  value={country}
  placeholder="Country"
  options={countries}
  onValueChange={onCountryChange}
/>

      <AppSelect
  value={status}
  placeholder="Status"
  options={statuses}
  onValueChange={onStatusChange}
/>

      <Button
  variant="outline"
  onClick={onReset}
>
  Reset
</Button>
    </div>
  );
}