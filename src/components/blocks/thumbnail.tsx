import { SectionPreview, isSection } from "./section-preview";
import type { BlockItem } from "@/lib/blocks";
import { Layers } from "lucide-react";

const previews: Record<string, string[]> = {
  "hero-with-generated-prompt": [
    "Forma",
    "Build your website",
    "from a single idea.",
    "Start with a brief. Turn your idea into a working website.",
    "#ffbc36",
  ],
  "release-board": [
    "Orbit",
    "Plan together.",
    "Ship on time.",
    "Track every task from the first draft to release.",
    "#a997ff",
  ],
  "studio-hero": [
    "Offset",
    "Work that lives",
    "beyond the brief.",
    "Independent design for objects and spaces.",
    "#ff7148",
  ],
  "broadcast-hero": [
    "Relay",
    "One studio.",
    "Every channel.",
    "Choose a channel and start your broadcast.",
    "#ffcb48",
  ],
  "voice-hero": [
    "Cadence",
    "Every meeting,",
    "written down.",
    "Keep the decisions. Leave the note-taking to us.",
    "#69dbca",
  ],
  "journey-hero": [
    "Roam",
    "Take the long way",
    "home.",
    "Find your next escape above the clouds.",
    "#7dbaff",
  ],
  "research-hero": [
    "Index",
    "Keep research close",
    "to the decision.",
    "Follow each idea from the first source to the final brief.",
    "#b5a0ff",
  ],
};

const skies: Record<string, string> = {
  Orbit: "linear-gradient(145deg,#fff 10%,#dbeafe 48%,#80afff 90%)",
  Offset:
    "radial-gradient(ellipse at 90% 40%,#95c5ff,transparent 62%),linear-gradient(#fff,#e2f2ff)",
  Roam: "linear-gradient(#f4fbff,#93d1ff 57%,#fff3de 85%)",
  Index:
    "radial-gradient(ellipse at 50% 110%,#729cff,transparent 72%),linear-gradient(120deg,#fff,#dceaff)",
};

function ReleasePanel() {
  return (
    <div className="flex min-h-[39cqw] rounded-t-[1.8cqw] border-[.7cqw] border-white/10 bg-[#111] text-[1.05cqw] text-neutral-400 shadow-2xl ring-1 ring-black">
      <div className="w-[21%] space-y-[1cqw] border-r border-white/10 p-[1.4cqw]">
        <b className="text-white">◈ Workspace</b>
        {[
          "⌕   Search",
          "◫   Overview",
          "◉   My tasks",
          "▤   Projects",
          "◇   Releases",
          "○   Team",
        ].map((label) => (
          <div key={label}>{label}</div>
        ))}
      </div>
      <div className="flex-1">
        <div className="flex justify-between border-b border-white/10 p-[1.4cqw] text-white">
          <b>Release board</b>
          <span>All tasks　 /　 This week　　 ＋ New task</span>
        </div>
        {[
          "Project overview",
          "Navigation and search",
          "Sign in with Google",
          "Team invitations",
          "Payment links",
          "Usage insights",
          "Release notes",
          "Publish website",
        ].map((label, i) => (
          <div
            key={label}
            className="flex items-center gap-[1cqw] border-b border-white/5 px-[1.5cqw] py-[1cqw] odd:bg-white/[.025]"
          >
            <span>◯　PR-{108 - i}</span>
            <span className="flex-1 text-neutral-200">{label}</span>
            <span className="w-1/5">
              {["In progress", "Planned", "Shipped"][i % 3]}
            </span>
            <span>Jun {12 + i}</span>
            <i className="size-[1.5cqw] rounded-full bg-linear-to-br from-white to-neutral-600" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Artwork({ brand, accent }: { brand: string; accent: string }) {
  if (brand === "Offset")
    return (
      <div className="grid h-[40cqw] grid-cols-3 gap-[1cqw]">
        {[
          "repeating-radial-gradient(circle at 0% 80%,#fc542b 0 2cqw,#182c26 2cqw 4cqw)",
          "repeating-linear-gradient(125deg,#27271d 0 3cqw,#dad8a9 3cqw 5cqw)",
          "radial-gradient(circle,#fce262,#ee8048 40%,#481825 41%)",
        ].map((background) => (
          <div
            key={background}
            className="rounded-[1cqw]"
            style={{ background }}
          />
        ))}
      </div>
    );
  if (brand === "Relay" || brand === "Cadence")
    return (
      <div className="flex h-[27cqw] items-center justify-center gap-[.5cqw] rounded-[2cqw] border border-white/10 bg-black/50">
        {Array.from({ length: 56 }, (_, i) => (
          <i
            key={i}
            className="w-[.6cqw] rounded-full"
            style={{
              background: accent,
              height:
                Math.round(
                  5 + Math.abs(Math.sin(i * 0.6) * Math.cos(i * 0.12)) * 70,
                ) + "%",
            }}
          />
        ))}
      </div>
    );
  if (brand === "Roam")
    return (
      <svg viewBox="0 0 100 38" className="absolute inset-x-0 bottom-0 w-full">
        <circle cx="72" cy="9" r="6" fill="#ffdf9d" />
        <path fill="#5383bf" d="M0 30L22 8L47 22L68 6L100 29V38H0Z" />
        <path fill="#204474" d="M0 15L38 30L83 14L100 22V38H0Z" />
        <path fill="#101e37" d="M0 37L42 23L80 32L100 28V38H0Z" />
      </svg>
    );
  if (brand === "Index")
    return (
      <div className="flex h-[25cqw] items-center">
        {["12 references", "4 themes", "1 report"].map((label) => (
          <div key={label} className="flex-1 border-y border-blue-500/30">
            <div className="mx-[1cqw] rounded-[2cqw] border border-white bg-white/90 py-[6cqw] text-center text-[2cqw] font-medium text-blue-950 shadow-xl shadow-blue-900/15">
              {label}
            </div>
          </div>
        ))}
      </div>
    );
  return <ReleasePanel />;
}

export function Thumbnail({ item }: { item: BlockItem }) {
  if (isSection(item.slug))
    return (
      <div inert aria-hidden>
        <SectionPreview slug={item.slug} thumbnail />
      </div>
    );
  const [brand, heading, line, caption, accent] = previews[item.slug] ?? [
    "Ace UI",
    item.title,
    "",
    item.description,
    "#ffbc36",
  ];
  const sky = skies[brand];
  const muted = sky ? "text-slate-600" : "text-neutral-400";
  return (
    <div
      aria-hidden
      style={{ background: sky ?? "#151515" }}
      className={
        "[container-type:inline-size] pointer-events-none relative isolate aspect-[4/3] w-full overflow-hidden " +
        (sky ? "text-blue-950" : "text-white")
      }
    >
      {sky ? (
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="absolute size-[95cqw] rounded-full border border-white/50 bg-linear-to-bl from-white/25 to-transparent"
              style={{ left: 55 + i * 6 + "%", top: -50 + i * 6 + "%" }}
            />
          ))}
        </div>
      ) : (
        <div className="absolute inset-0 -z-10 overflow-hidden mask-[linear-gradient(to_right,transparent_25%,black_78%)]">
          {[52, 68, 85].map((left) => (
            <div
              key={left}
              className="absolute inset-y-0 w-px bg-white/5"
              style={{ left: left + "%" }}
            />
          ))}
          {[-14, -8, 0, 8, 14].map((angle, i) => (
            <div
              key={angle}
              className="absolute left-0 w-full origin-right border-t border-dashed border-white/20"
              style={{
                top: 2 + i * 17 + "%",
                transform: "rotate(" + angle + "deg)",
              }}
            >
              {[68, 85].map((x) => (
                <i
                  key={x}
                  className="absolute top-0 size-[1.8cqw] -translate-x-1/2 -translate-y-1/2 rounded-full border-[.35cqw] bg-white"
                  style={{
                    left: x + "%",
                    color: accent,
                    boxShadow:
                      "0 0 1cqw currentColor,0 0 4cqw 1cqw currentColor",
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      )}
      <div className="mx-[13cqw]">
        <div
          className={
            "flex h-[6cqw] items-center gap-[3cqw] text-[1.2cqw] " + muted
          }
        >
          <b
            className={
              "flex items-center gap-[.8cqw] text-[1.8cqw] " +
              (sky ? "text-blue-950" : "text-white")
            }
          >
            <Layers className="size-[2cqw]" />
            {brand}
          </b>
          Overview　 Features　 Pricing　 About
        </div>
        <div className="mt-[5cqw] text-[4.5cqw] leading-[1.01] font-semibold tracking-[-.05em]">
          {heading}
          <br />
          <span className={sky ? "text-blue-700" : undefined}>{line}</span>
        </div>
        <p
          className={
            "mt-[1.5cqw] w-[36cqw] text-[1.8cqw] leading-tight " + muted
          }
        >
          {caption}
        </p>
        <div className="mt-[3cqw] mb-[3cqw] flex items-center gap-[3cqw] text-[1.35cqw] font-medium">
          <span
            className={
              "rounded-[.6cqw] px-[1.6cqw] py-[.65cqw] " +
              (sky ? "bg-blue-600 text-white" : "bg-white text-black")
            }
          >
            Get started
          </span>
          Learn more →
        </div>
        <div
          className={
            brand === "Orbit"
              ? "origin-top scale-[1.24] hue-rotate-180 invert"
              : undefined
          }
        >
          <Artwork brand={brand} accent={accent} />
        </div>
      </div>
    </div>
  );
}
