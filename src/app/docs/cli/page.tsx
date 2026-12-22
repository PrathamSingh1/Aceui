import { CodeBlock } from "@/components/ui/code-block";

export default function CliPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-foreground">CLI</h1>
        <p className="mt-2 text-muted-foreground">
          Install AceUI components with the shadcn CLI and registry.
        </p>
      </div>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Initialization</h2>
        <p className="text-muted-foreground">
          Run this once in your project before adding components.
        </p>
        <CodeBlock code="npx shadcn@latest init" />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">Add a component</h2>
        <p className="text-muted-foreground">
          Use the registry URL from any component&apos;s page.
        </p>
        <CodeBlock
          code={`npx shadcn@latest add "https://aceui.prathamm.in/r/book-a-demo-button.json"`}
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-foreground">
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
