"use client";
import { useState } from "react";
const tasks = [
  ["Payment links", "In progress"],
  ["Search shortcuts", "Shipped"],
  ["Usage insights", "Planned"],
  ["Team invites", "Shipped"],
];
export function ReleaseBoard() {
  const [filter, setFilter] = useState("All");
  return (
    <section
      id="board"
      className="mx-auto max-w-4xl rounded-2xl border border-zinc-200 bg-white p-5 text-zinc-950 shadow-lg shadow-indigo-100"
    >
      <h2 className="text-left text-xl font-semibold tracking-tight">
        Release board
      </h2>
      <div className="my-4 flex flex-wrap gap-1">
        {["All", "Planned", "In progress", "Shipped"].map((value) => (
          <button
            key={value}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className="cursor-pointer rounded-lg px-3 py-2 text-xs font-medium hover:bg-zinc-100 aria-pressed:bg-zinc-900 aria-pressed:text-white"
          >
            {value} ·{" "}
            {tasks.filter((t) => value === "All" || t[1] === value).length}
          </button>
        ))}
      </div>
      {tasks
        .filter((t) => filter === "All" || t[1] === filter)
        .map(([name, state]) => (
          <div
            key={name}
            className="flex items-center justify-between gap-2 border-t border-zinc-100 py-4 text-left text-sm font-medium"
          >
            {name}
            <span className="rounded-md bg-indigo-50 px-2 py-1 text-xs text-indigo-700">
              {state}
            </span>
          </div>
        ))}
    </section>
  );
}
export function Orbit() {
  return (
    <div className="bg-white text-zinc-950">
      <header className="flex items-center justify-between border-b border-zinc-100 px-6 py-4">
        <b className="text-xl tracking-tight">◉ Orbit</b>
        <a className="text-sm" href="#features">
          Features ↓
        </a>
      </header>
      <div className="bg-gradient-to-b from-white to-indigo-50 px-5 py-14 text-center">
        <h2 className="text-[clamp(2rem,4vw,4.5rem)] leading-none font-semibold tracking-tighter">
          Plan together.
          <br />
          <span className="text-indigo-600">Ship on time.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-sm text-sm text-zinc-600">
          See what’s planned, what’s moving and what’s already in your
          customers’ hands.
        </p>
        <a
          href="#board"
          className="my-8 inline-block rounded-xl bg-zinc-950 px-5 py-3 text-sm font-medium text-white"
        >
          Explore the board ↓
        </a>
        <ReleaseBoard />
      </div>
      <div id="features" className="grid gap-5 p-8 sm:grid-cols-2">
        {[
          ["Plan a release", "Group upcoming work by its current status."],
          ["Review progress", "Filter shipped items to prepare release notes."],
        ].map(([name, text]) => (
          <section key={name} className="rounded-xl border border-zinc-200 p-6">
            <h3 className="font-semibold">{name}</h3>
            <p className="mt-2 text-sm text-zinc-600">{text}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
