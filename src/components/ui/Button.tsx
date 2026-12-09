import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
};

export default function Button({
  children,
  variant = "primary",
  onClick,
  type = "button",
  className = "",
}: ButtonProps) {
  const styles = {
    primary: "bg-[#344536] text-white hover:bg-[#263629]",
    secondary: "bg-[#E8B9A5] text-[#344536] hover:bg-[#DDA994]",
    outline:
      "border border-[#344536] text-[#344536] hover:bg-[#344536] hover:text-white",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  );
}