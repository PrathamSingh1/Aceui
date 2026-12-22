"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface GlassPremiumButtonProps extends React.ComponentPropsWithoutRef<"button"> {
  children?: React.ReactNode;
  onClick?: () => void;
}

export function GlassPremiumButton({
  children = "Click me",
  className,
  onClick,
  type = "button",
  ...rest
}: GlassPremiumButtonProps) {
  return (
    <button
      {...rest}
      type={type}
      onClick={onClick}
      className={cn(
        "text-md cursor-pointer rounded-full p-[3px] shadow-lg shadow-teal-200/20 transition-colors duration-200 active:scale-[0.99]",

        "bg-linear-to-b from-[var(--glass-rim,#F4F4F4)] via-[var(--glass-edge,#565656)] to-[var(--glass-reflection,#93B3AE)]",

        className,
      )}
    >
      <div
        className={cn(
          "rounded-full px-16 py-3 text-neutral-200",

          "bg-linear-to-b from-[var(--glass-start,#D5D8D8)] to-[var(--glass-end,#818C8A)] dark:bg-linear-to-b",

          className,
        )}
      >
        <span
          className={cn(
            "bg-[linear-gradient(to_bottom,var(--glass-text-start,#252424)_0%,var(--glass-text-end,#3C3C3C)_100%)] bg-clip-text text-transparent",
            className,
          )}
        >
          {children || "Button"}
        </span>
      </div>
    </button>
  );
}

GlassPremiumButton.displayName = "GlassPremiumButton";

export default GlassPremiumButton;
