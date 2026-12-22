import { motion } from "motion/react";

type TreeIndicatorProps = {
  activeIndex: number;
  hasActiveChild: boolean;
};

export function TreeIndicator({
  activeIndex,
  hasActiveChild,
}: TreeIndicatorProps) {
  const rowHeight = 28;
  const rowGap = 2;

  const activeY = activeIndex * (rowHeight + rowGap) + rowHeight / 2;

  const spring = {
    type: "spring",
    stiffness: Math.max(100, 200 - activeIndex * 10),
    damping: 20,
  } as const;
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

      {hasActiveChild && (
        <>
          {/* Animated line */}
          <motion.line
            className="text-primary"
            x1="50%"
            y1="0"
            x2="50%"
            stroke="currentColor"
            strokeWidth="1"
            initial={{
              y2: 0,
              opacity: 0,
            }}
            animate={{
              y2: activeY,
              opacity: 1,
            }}
            transition={{
              type: "spring",
              stiffness: Math.max(100, 200 - activeIndex * 10),
              damping: 20,
            }}
          />

          {/* Animated diamond */}
          <motion.rect
            className="text-primary"
            x="6.5"
            width="7"
            height="7"
            rx="1"
            fill="currentColor"
            style={{
              rotate: 45,
              transformOrigin: "center",
              transformBox: "fill-box",
            }}
            initial={{
              y: 0,
              opacity: 0,
            }}
            animate={{
              y: activeY - 3.5,
              opacity: 1,
            }}
            transition={{
              type: "spring",
              stiffness: Math.max(100, 200 - activeIndex * 10),
              damping: 20,
            }}
          />
        </>
      )}

      {/* Animated indicator */}
    </svg>
  );
}
