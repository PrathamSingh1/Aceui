"use client";
import { collections } from "@/lib/blocks";
import { products } from "@/lib/products";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { COMPONENT_CATEGORIES } from "@/lib/components-catalog";
import { ChevronDown } from "lucide-react";
import {
  Download,
  MousePointerClick,
  Shapes,
  Blocks,
  PanelsTopLeft,
} from "@/components/icons/duotone";

const docsNav = [
  { label: "Install Next.js", href: "/docs/install-nextjs" },
  { label: "Install Tailwind CSS", href: "/docs/install-tailwind" },
  { label: "Add utilities", href: "/docs/add-utilities" },
  { label: "CLI", href: "/docs/cli" },
  { label: "Theming", href: "/docs/theming" },
];

type Entry = { href: string; label: string; fresh?: boolean };
export function Sidebar() {
  const pathname = usePathname();
  const groups: {
    label: string;
    href: string;
    icon: typeof Download;
    items: Entry[];
  }[] = [
    { label: "Installation", href: "/docs", icon: Download, items: docsNav },
    ...COMPONENT_CATEGORIES.map((cat) => ({
      label: cat.name,
      href: "/components/category/" + cat.slug,
      icon: MousePointerClick,
      items: cat.items.map((item) => ({
        href: "/components/" + item.slug,
        label: item.name,
        fresh: item.isNew,
      })),
    })),
    { label: "Playground", href: "/playground", icon: Shapes, items: [] },
    ...(["blocks", "templates"] as const).map((kind) => ({
      label: kind === "blocks" ? "Blocks" : "Templates",
      icon: kind === "blocks" ? Blocks : PanelsTopLeft,
      href: "/" + kind,
      items:
        kind === "blocks"
          ? collections.map((c) => ({
              href: "/blocks/" + c.slug,
              label: c.title,
            }))
          : products
              .filter((p) => p.kind === kind)
              .map((p) => ({
                href: "/" + kind + "/" + p.slug,
                label: p.title,
              })),
    })),
  ];
  return (
    <nav aria-label="Library" className="my-4 space-y-2 p-2 text-[13px]">
      {groups.map(({ label, href, icon: Icon, items }) => {
        const active =
          pathname === href ||
          (href === "/playground" && pathname.startsWith("/playground/")) ||
          items.some((i) => i.href === pathname);
        return (
          <div key={href} className="relative">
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
              <details
                key={pathname}
                open={
                  active || href === "/docs" || href.startsWith("/components")
                }
                className="group"
              >
                <summary
                  aria-label={"Toggle " + label}
                  className={cn(
                    "hover:bg-sidebar-accent flex h-8 w-full cursor-pointer list-none items-center justify-end rounded-lg pr-3",
                    active && "bg-sidebar-accent",
                  )}
                >
                  <ChevronDown size={14} className="group-open:rotate-180" />
                </summary>
                <ul className="mt-2 mr-2 ml-8 space-y-0.5 px-4 md:mx-0">
                  {items.map((item) => (
                    <li key={item.href}>
                      <Link
                        aria-current={
                          item.href === pathname ? "page" : undefined
                        }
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
              </details>
            )}
          </div>
        );
      })}
    </nav>
  );
}
export function MobileSidebar() {
  return (
    <details
      key={usePathname()}
      className="border-sidebar-border border-b py-3 md:hidden"
    >
      <summary className="cursor-pointer text-sm font-semibold">
        Browse library
      </summary>
      <Sidebar />
    </details>
  );
}
