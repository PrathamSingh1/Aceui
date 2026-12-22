"use client";
import { DEMO_COMPONENTS } from "./registry-demos.generated";
export function DemoRenderer({ slug }: { slug: string }) {
  const Demo = DEMO_COMPONENTS[slug];
  if (!Demo)
    return <div className="text-sm text-muted-foreground">Preview unavailable.</div>;
  return <Demo />;
}
