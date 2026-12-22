"use client";
import { useState } from "react";
import {
  BookADemoButton,
  accents,
} from "@/registry/buttons/book-a-demo-button";
export default function BookDemo() {
  const [accent, setAccent] = useState<keyof typeof accents>("lime");
  return (
    <>
      <select
        aria-label="Button color"
        value={accent}
        onChange={(e) => setAccent(e.target.value as keyof typeof accents)}
        className="absolute top-3 left-3 z-10 cursor-pointer rounded-lg border border-border bg-surface p-1.5 text-xs capitalize"
      >
        {Object.keys(accents).map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
      <BookADemoButton accent={accent} />
    </>
  );
}
