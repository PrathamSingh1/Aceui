import {
  COMPONENT_BY_SLUG,
  COMPONENT_CATEGORIES,
} from "@/lib/components-catalog";
import Link from "next/link";
import fs from "fs";
import path from "path";
import { ComponentDocsSections } from "@/components/docs/component-docs-sections";
import { ComponentPreviewPanel } from "@/components/docs/component-preview-panel";
import { getShadcnAddCommand } from "@/lib/registry";

function readComponentSource(componentName: string): string {
  const item = COMPONENT_BY_SLUG.get(componentName);
  if (!item) throw new Error("Unknown component: " + componentName);
  return fs.readFileSync(
    path.join(
      process.cwd(),
      "src/registry",
      item.path.slice("src/registry/".length),
    ),
    "utf8",
  );
}

export function ComponentShowcase({
  componentName,
  slug,
  title,
  description,
  children,
}: {
  componentName: string;
  slug: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const sourceCode = readComponentSource(componentName);
  const installCommand = getShadcnAddCommand(componentName);

  return (
    <div className="w-full space-y-4">
      <div id="overview" className="scroll-mt-24">
        <p className="mb-2 text-sm">
          <span className="dark:text-neutral-400">
            <Link
              href={
                "/components/category/" +
                COMPONENT_CATEGORIES.find((c) =>
                  c.items.some((i) => i.slug === slug),
                )?.slug
              }
            >
              Components
            </Link>{" "}
            /{" "}
          </span>
          {title}
        </p>
        <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-200 dark:text-shadow-md">
          {title}
        </h1>
        <p className="text-md mt-2 text-neutral-500 dark:text-neutral-400">
          {description}
        </p>
      </div>

      <ComponentPreviewPanel
        installCommand={installCommand}
        sourceCode={sourceCode}
      >
        {children}
      </ComponentPreviewPanel>

      {slug === "book-a-demo-button" && (
        <Link
          className="inline-block text-sm underline"
          href="/tutorials/book-a-demo-button"
        >
          Tutorial · Animate a dotted chevron →
        </Link>
      )}
      <ComponentDocsSections
        componentName={componentName}
        slug={slug}
        sourceCode={sourceCode}
      />
    </div>
  );
}
