"use client";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
} from "recharts";

type Props = {
  data: {
    year: string;
    sales: number;
  }[];
};

export default function SalesPieChart({ data }: Props) {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="sales"
            nameKey="year"
            outerRadius={100}
            fill="#9333ea"
            label
          />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}