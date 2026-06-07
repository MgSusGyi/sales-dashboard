import Button from "../atoms/Button";

export type ChartType = "bar" | "line" | "pie";

type ChartToggleProps = {
  current: ChartType;
  onChange: (type: ChartType) => void;
};

const types: ChartType[] = ["bar", "line", "pie"];

export default function ChartToggle({ current, onChange }: ChartToggleProps) {
  return (
    <div className="flex gap-2">
      {types.map((t) => (
        <Button key={t} active={current === t} onClick={() => onChange(t)}>
          {t.charAt(0).toUpperCase() + t.slice(1)}
        </Button>
      ))}
    </div>
  );
}