type Props = {
  threshold: number;
  setThreshold: (value: number) => void;
};

export default function SalesFilter({
  threshold,
  setThreshold,
}: Props) {
  return (
    <input
      type="number"
      value={threshold}
      onChange={(e) => setThreshold(Number(e.target.value))}
      placeholder="Enter sales threshold"
      className="border p-2 rounded-md mb-6 w-full"
    />
  );
}