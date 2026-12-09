import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "sage" | "peach" | "rose";
};

export default function Badge({
  children,
  variant = "sage",
}: BadgeProps) {
  const styles = {
    sage: "bg-[#E5EBDD] text-[#344536]",
    peach: "bg-[#F5E2D9] text-[#8B5945]",
    rose: "bg-[#F0E3E1] text-[#875D59]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${styles[variant]}`}
    >
      {children}
    </span>
  );
}