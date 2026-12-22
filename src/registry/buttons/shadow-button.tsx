"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface ShadowButtonProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function ShadowButton({
  children = "Hello, there!",
  className,
  onClick,
  ...rest
}: ShadowButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-xl p-1",

        "bg-linear-to-b from-[var(--shadow-rim-start,#fff)] to-[var(--shadow-rim-end,#f0f0ef)]",
        "shadow-[0_1px_1px_rgba(0,0,0,0.04),0_6px_14px_-4px_rgba(0,0,0,0.12)]",

        "dark:bg-linear-to-b dark:from-[var(--shadow-rim-start,#3a3a3a)] dark:to-[var(--shadow-rim-end,#262626)]",
        "dark:shadow-[0_1px_1px_rgba(0,0,0,0.4),0_6px_14px_-4px_rgba(0,0,0,0.5)]",
        "transition-transform duration-150 active:scale-[0.98]",
        className,
      )}
      {...rest}
    >
      <div
        className={cn(
          "rounded-lg px-8 py-1.5",
          // Ligt mode colors
          "bg-linear-to-b from-[var(--shadow-face-start,#fff)] to-[var(--shadow-face-end,#fafaf4)]",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-1px_2px_rgba(0,0,0,0.05)]",
          // Dark mode colors
          "dark:bg-linear-to-b dark:from-[var(--shadow-face-start,#333333)] dark:to-[var(--shadow-face-end,#2a2a2a)]",
          "dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_2px_rgba(0,0,0,0.4)]",
        )}
      >
        <span
          className={cn(
            "bg-[linear-gradient(to_bottom,var(--shadow-text-start,#000000)_0%,var(--shadow-text-end,#2f2f2f)_100%)] bg-clip-text text-lg font-semibold text-transparent",
            "dark:bg-[linear-gradient(to_bottom,var(--shadow-text-start,#ffffff)_0%,var(--shadow-text-end,#d4d4d4)_100%)]",
          )}
        >
          {children}
        </span>
      </div>
    </button>
  );
}

ShadowButton.displayName = "ShadowButton";

export default ShadowButton;
