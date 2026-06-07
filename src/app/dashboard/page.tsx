"use client";

import { useState, useMemo } from "react";
import SalesChart from "../components/organisms/SalesChart";
import SalesSummaryCard from "../components/organisms/SalesSummaryCard";
import ChartToggle, { ChartType } from "../components/molecules/ChartToggle";
import FilterInput from "../components/molecules/FilterInput";
import YearSelector from "../components/molecules/YearSelector";
import { salesData, getTotalSales, getAvgSales, getPeakMonth } from "../../data/salesData";

export default function DashboardPage() {
  const [year, setYear] = useState("2024");
  const [chartType, setChartType] = useState<ChartType>("bar");
  const [threshold, setThreshold] = useState("");

  const filtered = useMemo(() => {
    const min = threshold ? parseInt(threshold) : 0;
    return salesData[year].filter((d) => d.sales >= min);
  }, [year, threshold]);

  const total = getTotalSales(year);
  const avg = getAvgSales(year);
  const peak = getPeakMonth(year);

  return (
    <main className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Sales Dashboard</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Monthly sales performance overview — 2022 to 2024
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <SalesSummaryCard
          title="Total Sales"
          value={`$${(total / 1000).toFixed(0)}k`}
          sub={`Full year ${year}`}
          badge={{ label: year, color: "blue" }}
        />
        <SalesSummaryCard
          title="Monthly Average"
          value={`$${(avg / 1000).toFixed(1)}k`}
          sub="Across all months"
          badge={{ label: "avg", color: "gray" }}
        />
        <SalesSummaryCard
          title="Peak Month"
          value={peak.month}
          sub={`$${peak.sales.toLocaleString()} in sales`}
          badge={{ label: "peak", color: "green" }}
        />
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-wrap gap-4 items-end justify-between mb-6">
          <div className="flex flex-wrap gap-4 items-end">
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                Year
              </p>
              <YearSelector selected={year} onChange={setYear} />
            </div>
            <div>
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                Chart Type
              </p>
              <ChartToggle current={chartType} onChange={setChartType} />
            </div>
          </div>
          <FilterInput threshold={threshold} onChange={setThreshold} />
        </div>
        <SalesChart data={filtered} chartType={chartType} />
      </div>
    </main>
  );
}