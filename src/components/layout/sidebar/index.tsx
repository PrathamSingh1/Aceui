"use client";
import { collections } from "@/lib/blocks";
import { products } from "@/lib/products";

import { usePathname } from "next/navigation";

import { COMPONENT_CATEGORIES } from "@/lib/components-catalog";

import {
  Download,
  MousePointerClick,
  Shapes,
  Blocks,
  PanelsTopLeft,
} from "@/components/icons/duotone";

import { SidebarGroup, type Entry } from "./sidebar-group";

const docsNav = [
  { label: "Install Next.js", href: "/docs/install-nextjs" },
  { label: "Install Tailwind CSS", href: "/docs/install-tailwind" },
  { label: "Add utilities", href: "/docs/add-utilities" },
  { label: "CLI", href: "/docs/cli" },
  { label: "Theming", href: "/docs/theming" },
];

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
    <nav
      aria-label="Library"
      className="my-4 space-y-2 p-2 text-[13px] select-none"
    >
      {groups.map(({ label, href, icon: Icon, items }) => {
        const active =
          pathname === href ||
          (href === "/playground" && pathname.startsWith("/playground/")) ||
          items.some((i) => i.href === pathname);
        return (
          <SidebarGroup
            key={href}
            label={label}
            href={href}
            icon={Icon}
            items={items}
            pathname={pathname}
            active={active}
          />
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
