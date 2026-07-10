"use client";

import { useEffect, useMemo, useState } from "react";

import EmployeeHeader from "@/components/employee/EmployeeHeader";
import EmployeeFilters from "@/components/employee/EmployeeFilters";
import EmployeePagination from "@/components/employee/EmployeePagination";
import EmployeeTable from "@/components/employee/EmployeeTable";

import { Employee } from "@/types/employee";
import { getEmployees } from "@/services/employee.service";

export default function EmployeesPage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [department, setDepartment] = useState("");
  const [country, setCountry] = useState("");
  const [status, setStatus] = useState<"ACTIVE" | "INACTIVE" | "">("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  
const loadEmployees = async () => {
  try {

    const response = await getEmployees({
      page,
      search,
      department,
      country,
      status: status || undefined,
    });

    setEmployees(response.data.employees);
    setTotalPages(response.data.pagination.totalPages);
  } catch (error) {
    console.error(error);
  }
};

useEffect(() => {
  loadEmployees();
}, [page, search, department, country, status]);



  return (
    <div className="space-y-6">
      <EmployeeHeader />

      <EmployeeFilters
        search={search}
        department={department}
        country={country}
        status={status}
        onSearchChange={setSearch}
        onDepartmentChange={setDepartment}
        onCountryChange={setCountry}
        onStatusChange={setStatus}
        onReset={() => {
          setSearch("");
          setDepartment("");
          setCountry("");
          setStatus("");
          setPage(1);
        }}
      />

      <EmployeeTable
  data={employees}
  onDelete={async () => {
    await loadEmployees();
  }}
/>

      <EmployeePagination
  page={page}
  totalPages={totalPages}
  onPageChange={setPage}
/>
    </div>
  );
}