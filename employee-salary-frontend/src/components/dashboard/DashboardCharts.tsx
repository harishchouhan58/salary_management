import PayrollChart from "./PayrollChart";
import CountryChart from "./CountryChart";
import { getAnalytics } from "@/services/analytics.service";

export default async function DashboardCharts() {
  const response = await getAnalytics();

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <PayrollChart
        data={response.data.departmentPayroll}
      />

      <CountryChart
        data={response.data.countryDistribution}
      />
    </div>
  );
}