"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AlignLeft } from "@/components/icons/duotone";

const componentSections = [
  "Overview",
  "Preview",
  "Installation",
  "Usage",
  "Props",
];

const guides: Record<string, string[]> = {
  "/docs/install-nextjs": [
    "Overview",
    "Create a new project",
    "Installation prompts",
    "Start the app",
  ],
  "/docs/cli": [
    "Overview",
    "Initialization",
    "Add a component",
    "Namespaced shortcut",
  ],
  "/docs/theming": [
    "Overview",
    "Change the site palette",
    "Override one component",
    "Write a portable component",
  ],
};
function anchor(label: string) {
  return label.toLowerCase().replaceAll(" ", "-");
}

export function TableOfContents({ componentPage = false }) {
  const pathname = usePathname();
  const sections = componentPage ? componentSections : guides[pathname];
  const dot = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState("overview");

  useLayoutEffect(() => {
    const marker = dot.current;
    const link = marker?.parentElement?.querySelector<HTMLElement>(
      'a[aria-current="location"]',
    );
    if (!marker || !link) return;

    const position = () => {
      // Sample the visible position first so a quick reversal never jumps.
      const start = marker.getBoundingClientRect();
      marker.getAnimations().forEach((animation) => animation.cancel());
      marker.style.top =
        link.offsetTop + (link.offsetHeight - marker.offsetHeight) / 2 + "px";
      if (
        !start.width ||
        matchMedia("(prefers-reduced-motion: reduce)").matches
      )
        return;
      const end = marker.getBoundingClientRect();
      const x = start.left - end.left;
      const y = start.top - end.top;
      if (Math.abs(y) < 1) return;

      const arc = Math.min(24, Math.abs(y) * 0.42);
      const frames = Array.from({ length: 21 }, (_, i) => {
        const t = i / 20;
        const left = (1 - t) * (x - 4 * arc * t);
        return {
          offset: t * 0.72,
          transform: "translate(" + left + "px," + y * (1 - t) + "px)",
        };
      });
      marker.animate(
        [
          ...frames,
          {
            offset: 0.86,
            transform: "translate(-3px," + Math.sign(y) * 4 + "px)",
          },
          { offset: 1, transform: "translate(0,0)" },
        ],
        { duration: 280 },
      );
    };
    position();
    window.addEventListener("resize", position);
    return () => window.removeEventListener("resize", position);
  }, [current, pathname]);

  useEffect(() => {
    if (!sections) return;
    const wide = window.matchMedia("(min-width: 80rem)");
    const update = () => {
      if (!wide.matches) return;
      const targets = sections.map(
        (label) =>
          document.getElementById(anchor(label)) ??
          (label === "Preview" ? document.getElementById("code") : null),
      );
      let index = 0;
      const fits = document.documentElement.scrollHeight <= window.innerHeight;
      const bottom =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >=
          document.documentElement.scrollHeight - 2;
      targets.forEach((el, i) => {
        if (el && (bottom || el.getBoundingClientRect().top <= 100)) index = i;
      });
      const hashIndex = sections.findIndex(
        (label) => "#" + anchor(label) === location.hash,
      );
      if (
        (bottom || fits) &&
        targets[hashIndex] &&
        (targets[hashIndex].getBoundingClientRect().top >= 90 || fits)
      )
        index = hashIndex;
      setCurrent(anchor(sections[index]));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [sections, pathname]);

  if (!sections) return null;

  return (
    <nav
      aria-label="On this page"
      className="sticky top-24 mt-6 hidden xl:block"
    >
      <div className="space-y-5">
        <p className="text-muted-foreground flex items-center gap-2 text-[11px] font-semibold uppercase">
          <AlignLeft size={14} aria-hidden />
          On this page
        </p>
        <div className="relative">
          <span
            ref={dot}
            aria-hidden="true"
            className="bg-foreground pointer-events-none absolute top-[17px] left-0 size-1.5 rounded-full"
          />
          <ul>
            {sections.map((label) => {
              const id = anchor(label);
              return (
                <li key={id}>
                  <a
                    href={"#" + id}
                    aria-current={current === id ? "location" : undefined}
                    onClick={(event) => {
                      if (
                        id === "preview" &&
                        !document.getElementById("preview")
                      ) {
                        event.preventDefault();
                        document.getElementById("code")?.scrollIntoView();
                      }
                    }}
                    className="text-muted-foreground hover:text-foreground aria-[current=location]:text-foreground flex min-h-10 items-center py-2 pl-5 text-[13px] font-medium transition-colors aria-[current=location]:font-semibold"
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </nav>
  );
}
