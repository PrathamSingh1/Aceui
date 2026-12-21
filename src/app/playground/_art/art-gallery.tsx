"use client";

import { ArtCanvas } from "./art-canvas";
import type { SceneFactory } from "./scene";
import { chevronFlow } from "./scenes/chevron-flow";
import { ditherField } from "./scenes/dither-field";
import { emblem } from "./scenes/emblem";
import { equalizer } from "./scenes/equalizer";
import { metro } from "./scenes/metro";
import { spray } from "./scenes/spray";
import { staircase } from "./scenes/staircase";
import { subdivision } from "./scenes/subdivision";
import { tokenColumnsColor, tokenColumnsMono } from "./scenes/token-columns";
import { wings } from "./scenes/wings";
import { wireframeEcho } from "./scenes/wireframe-echo";

/** Same order as the reference board: three across, four down. */
const SCENES: { name: string; scene: SceneFactory }[] = [
  { name: "Emblem", scene: emblem },
  { name: "Spray", scene: spray },
  { name: "Token columns", scene: tokenColumnsColor },
  { name: "Staircase", scene: staircase },
  { name: "Equalizer", scene: equalizer },
  { name: "Subdivision", scene: subdivision },
  { name: "Wings", scene: wings },
  { name: "Token columns, mono", scene: tokenColumnsMono },
  { name: "Chevron flow", scene: chevronFlow },
  { name: "Metro", scene: metro },
  { name: "Dither field", scene: ditherField },
  { name: "Wireframe echo", scene: wireframeEcho },
];

import { useRef, useState } from "react";
export function ArtGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<(typeof SCENES)[number]>();
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold">Playground</h1>
      <div className="grid gap-3 lg:grid-cols-2 2xl:grid-cols-3">
        {SCENES.map((entry) => (
          <button
            key={entry.name}
            onClick={() => {
              setSelected(entry);
              dialog.current?.showModal();
            }}
            className="cursor-zoom-in rounded-xl border border-neutral-200 bg-neutral-100 p-2 text-left text-sm font-medium dark:border-neutral-800 dark:bg-neutral-900"
          >
            <ArtCanvas
              scene={entry.scene}
              className="aspect-[385/157] w-full rounded-md"
            />
            <span className="block px-1 pt-2">{entry.name} ↗</span>
          </button>
        ))}
      </div>
      <dialog
        aria-label="Expanded experiment"
        ref={dialog}
        onClose={() => setSelected(undefined)}
        className="m-auto w-[94vw] rounded-xl bg-neutral-950 p-3 text-white backdrop:bg-black/80"
      >
        {selected && (
          <>
            <div className="flex items-center justify-between pb-3">
              {selected.name}
              <button
                className="cursor-pointer rounded-md bg-neutral-800 px-3 py-1"
                onClick={() => dialog.current?.close()}
              >
                Close
              </button>
            </div>
            <ArtCanvas
              scene={selected.scene}
              className="aspect-[385/157] max-h-[80vh] w-full"
            />
          </>
        )}
      </dialog>
    </section>
  );
}
