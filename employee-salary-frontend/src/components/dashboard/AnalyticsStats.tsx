import { IndianRupee, TrendingUp, TrendingDown } from "lucide-react";

import StatCard from "./StatCard";
import { getAnalytics } from "@/services/analytics.service";
import { formatCurrency } from "@/lib/format";

export default async function AnalyticsStats() {
  const response = await getAnalytics();

  const stats = response.data.salaryStats;

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <StatCard
        title="Average Salary"
        value={formatCurrency(Math.round(stats._avg.baseSalary ?? 0))}
        icon={IndianRupee}
      />

      <StatCard
        title="Highest Salary"
        value={formatCurrency(stats._max.baseSalary ?? 0)}
        icon={TrendingUp}
      />

      <StatCard
        title="Lowest Salary"
        value={formatCurrency(stats._min.baseSalary ?? 0)}
        icon={TrendingDown}
      />
    </div>
  );
}