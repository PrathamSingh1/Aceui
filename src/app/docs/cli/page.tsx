import { CodeBlock } from "@/components/ui/code-block";

export default function CliPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1
          id="overview"
          className="text-foreground scroll-mt-24 text-3xl font-bold"
        >
          CLI
        </h1>
        <p className="text-muted-foreground mt-2">
          Install AceUI components with the shadcn CLI and registry.
        </p>
      </div>

      <section className="space-y-4">
        <h2
          id="initialization"
          className="text-foreground scroll-mt-24 text-xl font-semibold"
        >
          Initialization
        </h2>
        <p className="text-muted-foreground">
          Run this once in your project before adding components.
        </p>
        <CodeBlock code="npx shadcn@latest init" />
      </section>

      <section className="space-y-4">
        <h2
          id="add-a-component"
          className="text-foreground scroll-mt-24 text-xl font-semibold"
        >
          Add a component
        </h2>
        <p className="text-muted-foreground">
          Use the registry URL from any component&apos;s page.
        </p>
        <CodeBlock
          code={`npx shadcn@latest add "https://aceui.prathamm.in/r/book-a-demo-button.json"`}
        />
      </section>

      <section className="space-y-4">
        <h2
          id="namespaced-shortcut"
          className="text-foreground scroll-mt-24 text-xl font-semibold"
        >
          Namespaced shortcut
        </h2>
        <p className="text-muted-foreground">
          Add this to your{" "}
          <code className="text-foreground">components.json</code> for shorter
          install commands:
        </p>
        <CodeBlock
          code={`{
  "registries": {
    "@aceui": "https://aceui.prathamm.in/r/{name}.json"
  }
}`}
        />
        <CodeBlock code="npx shadcn@latest add @aceui/book-a-demo-button" />
      </section>
    </div>
  );
}
