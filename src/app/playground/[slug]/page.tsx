import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ComponentItem } from "@/lib/components-catalog";
import { playgrounds } from "../catalog";
import docs from "@/lib/registry-docs.generated.json";
import type { Starter } from "../sample";
import Workspace from "../workspace";

export function generateStaticParams() {
  return playgrounds.map(({ slug }) => ({ slug }));
}

async function forComponent(item: ComponentItem): Promise<Starter> {
  const usage = docs[item.slug as keyof typeof docs].usageCode;
  const labels: Record<string, string> = {
    "shadow-button": "Hey, there!",
    "glass-premium-button": "Get Started",
  };
  const app = usage
    .replace("@/components/ui/" + item.slug, "./Component")
    .replace("export function Demo", "export default function App")
    .replace(
      "<Component />",
      labels[item.slug]
        ? "<Component>" + labels[item.slug] + "</Component>"
        : "<Component />",
    );
  const source = join(
    process.cwd(),
    "src/registry",
    item.path.slice("src/registry/".length),
  );
  return {
    js: app,
    component: await readFile(source, "utf8"),
    css: `#root {
  min-height: 100dvh;
  display: grid;
  place-items: center;
  padding: 1rem;
}`,
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = playgrounds.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mx-auto flex max-w-[1240px] items-center gap-2 pt-2 text-sm sm:px-5 xl:px-8"
      >
        <Link
          href="/playground"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-current"
        >
          <ArrowLeft size={14} />
          Playground
        </Link>
        <span className="text-muted-foreground">/</span>
        <span className="truncate font-medium">{item.name}</span>
      </nav>
      <Workspace
        key={slug}
        starter={
          "starter" in item ? item.starter : await forComponent(item.component)
        }
      />
    </>
  );
}
