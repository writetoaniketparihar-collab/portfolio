import { type AnchorHTMLAttributes } from "react";

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center gap-2 font-medium rounded-full transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const variants = {
    primary:
      "bg-[#635BFF] text-white hover:bg-[#4f46e5] shadow-sm hover:shadow-md focus-visible:ring-[#635BFF]",
    ghost:
      "bg-white/10 text-white border border-white/20 hover:bg-white/20 focus-visible:ring-white",
    outline:
      "bg-transparent text-[#635BFF] border border-[#635BFF] hover:bg-[#635BFF] hover:text-white focus-visible:ring-[#635BFF]",
  };

  return (
    <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
