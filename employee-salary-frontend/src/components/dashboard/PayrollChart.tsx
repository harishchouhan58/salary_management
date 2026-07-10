"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";


interface Props {
  data: {
    department: string;
    _count: {
      _all: number;
    };
  }[];
}

export default function PayrollChart({ data }: Props) {
  return (
    <div className="rounded-xl border bg-white p-6 shadow-sm">
      <h2 className="mb-6 text-lg font-semibold">
        Payroll by Department
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart
          data={data.map((item) => ({
            department: item.department,
            payroll: item._count,
          }))}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="department" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="payroll" fill="#2563eb" radius={[8,8,0,0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}