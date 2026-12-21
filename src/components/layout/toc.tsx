"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AlignLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const sections = ["Overview", "Preview", "Installation", "Usage", "Props"];

export function TableOfContents({ componentPage = false }) {
  const pathname = usePathname();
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
  }, [current]);

  useEffect(() => {
    if (!componentPage) return;
    const wide = window.matchMedia("(min-width: 96rem)");
    const update = () => {
      if (!wide.matches) return;
      const targets = sections.map(
        (label) =>
          document.getElementById(label.toLowerCase()) ??
          (label === "Preview" ? document.getElementById("code") : null),
      );
      let index = 0;
      const bottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      targets.forEach((el, i) => {
        if (el && (bottom || el.getBoundingClientRect().top <= 100)) index = i;
      });
      const hashIndex = sections.findIndex(
        (label) => "#" + label.toLowerCase() === location.hash,
      );
      if (
        bottom &&
        targets[hashIndex] &&
        targets[hashIndex].getBoundingClientRect().top >= 90
      )
        index = hashIndex;
      setCurrent(sections[index].toLowerCase());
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
  }, [componentPage, pathname]);

  return (
    <nav
      aria-label="On this page"
      className={cn(
        "mt-4 hidden xl:block",
        componentPage && "2xl:sticky 2xl:top-24 2xl:mt-6",
      )}
    >
      <div
        className={cn(
          "sticky top-20 space-y-2",
          componentPage && "2xl:space-y-5",
        )}
      >
        <p
          className={cn(
            "text-xs font-semibold tracking-widest text-neutral-400 uppercase",
            componentPage &&
              "2xl:flex 2xl:items-center 2xl:gap-2 2xl:text-[11px] 2xl:tracking-normal 2xl:text-neutral-600 2xl:dark:text-neutral-400",
          )}
        >
          {componentPage && (
            <AlignLeft size={14} className="hidden 2xl:block" aria-hidden />
          )}{" "}
          On this page
        </p>
        <div className="relative">
          {componentPage && (
            <span
              ref={dot}
              aria-hidden="true"
              className="pointer-events-none absolute top-[17px] left-0 hidden size-1.5 rounded-full bg-neutral-950 2xl:block dark:bg-white"
            />
          )}
          <ul
            className={cn(
              "space-y-1.5 text-sm",
              componentPage && "2xl:space-y-0",
            )}
          >
            {sections.map((label) => {
              const id = label.toLowerCase();
              return (
                <li key={id}>
                  <a
                    href={"#" + id}
                    aria-current={
                      componentPage && current === id ? "location" : undefined
                    }
                    onClick={(e) => {
                      if (
                        componentPage &&
                        id === "preview" &&
                        !document.getElementById("preview")
                      ) {
                        e.preventDefault();
                        document.getElementById("code")?.scrollIntoView();
                      }
                    }}
                    className={cn(
                      "ml-4 block text-neutral-500 transition-colors hover:text-neutral-300",
                      componentPage &&
                        "2xl:ml-0 2xl:flex 2xl:h-[40px] 2xl:items-center 2xl:text-[13px] 2xl:font-medium 2xl:text-neutral-600 2xl:hover:text-black 2xl:aria-[current=location]:font-semibold 2xl:aria-[current=location]:text-neutral-950 2xl:dark:text-neutral-400 2xl:dark:hover:text-white 2xl:dark:aria-[current=location]:text-white",
                      componentPage && "2xl:pl-5",
                    )}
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
