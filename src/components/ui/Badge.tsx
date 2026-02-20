interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "indigo" | "teal" | "orange" | "navy";
  className?: string;
}

export function Badge({ children, variant = "default", className = "" }: BadgeProps) {
  const variants = {
    default: "bg-[#E3E8EE] text-[#425466]",
    indigo: "bg-[#635BFF]/10 text-[#635BFF]",
    teal: "bg-[#00D4AA]/10 text-[#009e7e]",
    orange: "bg-[#FF6B35]/10 text-[#cc4800]",
    navy: "bg-[#0A2540]/8 text-[#0A2540]",
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
