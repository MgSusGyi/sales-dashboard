type InputProps = {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  label?: string;
};

export default function Input({ value, onChange, placeholder, label }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
          {label}
        </label>
      )}
      <input
        type="number"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="px-3 py-2 rounded-lg border border-gray-200 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-40"
      />
    </div>
  );
}