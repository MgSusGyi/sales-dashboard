"use client";

import { useState } from "react";

import Title from "../atoms/Title";
import SalesFilter from "../molecules/SalesFilter";

import SalesBarChart from "../charts/SalesBarChart";
import SalesLineChart from "../charts/SalesLineChart";
import SalesPieChart from "../charts/SalesPieChart";

import { salesData } from "@/data/salesData";

export default function Dashboard() {
  const [threshold, setThreshold] = useState(0);

  const filteredData = Object.entries(salesData)
    .map(([year, months]) => ({
      year,
      sales: months.reduce((total, month) => total + month.sales, 0),
    }))
    .filter((item) => item.sales >= threshold);

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <Title text="Sales Dashboard" />

      <SalesFilter
        threshold={threshold}
        setThreshold={setThreshold}
      />

      <div className="space-y-10">
        <SalesBarChart data={filteredData} />

        <SalesLineChart data={filteredData} />

        <SalesPieChart data={filteredData} />
      </div>
    </div>
  );
}
