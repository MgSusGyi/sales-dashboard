type ButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  active?: boolean;
  className?: string;
};

export default function Button({
  children,
  onClick,
  variant = "secondary",
  active = false,
  className = "",
}: ButtonProps) {
  const base =
    "px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer";

  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700",
    secondary: active
      ? "bg-indigo-600 text-white"
      : "bg-white text-gray-600 border border-gray-200 hover:border-indigo-400 hover:text-indigo-600",
    ghost: "text-gray-500 hover:text-indigo-600 hover:bg-indigo-50",
  };

  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}