"use client";
import { useState } from "react";
import { ArrowUp, Layers } from "lucide-react";
const designs: Record<string, string[]> = {
  "hero-with-generated-prompt": [
    "Forma",
    "Build your website",
    "from a single idea.",
    "Describe your business and start with a simple page outline.",
    "linear-gradient(#030816,#102e78 39%,#2262df 73%,#dfebff)",
    "#9bbaff",
  ],
  "studio-hero": [
    "Offset",
    "Work that lives",
    "beyond the brief.",
    "Independent design for objects and spaces.",
    "#f5f4ee",
    "#191917",
    "Kinetic",
    "Signal",
    "Fold",
  ],
  "broadcast-hero": [
    "Relay",
    "One studio.",
    "Every channel.",
    "Choose a channel to preview your broadcast.",
    "#fffefa",
    "#161613",
    "Studio",
    "Podcast",
    "Live",
  ],
  "journey-hero": [
    "Roam",
    "Take the long way",
    "somewhere new.",
    "Find your next escape above the clouds.",
    "linear-gradient(#fff,#a7dafa 55%,#3574f4)",
    "#0b316b",
    "Alps",
    "Andes",
    "Himalayas",
  ],
  "voice-hero": [
    "Cadence",
    "Every meeting,",
    "written down.",
    "Keep the decisions. Leave the note-taking to us.",
    "#fafafa",
    "#797979",
    "Interview",
    "Team call",
    "Memo",
  ],
  "research-hero": [
    "Index",
    "Keep research close",
    "to the decision.",
    "Follow each idea from the first source to the final brief.",
    "#f5f6ff",
    "#4e50dc",
    "Sources",
    "Insights",
    "Brief",
  ],
};
export function Hero({ slug }: { slug: string }) {
  const [index, setIndex] = useState(0);
  const [brief, setBrief] = useState("");
  const [result, setResult] = useState("");
  const [brand, headline, line, caption, background, color, ...options] =
    designs[slug];
  return (
    <div style={{ containerType: "inline-size" }} className="w-full">
      <div
        style={{
          background,
          color: brand === "Forma" ? "white" : "#101017",
          fontSize: "1.5cqw",
        }}
        className="relative isolate min-h-[75cqw] overflow-hidden text-center"
      >
        <header className="flex items-center justify-between border-b border-current/10 px-[5cqw] py-[2cqw]">
          <b className="flex items-center gap-[.8cqw] text-[2cqw] tracking-tight">
            <Layers size="2.6cqw" />
            {brand}
          </b>
          <span className="rounded-full bg-current/10 px-[2cqw] py-[.8cqw] font-medium">
            {brand === "Forma" ? "Website builder" : options[index]}
          </span>
        </header>
        <div
          className={
            brand === "Offset" ? "p-[5cqw] text-left" : "mt-[10cqw] px-[5cqw]"
          }
        >
          <h2 className="text-[6.1cqw] leading-[1.04] font-semibold tracking-[-.055em]">
            {headline}
            <br />
            <span style={{ color }}>{line}</span>
          </h2>
          <p className="mt-[2cqw] text-[1.8cqw] opacity-80">{caption}</p>
        </div>
        {brand === "Forma" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setResult(brief.trim());
            }}
            className="mx-auto mt-[6cqw] w-[68%] rounded-[2cqw] bg-white p-[2cqw] text-left text-neutral-800 shadow-xl"
          >
            <textarea
              required
              aria-label="Project brief"
              className="block w-full resize-none outline-none"
              maxLength={120}
              rows={3}
              placeholder="What do you want to build?"
              value={brief}
              onChange={(e) => setBrief(e.target.value)}
            />
            <div className="flex items-center justify-between">
              <button
                type="button"
                className="cursor-pointer text-blue-700"
                onClick={() =>
                  setBrief("A portfolio for an architecture studio")
                }
              >
                Try an example
              </button>
              <button
                aria-label="Generate outline"
                className="cursor-pointer rounded-full bg-blue-600 p-[.7cqw] text-white"
              >
                <ArrowUp size="2cqw" />
              </button>
            </div>
            {result && (
              <output className="mt-3 block border-t pt-3 break-words">
                <b>Discover {result.replace(/^(a|an) /i, "")}</b>
                <br />
                Introduction → Selected projects → Contact
              </output>
            )}
          </form>
        ) : (
          <div className="mt-[3cqw] flex justify-center gap-[1cqw]">
            {options.map((o, i) => (
              <button
                key={o}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
                className="cursor-pointer rounded-full border border-black/10 bg-white px-[2cqw] py-[.9cqw] font-medium aria-pressed:bg-black aria-pressed:text-white"
              >
                {o}
              </button>
            ))}
          </div>
        )}
        {brand === "Offset" && (
          <div className="mx-auto mt-[2cqw] flex w-[90%] gap-[1cqw]">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-[25cqw] flex-1 rounded-[1cqw]"
                style={{
                  background: [
                    "repeating-radial-gradient(circle at 0% 100%,#fc542b 0 2cqw,#182c26 2cqw 4cqw)",
                    "repeating-linear-gradient(125deg,#27271d 0 3cqw,#dad8a9 3cqw 5cqw)",
                    "radial-gradient(circle,#fce262,#ee8048 40%,#481825 41%)",
                  ][(index + i) % 3],
                }}
              />
            ))}
          </div>
        )}
        {brand === "Roam" &&
          [0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute inset-x-0 bottom-0 -z-10"
              style={{
                height: 31 - i * 6 + "cqw",
                background: ["#64a6eb", "#356dd0", "#134095"][i],
                clipPath:
                  "polygon(0 100%,0 40%," +
                  (20 + i * 12 + index * 5) +
                  "% 5%,60% 62%,85% 12%,100% 25%,100% 100%)",
              }}
            />
          ))}
        {(brand === "Relay" || brand === "Cadence") && (
          <div
            className={
              "mx-auto mt-[5cqw] flex h-[24cqw] w-4/5 items-center justify-center gap-[.45cqw] rounded-[2cqw] " +
              (brand === "Relay" ? "bg-neutral-950" : "bg-white shadow-lg")
            }
          >
            {Array.from({ length: 64 }, (_, i) => (
              <span
                key={i}
                style={{
                  height:
                    Math.round(
                      8 +
                        Math.abs(
                          Math.sin(i * 0.62 + index) * Math.cos(i * 0.12),
                        ) *
                          75,
                    ) + "%",
                  width: ".55cqw",
                  background:
                    brand === "Cadence"
                      ? "black"
                      : ["#ffcb48", "#a090fc", "#6bedba"][index],
                }}
              />
            ))}
          </div>
        )}
        {brand === "Index" && (
          <div className="mx-auto mt-[6cqw] flex w-[78%] items-center">
            {options.map((o, i) => (
              <div
                key={o}
                className="flex-1 border-y border-indigo-200 py-[2cqw]"
              >
                <div
                  className={
                    "mx-1 rounded-xl p-[3cqw] shadow-md " +
                    (index === i ? "bg-indigo-600 text-white" : "bg-white")
                  }
                >
                  {["12 references", "4 themes", "1 report"][i]}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
