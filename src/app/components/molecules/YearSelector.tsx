import Button from "../atoms/Button";
import { years } from "@/data/salesData";

type YearSelectorProps = {
  selected: string;
  onChange: (year: string) => void;
};

export default function YearSelector({ selected, onChange }: YearSelectorProps) {
  return (
    <div className="flex gap-2">
      {years.map((y) => (
        <Button key={y} active={selected === y} onClick={() => onChange(y)}>
          {y}
        </Button>
      ))}
    </div>
  );
}