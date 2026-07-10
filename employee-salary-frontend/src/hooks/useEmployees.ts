import { employees } from "@/lib/mockEmployees";

export function useEmployees() {
  return {
    employees,
    loading: false,
  };
}