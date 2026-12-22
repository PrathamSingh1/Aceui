"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { X, ChevronRight, ChevronLeft } from "lucide-react";
import type { TemplateDetails } from "@/lib/products";

export function TemplateGallery({
  images,
}: {
  images: TemplateDetails["images"];
}) {
  const [index, setIndex] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const move = (step: number) =>
    setIndex((prev) => (prev + step + images.length) % images.length);
  if (!images.length) return null;
  const current = images[index];
  return (
    <div className="grid grid-cols-2 gap-3">
      {images.map(({ src, alt, wide }, i) => (
        <button
          key={src}
          onClick={() => {
            setIndex(i);
            modal.current?.showModal();
          }}
          className={
            "cursor-zoom-in overflow-hidden rounded-2xl bg-muted p-1 " +
            (wide ? "col-span-2" : "")
          }
        >
          <Image
            width={1280}
            height={810}
            src={src}
            alt={alt}
            unoptimized
            loading={i === 0 ? "eager" : "lazy"}
            className={
              wide
                ? "h-auto w-full rounded-xl"
                : "aspect-[8/5] h-auto w-full rounded-xl bg-background object-contain"
            }
          />
        </button>
      ))}
      <dialog
        aria-label="Template screenshots"
        ref={modal}
        className="m-auto w-[92vw] max-w-6xl rounded-xl bg-background p-3 text-foreground backdrop:bg-overlay/80"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
      >
        <div className="mb-3 flex items-center gap-3">
          <span aria-live="polite" className="mr-auto">
            {index + 1} / {images.length} · {current.alt}
          </span>
          <button aria-label="Previous image" onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label="Next image" onClick={() => move(1)}>
            <ChevronRight />
          </button>
          <button
            aria-label="Close gallery"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <Image
          alt={current.alt}
          src={current.src}
          width={1280}
          height={810}
          unoptimized
          className="max-h-[77vh] w-full object-contain"
        />
      </dialog>
    </div>
  );
}
export function BuyNow({ details }: { details: TemplateDetails }) {
  const ref = useRef<HTMLDialogElement>(null);
  const style =
    "inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[9px] border border-brand bg-linear-to-b from-brand-highlight to-brand px-3 sm:px-4 font-semibold tracking-tight text-brand-foreground shadow-[inset_0_1px_1px_#ffffff80,0_2px_4px_#0002] hover:brightness-105 active:brightness-95";
  const label = (
    <>
      Buy now
      {details.price && (
        <span className="flex items-center gap-1.5 border-l border-brand-foreground/30 pl-2 leading-4 tabular-nums">
          {details.price}
          {details.originalPrice && (
            <s className="text-brand-foreground/60">{details.originalPrice}</s>
          )}
        </span>
      )}
    </>
  );
  if (details.checkoutUrl)
    return (
      <a className={style} href={details.checkoutUrl}>
        {label}
      </a>
    );
  return (
    <>
      <button className={style} onClick={() => ref.current?.showModal()}>
        {label}
      </button>
      <dialog
        ref={ref}
        aria-label="Purchase availability"
        className="m-auto w-[90%] max-w-sm space-y-4 rounded-2xl bg-popover text-popover-foreground p-6 backdrop:bg-overlay/70"
      >
        <h2 className="text-xl font-semibold">Available for preview</h2>
        <p>
          This template is not on sale yet. You can explore all its features in
          the live preview.
        </p>
        <button className={style} onClick={() => ref.current?.close()}>
          Close
        </button>
      </dialog>
    </>
  );
}
