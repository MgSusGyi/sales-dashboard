type BadgeProps = {
  label: string;
  color?: "green" | "red" | "blue" | "gray";
};

export default function Badge({ label, color = "gray" }: BadgeProps) {
  const colors = {
    green: "bg-emerald-100 text-emerald-700",
    red: "bg-red-100 text-red-600",
    blue: "bg-indigo-100 text-indigo-700",
    gray: "bg-gray-100 text-gray-600",
  };

  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[color]}`}>
      {label}
    </span>
  );
}