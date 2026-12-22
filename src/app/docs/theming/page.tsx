import { CodeBlock } from "@/components/ui/code-block";
import {
  BookADemoButton,
  BookADemoRoot,
  BookADemoIcon,
  BookADemoLabel,
} from "@/registry/buttons/book-a-demo-button";

export default function ThemingPage() {
  return (
    <article className="[&_p]:text-muted-foreground max-w-2xl space-y-10 pb-12 [&_p]:leading-7">
      <header className="space-y-3">
        <h1
          id="overview"
          className="scroll-mt-24 text-3xl font-bold tracking-tight"
        >
          Theming
        </h1>
        <p>
          The Ace UI site uses shared colors for light and dark mode. Each
          installable button also includes its own defaults, so you can use it
          without importing the Ace UI theme.
        </p>
      </header>
      <section className="space-y-4">
        <h2
          id="change-the-site-palette"
          className="scroll-mt-24 text-xl font-semibold"
        >
          Change the site palette
        </h2>
        <p>
          In <code>src/app/globals.css</code>, edit <code>:root</code> for the
          default colors and <code>.dark</code> for dark mode overrides. The{" "}
          <code>@theme inline</code> block exposes the colors as Tailwind
          utilities.
        </p>
        <p>
          Use the matching text color for each background. For quieter labels,
          use <code>text-muted-foreground</code>.
        </p>
        <CodeBlock
          code={
            '<div className="rounded-xl border border-border bg-card p-4 text-card-foreground">\n  <button className="rounded-lg bg-primary px-4 py-2 text-primary-foreground">\n    Continue\n  </button>\n</div>'
          }
        />
      </section>
      <section className="space-y-4">
        <h2
          id="override-one-component"
          className="scroll-mt-24 text-xl font-semibold"
        >
          Override one component
        </h2>
        <p>
          Each button defines its own colors. Compose the second button with the
          named parts exported by the same file, or use{" "}
          <code>BookADemoButton.Root</code>, <code>.Icon</code> and{" "}
          <code>.Label</code> in a client component. Set a variable on a parent
          to scope it, or on <code>:root</code> to apply it across the project.
        </p>
        <div className="bg-surface flex flex-wrap items-center justify-center gap-5 rounded-xl border p-6">
          <BookADemoButton />
          <div className="[--demo-lime:#64ceff]">
            <BookADemoRoot>
              <BookADemoIcon />
              <BookADemoLabel>Schedule a call</BookADemoLabel>
            </BookADemoRoot>
          </div>
        </div>
        <CodeBlock
          code={
            '<div className="[--demo-lime:#64ceff]">\n  <BookADemoRoot>\n    <BookADemoIcon />\n    <BookADemoLabel>Schedule a call</BookADemoLabel>\n  </BookADemoRoot>\n</div>'
          }
        />
      </section>
      <section className="space-y-4">
        <h2
          id="write-a-portable-component"
          className="scroll-mt-24 text-xl font-semibold"
        >
          Write a portable component
        </h2>
        <p>
          For code you distribute, give custom properties a fallback. This
          button uses the host theme’s primary colors when available and falls
          back to the supplied defaults. It needs no custom Tailwind color
          definitions.
        </p>
        <CodeBlock
          code={
            '<button style={{\n  backgroundColor: "var(--primary, #171717)",\n  color: "var(--primary-foreground, #fafafa)",\n}}>\n  Continue\n</button>'
          }
        />
        <p>
          For a fixed design such as the lime tile, skip the host theme and use{" "}
          <code>var(--demo-lime, #d4f740)</code>. When publishing a new default,
          update the fallback in the component source and run{" "}
          <code>npm run registry:sync</code>. Changing the site stylesheet alone
          only changes the site.
        </p>
      </section>
    </article>
  );
}
