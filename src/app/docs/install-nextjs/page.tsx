import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Install Next.js — AceUI",
  description: "Create a Next.js project configured for AceUI components.",
};

export default function InstallNextjsPage() {
  return (
    <div className="space-y-10">
      <div>
        <h1
          id="overview"
          className="text-foreground scroll-mt-24 text-3xl font-bold"
        >
          Install Next.js
        </h1>
        <p className="text-muted-foreground mt-2">
          Install Next.js with Create Next App
        </p>
      </div>

      <section className="space-y-4">
        <h2
          id="create-a-new-project"
          className="text-foreground scroll-mt-24 text-xl font-semibold"
        >
          Create a new project
        </h2>
        <CodeBlock code="npx create-next-app@latest my-app" />
      </section>

      <section className="space-y-4">
        <h2
          id="installation-prompts"
          className="text-foreground scroll-mt-24 text-xl font-semibold"
        >
          On installation, you&apos;ll see the following prompts
        </h2>
        <CodeBlock
          code={`What is your project named? my-app
Would you like to use TypeScript? Yes
Would you like to use ESLint? Yes
Would you like to use Tailwind CSS? Yes
Would you like your code inside a src/ directory? Yes
Would you like to use App Router? Yes
Would you like to customize the import alias? Yes (@/*)`}
        />
      </section>

      <section className="space-y-4">
        <h2
          id="start-the-app"
          className="text-foreground scroll-mt-24 text-xl font-semibold"
        >
          Start the app
        </h2>
        <CodeBlock code={`cd my-app\nnpm run dev`} />
      </section>
    </div>
  );
}

function CodeBlock({ code }: { code: string }) {
  return (
    <div className="border-border bg-surface rounded-lg border p-4">
      <pre className="text-foreground overflow-x-auto font-mono text-sm whitespace-pre">
        {code.split("\n").map((line, i) => (
          <div key={i} className="flex gap-4">
            <span className="text-code-number w-4 shrink-0 text-right select-none">
              {i + 1}
            </span>
            <span>{line}</span>
          </div>
        ))}
      </pre>
    </div>
  );
}
