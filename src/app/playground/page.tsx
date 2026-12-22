import Link from "next/link";
import { Shapes } from "lucide-react";
import { PlaygroundCard } from "./playground-card";
import { playgrounds } from "./catalog";

export default function PlaygroundGallery() {
  return (
    <section className="@container">
      <header className="grid gap-4 py-6 @min-[48rem]:grid-cols-2 @min-[48rem]:py-10">
        <h1 className="text-3xl font-semibold tracking-tight">
          Component Playgrounds
        </h1>
        <div className="text-sm text-neutral-600 dark:text-neutral-400">
          <p>
            Choose a component to edit its React code, try Tailwind classes, or
            write CSS in the live preview.
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-medium text-neutral-800 dark:text-neutral-200">
            <Link
              href="/playground/experiments"
              className="inline-flex items-center gap-2"
            >
              <Shapes size={15} />
              Canvas experiments
            </Link>
          </div>
        </div>
      </header>
      <div className="grid auto-rows-fr grid-cols-1 gap-3 @min-[35rem]:grid-cols-2 @min-[53rem]:grid-cols-3 @min-[71rem]:grid-cols-4">
        {playgrounds.map((entry) => (
          <PlaygroundCard key={entry.slug} entry={entry} />
        ))}
      </div>
    </section>
  );
}
