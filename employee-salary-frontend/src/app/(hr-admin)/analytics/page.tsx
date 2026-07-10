import AnalyticsCharts from "@/components/dashboard/AnalyticsCharts";
import AnalyticsStats from "@/components/dashboard/AnalyticsStats";
import TopPaidEmployees from "@/components/dashboard/TopPaidEmployees";

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Analytics
        </h1>

        <p className="text-slate-500">
          Salary insights across organization.
        </p>
      </div>

      <AnalyticsStats />

      <AnalyticsCharts />
      <TopPaidEmployees />
    </div>
  );
}