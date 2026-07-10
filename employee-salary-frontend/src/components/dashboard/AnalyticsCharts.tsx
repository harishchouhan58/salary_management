import PayrollChart from "./PayrollChart";
import CountryChart from "./CountryChart";
import { getAnalytics } from "@/services/analytics.service";

export default async function AnalyticsCharts() {
  const response = await getAnalytics();
  console.log(response.data.departmentPayroll);
console.log(response.data.countryDistribution);

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <PayrollChart data={response.data.departmentPayroll} />
      <CountryChart data={response.data.countryDistribution} />
    </div>
  );
}