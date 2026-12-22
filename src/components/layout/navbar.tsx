"use client";

import { IconCommand, IconStar } from "@tabler/icons-react";
import {
  BookOpen as IconBook,
  Components as IconComponents,
  Moon as IconMoon,
  Search as IconSearch,
  Sun as IconSun,
} from "@/components/icons/duotone";
import React, { useSyncExternalStore } from "react";
import { GithubLogo } from "../icons/icons";
import { useTheme } from "next-themes";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "./button";

const subscribe = () => () => {};

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const pathname = usePathname();
  if (
    pathname.startsWith("/template-preview/") ||
    pathname.startsWith("/preview/")
  )
    return null;

  if (!mounted) {
    return <button className="h-5 w-5" aria-label="Toggle theme"></button>;
  }
  return (
    <div className="bg-background sticky top-0 right-0 left-0 z-50 h-[65px] w-full">
      <div className="border-border text-muted-foreground flex h-full items-center justify-between border-b px-3 text-sm font-medium lg:px-8">
        <div className="flex items-center gap-2 lg:gap-6">
          {/* logo */}
          <Link href="/">
            <h2 className="text-foreground text-xl leading-[28px] font-[700]">
              Ace UI
            </h2>
          </Link>
          <Link
            href="/tutorials"
            aria-label="Tutorials"
            title="Tutorials"
            className="hover:bg-accent flex items-center gap-2 rounded-lg p-1.5"
          >
            <IconBook size={18} />
            <span className="hidden sm:inline">Tutorials</span>
          </Link>
        </div>
        <div className="flex items-center gap-2 lg:gap-4">
          {/* search */}
          <div className="bg-surface ring-input hidden items-center gap-2 rounded-lg px-2 py-1.5 ring-1 ring-inset xl:flex">
            <IconSearch className="h-4 w-4" />
            <p>Search...</p>
            <div className="border-border bg-muted flex items-center gap-0.5 rounded-md border px-1 py-0 shadow-sm">
              <IconCommand className="h-3 w-3" />
              <p className="text-[10px]">K</p>
            </div>
          </div>
          <div className="flex items-center gap-2 lg:gap-4">
            {/* github */}
            <div className="group border-border hidden cursor-pointer items-center gap-2 rounded-2xl border px-2 py-1 md:flex">
              <div className="flex gap-2">
                <GithubLogo />
                <span className="border-border border-r"></span>
              </div>
              <div className="flex items-center gap-1">
                <IconStar className="fill-muted-foreground stroke-muted-foreground group-hover:fill-warning group-hover:stroke-warning h-4 w-4 transition-all duration-200" />
                <p>000</p>
              </div>
            </div>
            <div
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="relative"
            >
              <button
                aria-label="Toggle theme"
                className="bg-muted ring-input relative flex size-4 cursor-pointer items-center justify-center rounded-md p-3.5 ring-1 ring-inset active:scale-[0.97]"
              >
                {theme === "dark" ? (
                  <IconMoon
                    size={12}
                    className="absolute scale-0 rotate-90 transition-all duration-200 dark:scale-100 dark:rotate-0"
                  />
                ) : (
                  <IconSun
                    size={12}
                    className="absolute scale-100 rotate-0 transition-all duration-200 dark:scale-0 dark:rotate-90"
                  />
                )}
              </button>
            </div>
            <div className="hover:bg-accent -mr-2 hidden cursor-pointer rounded-md px-3 py-2 transition-colors duration-200 sm:block">
              <Link href="/docs">Docs</Link>
            </div>
            <div className="border-border hidden h-4 border-r sm:block"></div>
            <div className="hover:bg-accent -ml-2 hidden cursor-pointer rounded-md px-3 py-2 transition-colors duration-200 sm:block">
              <Link href="/templates">Templates</Link>
            </div>
            <Link href={`/components`}>
              <Button className="flex items-center gap-2 px-2.5 py-2.5">
                <span className="hidden sm:inline">All Components</span>
                <span className="sm:hidden">Browse</span>
                <IconComponents size={16} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
