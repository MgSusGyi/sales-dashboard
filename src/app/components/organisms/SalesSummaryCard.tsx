import Badge from "../atoms/Badge";

type SalesSummaryCardProps = {
  title: string;
  value: string;
  sub?: string;
  badge?: { label: string; color: "green" | "red" | "blue" | "gray" };
};

export default function SalesSummaryCard({ title, value, sub, badge }: SalesSummaryCardProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
          {title}
        </span>
        {badge && <Badge label={badge.label} color={badge.color} />}
      </div>
      <span className="text-2xl font-bold text-gray-800">{value}</span>
      {sub && <span className="text-xs text-gray-400">{sub}</span>}
    </div>
  );
}