import React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  disabled?: boolean;
};

const variantStyles = {
  primary:
    "primary-gradient bg-primary text-primary-foreground border-2 border-ring hover:brightness-105 active:brightness-95",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground active:bg-muted border-2 border-border",
};

export const Button = ({
  children,
  className,
  variant = "primary",
  onClick,
  disabled,
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "inline-flex cursor-pointer items-center justify-center rounded-lg px-4 py-3 text-sm font-medium transition-colors active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </button>
  );
};
