import { notFound } from "next/navigation";
import { readFileSync } from "node:fs";
import path from "node:path";
import { tutorials } from "@/lib/tutorials";
import { COMPONENT_BY_SLUG } from "@/lib/components-catalog";
import { LessonView } from "../lesson-view";
export function generateStaticParams() {
  return tutorials.map(({ slug }) => ({ slug }));
}
export default async function Tutorial({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = COMPONENT_BY_SLUG.get(slug);
  if (!item || !tutorials.some((t) => t.slug === slug)) notFound();
  const source = readFileSync(
    path.join(
      process.cwd(),
      "src/registry",
      item.path.slice("src/registry/".length),
    ),
    "utf8",
  );
  return <LessonView key={slug} slug={slug} source={source} />;
}
