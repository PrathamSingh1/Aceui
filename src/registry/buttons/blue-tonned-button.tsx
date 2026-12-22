"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface BlueTonnedButtonProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export function BlueTonnedButton({
  children = "Welcome :)",
  className,
  onClick,
  ...rest
}: BlueTonnedButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "cursor-pointer rounded-xl px-8 py-3",

        "dark:bg-gradient-to-b dark:from-[var(--blue-start,#0a0a0a)] dark:to-[var(--blue-end,#0d101f)]",

        "dark:shadow-[inset_0_-8px_6px_-2px_var(--blue-glow,#144ccd),inset_0_-4px_3px_-8px_rgba(102,148,255,0.5),inset_0_-2px_2px_-6px_rgba(255,255,255,0.4),inset_0_0_8px_-2px_rgba(35,99,255,0.15)]",

        "dark:hover:shadow-[inset_0_-8px_7px_-2px_var(--blue-glow,#144ccd),inset_0_-4px_3px_-8px_rgba(102,148,255,0.5),inset_0_-2px_2px_-6px_rgba(255,255,255,0.4),inset_0_0_8px_-2px_rgba(35,99,255,0.15)]",

        "hover:shadow-[inset_0_-8px_7px_-2px_var(--blue-glow,#144ccd),inset_0_-4px_3px_-8px_rgba(102,148,255,0.5),inset_0_-2px_2px_-6px_rgba(255,255,255,0.4),inset_0_0_8px_-2px_rgba(35,99,255,0.15)]",

        "transition-all duration-150 dark:hover:brightness-110",

        "shadow-[inset_0_-8px_8px_-2px_var(--blue-glow,#145ccd),inset_0_-4px_3px_-8px_rgba(102,148,255,0.5),inset_0_-2px_2px_-6px_rgba(255,255,255,0.4),inset_0_0_8px_-2px_rgba(35,99,255,0.15)]",

        "active:scale-[0.98]",
        className,
      )}
      {...rest}
    >
      <span className="bg-[var(--blue-label,#262626cc)] bg-clip-text text-transparent dark:bg-[var(--blue-label,#e5e5e5cc)]">
        {children}
      </span>
    </button>
  );
}

BlueTonnedButton.displayName = "BlueTonnedButton";

export default BlueTonnedButton;
