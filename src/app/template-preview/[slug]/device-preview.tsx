"use client";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import {
  ArrowLeft,
  Monitor,
  Tablet,
  Smartphone,
  ExternalLink,
  ShoppingBag,
} from "lucide-react";
import { Sun, Moon } from "@/components/icons/duotone";

const devices = [
  { id: "desktop", label: "Desktop", icon: Monitor },
  { id: "tablet", label: "Tablet", icon: Tablet },
  { id: "mobile", label: "Mobile", icon: Smartphone },
] as const;
type Device = (typeof devices)[number]["id"];
const control =
  "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring aria-pressed:bg-secondary aria-pressed:text-foreground";

export function DevicePreview({
  slug,
  title,
  initial,
  checkout,
}: {
  slug: string;
  title: string;
  initial: Device;
  checkout?: string;
}) {
  const [device, setDevice] = useState(initial);
  const [light, setLight] = useState(false);
  const [available, setAvailable] = useState(0);
  const stage = useRef<HTMLElement>(null);
  useEffect(() => {
    const element = stage.current!;
    const observer = new ResizeObserver(([entry]) =>
      setAvailable(entry.contentRect.width),
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  // Resize one frame so filters, forms and scroll state survive device changes.
  const width =
    device === "mobile"
      ? 375
      : device === "tablet"
        ? 768
        : Math.max(1280, available);
  const scale = Math.min(1, available / width);
  const source = "/preview/templates/" + slug;
  const back = "/templates/" + slug;
  function select(next: Device) {
    setDevice(next);
    const url = new URL(location.href);
    url.searchParams.set("device", next);
    window.history.replaceState(null, "", url);
  }
  return (
    <main
      ref={stage}
      className={
        "fixed inset-0 z-[70] overflow-hidden " +
        (light ? "bg-muted" : "bg-overlay")
      }
    >
      {scale > 0 && (
        <iframe
          src={source}
          title={title + " live preview"}
          className="bg-popover absolute top-0 left-1/2 max-w-none origin-top-left border-0 shadow-xl"
          style={{
            width,
            height: 100 / scale + "%",
            transform: "scale(" + scale + ") translateX(-50%)",
          }}
        />
      )}
      <nav
        aria-label="Preview controls"
        data-dev={process.env.NODE_ENV === "development" ? "" : undefined}
        className="border-border bg-surface text-foreground absolute bottom-[max(12px,env(safe-area-inset-bottom))] left-1/2 flex max-w-[calc(100%-12px)] -translate-x-1/2 items-center gap-1 rounded-full border p-1.5 text-xs font-medium whitespace-nowrap shadow-xl max-sm:data-dev:bottom-[max(76px,env(safe-area-inset-bottom))] sm:gap-2 sm:px-3"
      >
        <Link
          href={back}
          aria-label={"Back to " + title}
          title={title}
          className="text-muted-foreground hover:text-foreground flex h-9 shrink-0 items-center gap-2 px-2"
        >
          <ArrowLeft size={16} />
          <span className="hidden max-w-36 truncate lg:block">{title}</span>
        </Link>
        <span
          aria-live="polite"
          className="border-border text-foreground hidden border-l px-3 tabular-nums sm:block"
        >
          {width} px
        </span>
        <div
          role="group"
          aria-label="Device"
          className="bg-muted flex rounded-full p-0.5"
        >
          {devices.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              title={label}
              aria-label={label}
              aria-pressed={device === id}
              onClick={() => select(id)}
              className={control}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
        <a
          href={source}
          target="_blank"
          rel="noopener"
          aria-label="Open standalone preview"
          title="Open standalone preview"
          className={control}
        >
          <ExternalLink size={16} />
        </a>
        <button
          onClick={() => setLight(!light)}
          aria-label="Light backdrop"
          title="Toggle preview backdrop"
          aria-pressed={light}
          className={control}
        >
          {light ? <Moon size={16} /> : <Sun size={16} />}
        </button>
        <Link
          href={checkout || back}
          aria-label={checkout ? "Buy Now" : "Template details"}
          title={checkout ? "Buy Now" : "Template details"}
          className="from-brand-highlight to-brand text-brand-foreground flex h-9 shrink-0 items-center gap-2 rounded-full bg-gradient-to-b px-3 shadow-[inset_0_1px_2px_#ffffff55]"
        >
          <ShoppingBag size={15} />
          <span className="hidden sm:inline">
            {checkout ? "Buy Now" : "View template"}
          </span>
        </Link>
      </nav>
    </main>
  );
}
