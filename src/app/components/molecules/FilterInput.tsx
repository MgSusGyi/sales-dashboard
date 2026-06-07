import Input from "../atoms/Input";

type FilterInputProps = {
  threshold: string;
  onChange: (val: string) => void;
};

export default function FilterInput({ threshold, onChange }: FilterInputProps) {
  return (
    <Input
      label="Min Sales Threshold ($)"
      value={threshold}
      onChange={onChange}
      placeholder="e.g. 50000"
    />
  );
}