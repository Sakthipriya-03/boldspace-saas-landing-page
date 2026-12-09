import type { ReactNode } from "react";

type CardProps = {
  children: ReactNode;
  className?: string;
  tone?: "white" | "sage" | "peach" | "stone" | "soft";
  padding?: "default" | "large";
};

export default function Card({
  children,
  className = "",
  tone = "white",
  padding = "default",
}: CardProps) {
  const backgrounds = {
    white: "bg-white",
    sage: "bg-[#E9EEDC]",
    peach: "bg-[#F5E5DF]",
    stone: "bg-[#EAE8DD]",
    soft: "bg-[#EEF1E8]",
  };

  const spacing = {
    default: "p-6",
    large: "p-8",
  };

  return (
    <div
      className={`rounded-3xl border border-[#E8E6DD] ${backgrounds[tone]} ${spacing[padding]} shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${className}`}
    >
      {children}
    </div>
  );
}