export type Starter = { js: string; css: string; component?: string };
export const sample = {
  js: `import { motion } from "motion/react";
import { useState } from "react";

export default function App() {
  const [saved, setSaved] = useState(false);

  return (
    <main className="grid min-h-dvh place-items-center">
      <motion.button
        className="save h-12 w-33 rounded-[14px] bg-neutral-900 text-white font-semibold cursor-pointer"
        aria-pressed={saved}
        onClick={() => setSaved(!saved)}
        whileTap={{ scale: 0.96 }}
      >
        <motion.span
          key={saved}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.2 }}
        >
          {saved ? "✓ Saved" : "+ Save"}
        </motion.span>
      </motion.button>
    </main>
  );
}`,
  css: `/* Add custom CSS alongside Tailwind utilities. */
.save {
  box-shadow: 0 3px 6px #0002,
    inset 0 2px 2px #ffffff42;
  transition: background 200ms ease-out;
}

.save span {
  display: block;
}

.save[aria-pressed="true"] {
  background: #14734d;
}

@media (prefers-reduced-motion: reduce) {
  .save, .save span {
    transform: none !important;
    opacity: 1 !important;
    transition: none;
  }
}`,
};
