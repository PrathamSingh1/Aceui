"use client";

import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/utils";

export const accents = {
  lime: "#d4f740",
  sky: "#64ceff",
  rose: "#ff86a2",
  amber: "#ffbd4a",
  emerald: "#52e4ac",
  violet: "#b697ff",
  orange: "#ff904a",
  magenta: "#f37adf",
};

type Props = ComponentPropsWithoutRef<"button"> & {
  accent?: keyof typeof accents;
};

export function BookADemoButton({
  accent = "lime",
  children = "Book a demo",
  type = "button",
  className,
  ...props
}: Props) {
  return (
    <button
      {...props}
      type={type}
      className={cn(
        "group/demo inline-flex cursor-pointer items-center gap-3 rounded-2xl bg-gradient-to-b from-neutral-800 to-neutral-950 p-1 pr-5 text-sm font-semibold tracking-tight text-white shadow-[inset_0_1px_1px_#ffffff35,0_2px_4px_#0003] outline-offset-4 enabled:active:scale-[.98] disabled:cursor-default disabled:opacity-50 motion-safe:transition-transform motion-safe:duration-150",
        className,
      )}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: accents[accent] }}
        className="relative grid size-10 place-items-center overflow-hidden rounded-xl text-neutral-950 shadow-[inset_0_1px_2px_#ffffff90]"
      >
        <span className="absolute inset-0 flex w-[200%] -translate-x-1/2 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.23,1,.32,1)] motion-safe:group-hover/demo:translate-x-0 motion-safe:group-focus-visible/demo:translate-x-0">
          {[0, 1].map((i) => (
            <svg
              key={i}
              viewBox="0 0 40 40"
              width="40"
              height="40"
              fill="currentColor"
            >
              {[0, 1, 2].map((column) =>
                [0, 1, 2, 3, 4].map((row) => (
                  <circle
                    key={column * 5 + row}
                    cx={11 + column * 5 + (2 - Math.abs(row - 2)) * 4}
                    cy={12 + row * 4}
                    r="1.45"
                    opacity={0.25 + column * 0.37}
                  />
                )),
              )}
            </svg>
          ))}
        </span>
      </span>
      {children}
    </button>
  );
}
export default BookADemoButton;
