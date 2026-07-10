import {
  Users,
  Wallet,
  Globe,
  IndianRupee,
} from "lucide-react";

import StatCard from "./StatCard";
import { getDashboard } from "@/services/dashboard.service";
import { formatCurrency } from "@/lib/format";

export default async function DashboardStats() {
  const data = await getDashboard();
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Employees"
        value={data.totalEmployees}
        icon={Users}
      />

      <StatCard
        title="Total Payroll"
        value={formatCurrency(data.totalPayroll)}
        icon={Wallet}
      />

      <StatCard
        title="Average Salary"
        value={formatCurrency(data.averageSalary)}
        icon={IndianRupee}
      />

      <StatCard
        title="Countries"
        value={data.totalCountries}
        icon={Globe}
      />
    </div>
  );
}