import Link from "next/link";
import { cn } from "@/lib/utils";
import type { Download } from "@/components/icons/duotone";
import { CaretRight } from "@carbon/icons-react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";

export type Entry = { href: string; label: string; fresh?: boolean };

export type SidebarGroupProps = {
  label: string;
  href: string;
  icon: typeof Download;
  items: Entry[];
  pathname: string;
  active: boolean;
};

export function SidebarGroup({
  label,
  href,
  icon: Icon,
  items,
  pathname,
  active,
}: SidebarGroupProps) {
  return (
    <div className="relative">
      <Link
        href={href}
        className={cn(
          "flex items-center gap-2 font-semibold",
          items.length
            ? "absolute top-1.5 left-4 z-10 w-fit leading-5"
            : "hover:bg-sidebar-accent h-8 rounded-lg pl-4",
          !items.length && active && "bg-sidebar-accent",
        )}
      >
        <Icon size={16} />
        {label}
      </Link>
      {items.length > 0 && (
        <Collapsible defaultOpen={active} className="group/collapsible">
          <CollapsibleTrigger
            aria-label={"Toggle " + label}
            className={cn(
              "hover:bg-sidebar-accent flex h-8 w-full cursor-pointer list-none items-center justify-end rounded-lg pr-3",
              active && "bg-sidebar-accent",
            )}
          >
            <CaretRight
              size={14}
              className="transition-transform duration-200 group-data-open/collapsible:rotate-90"
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            <ul className="mt-2 mr-2 ml-8 space-y-0.5 px-4 md:mx-0">
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    aria-current={item.href === pathname ? "page" : undefined}
                    href={item.href}
                    title={item.label}
                    className="text-muted-foreground hover:bg-sidebar-accent aria-[current=page]:bg-sidebar-accent aria-[current=page]:text-sidebar-accent-foreground flex min-h-7 items-center justify-between gap-2 rounded-lg px-2 py-1 aria-[current=page]:font-medium md:pr-4 md:pl-10"
                  >
                    <span className="truncate">{item.label}</span>
                    {item.fresh && (
                      <span className="bg-success/15 text-success rounded-md px-1.5 text-[10px] font-medium">
                        New
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </CollapsibleContent>
        </Collapsible>
      )}
    </div>
  );
}
