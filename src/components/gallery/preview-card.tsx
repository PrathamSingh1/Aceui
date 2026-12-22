import type { ReactNode } from "react";
import Link from "next/link";
import { IconMaximize } from "@tabler/icons-react";

export function PreviewCard({
  title,
  href,
  description,
  children,
  menu,
  count,
  interactive = false,
}: {
  title: string;
  href: string;
  description?: string;
  children: ReactNode;
  menu?: ReactNode;
  count?: number;
  interactive?: boolean;
}) {
  return (
    <article className="bg-card relative h-full overflow-hidden rounded-[20px] p-1">
      <Link
        href={href}
        aria-label={"Open " + title}
        aria-description={description}
        className="focus-visible:ring-ring absolute inset-0 cursor-pointer rounded-[20px] outline-none focus-visible:ring-2 focus-visible:ring-inset"
      />
      <div className="bg-background shadow-overlay/10 ring-border dark:shadow-overlay/50 pointer-events-none relative aspect-[4/3] overflow-hidden rounded-2xl shadow-sm ring-1">
        {interactive ? (
          <div className="absolute inset-0 flex items-center justify-center p-5">
            <div className="pointer-events-auto shrink-0">{children}</div>
          </div>
        ) : (
          children
        )}
      </div>
      <div className="pointer-events-none flex items-center justify-between gap-3 py-2.5 pr-2.5 pl-2.5">
        <div className="flex min-w-0 items-center gap-1">
          <h2 className="text-card-foreground truncate text-sm font-medium">
            {title}
          </h2>
          {count !== undefined && (
            <span className="text-muted-foreground ml-1 shrink-0 text-xs">
              {count} {count === 1 ? "block" : "blocks"}
            </span>
          )}
        </div>
        <div className="pointer-events-auto relative -my-1.5 -mr-1.5 flex shrink-0 items-center">
          <Link
            href={href}
            aria-label={
              "Open " + title + (interactive ? " editor" : " preview")
            }
            title={interactive ? "Open editor" : "Open preview"}
            className="text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:ring-ring flex size-8 cursor-pointer items-center justify-center rounded-lg outline-none focus-visible:ring-2"
          >
            <IconMaximize className="size-4" />
          </Link>
          {menu}
        </div>
      </div>
    </article>
  );
}
