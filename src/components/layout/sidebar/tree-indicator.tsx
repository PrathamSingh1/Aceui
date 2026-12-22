import { motion } from "motion/react";

type TreeIndicatorProps = {
  activeIndex: number;
  hasActiveChild: boolean;
};

export function TreeIndicator({
  activeIndex,
  hasActiveChild,
}: TreeIndicatorProps) {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-[14px] z-10 h-full w-5"
    >
      {/* Static line */}
      <rect
        className="text-sidebar-border"
        x="9.5"
        y="0"
        width="1"
        height="calc(100% - 14px)"
        fill="currentColor"
      />

      {/* Ending dot */}
      <rect
        className="text-sidebar-border"
        x="9.5"
        y="0"
        width="1"
        height="calc(100% - 14px)"
        fill="currentColor"
      />

      {/* Animated indicator */}
    </svg>
  );
}
