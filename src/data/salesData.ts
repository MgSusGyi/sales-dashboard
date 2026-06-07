export type MonthlySales = {
  month: string;
  sales: number;
  target: number;
};

export type YearData = {
  [year: string]: MonthlySales[];
};

export const salesData: YearData = {
  "2022": [
    { month: "Jan", sales: 42000, target: 40000 },
    { month: "Feb", sales: 38500, target: 41000 },
    { month: "Mar", sales: 51000, target: 45000 },
    { month: "Apr", sales: 47200, target: 46000 },
    { month: "May", sales: 53800, target: 50000 },
    { month: "Jun", sales: 49100, target: 51000 },
    { month: "Jul", sales: 44700, target: 48000 },
    { month: "Aug", sales: 56300, target: 53000 },
    { month: "Sep", sales: 61200, target: 58000 },
    { month: "Oct", sales: 67800, target: 63000 },
    { month: "Nov", sales: 74500, target: 70000 },
    { month: "Dec", sales: 89200, target: 85000 },
  ],
  "2023": [
    { month: "Jan", sales: 51000, target: 50000 },
    { month: "Feb", sales: 46800, target: 52000 },
    { month: "Mar", sales: 63500, target: 58000 },
    { month: "Apr", sales: 58900, target: 60000 },
    { month: "May", sales: 67200, target: 64000 },
    { month: "Jun", sales: 61400, target: 65000 },
    { month: "Jul", sales: 55800, target: 60000 },
    { month: "Aug", sales: 71200, target: 68000 },
    { month: "Sep", sales: 78600, target: 74000 },
    { month: "Oct", sales: 84300, target: 80000 },
    { month: "Nov", sales: 91700, target: 88000 },
    { month: "Dec", sales: 108400, target: 100000 },
  ],
  "2024": [
    { month: "Jan", sales: 63500, target: 62000 },
    { month: "Feb", sales: 58200, target: 64000 },
    { month: "Mar", sales: 79800, target: 72000 },
    { month: "Apr", sales: 74100, target: 75000 },
    { month: "May", sales: 86500, target: 80000 },
    { month: "Jun", sales: 79300, target: 81000 },
    { month: "Jul", sales: 71600, target: 76000 },
    { month: "Aug", sales: 93400, target: 88000 },
    { month: "Sep", sales: 102700, target: 96000 },
    { month: "Oct", sales: 114200, target: 105000 },
    { month: "Nov", sales: 127800, target: 118000 },
    { month: "Dec", sales: 149600, target: 138000 },
  ],
};

export const years = ["2022", "2023", "2024"];

export function getTotalSales(year: string): number {
  return salesData[year].reduce((sum, d) => sum + d.sales, 0);
}

export function getAvgSales(year: string): number {
  const data = salesData[year];
  return Math.round(data.reduce((sum, d) => sum + d.sales, 0) / data.length);
}

export function getPeakMonth(year: string): MonthlySales {
  return salesData[year].reduce((max, d) => (d.sales > max.sales ? d : max));
}