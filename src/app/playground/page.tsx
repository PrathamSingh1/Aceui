import { PlaygroundCard } from "./playground-card";
import { playgrounds } from "./catalog";

export default function PlaygroundGallery() {
  return (
    <section className="@container">
      <header className="grid gap-4 py-6 @min-[48rem]:grid-cols-2 @min-[48rem]:py-10">
        <h1 className="text-3xl font-semibold tracking-tight">
          Component Playgrounds
        </h1>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Choose a component to edit its React code, try Tailwind classes, or
          write CSS in the live preview.
        </p>
      </header>
      <div className="grid auto-rows-fr grid-cols-1 gap-3 @min-[35rem]:grid-cols-2 @min-[53rem]:grid-cols-3 @min-[71rem]:grid-cols-4">
        {playgrounds.map((entry) => (
          <PlaygroundCard key={entry.slug} entry={entry} />
        ))}
      </div>
    </section>
  );
}
