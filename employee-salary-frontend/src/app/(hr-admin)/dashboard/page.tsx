import DashboardStats from "@/components/dashboard/DashboardStats";
import DashboardCharts from "@/components/dashboard/DashboardCharts";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h1>

        <p className="text-slate-500 mt-2">
          Welcome back, HR Manager 👋
        </p>
      </div>

      <DashboardStats />

      <DashboardCharts />
    </div>
  );
}