"use client";

import type { ComponentPropsWithoutRef, CSSProperties } from "react";
import { cn } from "@/lib/utils";

export const accents = {
  lime: "var(--demo-lime,#d4f740)",
  sky: "var(--demo-sky,#64ceff)",
  rose: "var(--demo-rose,#ff86a2)",
  amber: "var(--demo-amber,#ffbd4a)",
  emerald: "var(--demo-emerald,#52e4ac)",
  violet: "var(--demo-violet,#b697ff)",
  orange: "var(--demo-orange,#ff904a)",
  magenta: "var(--demo-magenta,#f37adf)",
};

type Props = ComponentPropsWithoutRef<"button"> & {
  accent?: keyof typeof accents;
};

type PartProps = ComponentPropsWithoutRef<"span">;

export function BookADemoRoot({
  accent = "lime",
  type = "button",
  className,
  style,
  ...props
}: Props) {
  return (
    <button
      {...props}
      type={type}
      style={{ "--demo-accent": accents[accent], ...style } as CSSProperties}
      className={cn(
        "group/demo inline-flex cursor-pointer items-center gap-3 rounded-2xl bg-gradient-to-b from-[var(--demo-start,#262626)] to-[var(--demo-end,#0a0a0a)] p-1 pr-5 text-sm font-semibold tracking-tight text-[color:var(--demo-text,#fff)] shadow-[inset_0_1px_1px_#ffffff35,0_2px_4px_#0003] outline-offset-4 enabled:active:scale-[.98] disabled:cursor-default disabled:opacity-50 motion-safe:transition-transform motion-safe:duration-150",
        className,
      )}
    />
  );
}

export function BookADemoIcon({
  children,
  className,
  style,
  ...props
}: PartProps) {
  return (
    <span
      aria-hidden="true"
      {...props}
      style={{
        backgroundColor: "var(--demo-accent, var(--demo-lime, #d4f740))",
        ...style,
      }}
      className={cn(
        "relative grid size-10 place-items-center overflow-hidden rounded-xl text-[color:var(--demo-icon,#0a0a0a)] shadow-[inset_0_1px_2px_#ffffff90]",
        className,
      )}
    >
      {children ?? (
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
      )}
    </span>
  );
}

export function BookADemoLabel({
  children = "Book a demo",
  ...props
}: PartProps) {
  return <span {...props}>{children}</span>;
}

function DemoButton({ children, ...props }: Props) {
  return (
    <BookADemoRoot {...props}>
      <BookADemoIcon />
      <BookADemoLabel>{children}</BookADemoLabel>
    </BookADemoRoot>
  );
}

export const BookADemoButton = Object.assign(DemoButton, {
  Root: BookADemoRoot,
  Icon: BookADemoIcon,
  Label: BookADemoLabel,
});
export default BookADemoButton;
