import Link from "next/link";
import { getRegistryItemUrl } from "@/lib/registry";
import { Guide, Step, Snippet } from "../guide";
import { Commands } from "../guide-controls";

export const metadata = { title: "QuickStart | Ace UI" };
export default function QuickStart() {
  return (
    <Guide
      title="QuickStart"
      description="Add your first Ace UI button to a Next.js project."
      intro={
        <>
          <p>
            Ace UI copies the component source into your project. You can edit
            the button directly or change its color with the <code>accent</code>{" "}
            prop.
          </p>
          <p>
            Use this example in <code>app/page.tsx</code>. If your project uses
            a <code>src</code> directory, use <code>src/app/page.tsx</code>.
          </p>
          <Snippet
            code={
              'import { BookADemoButton } from "@/components/ui/book-a-demo-button";\n\nexport default function Page() {\n  return <BookADemoButton accent="sky">Book a demo</BookADemoButton>;\n}'
            }
          />
        </>
      }
    >
      <Step title="Create a project">
        <p>
          Start with Next.js, TypeScript and Tailwind CSS. If your app already
          uses these, skip to the next step.
        </p>
        <Commands command="create-next-app@latest my-app --ts --tailwind --app" />
        <p>
          Run <code>cd my-app</code> before continuing.
        </p>
      </Step>
      <Step title="Set up Tailwind CSS">
        <p>
          Skip this step if Tailwind CSS v4 is already configured. If you used{" "}
          <code>--tailwind</code> above, check the <code>tailwindcss</code>{" "}
          version in <code>package.json</code>. For an existing Next.js project
          without Tailwind, install Tailwind CSS v4 and its PostCSS plugin.
        </p>
        <Commands
          install
          command="tailwindcss@4 @tailwindcss/postcss@4 postcss"
        />
        <p>
          Create <code>postcss.config.mjs</code> in your project root. If you
          already have a PostCSS config, add the plugin to its existing{" "}
          <code>plugins</code> object.
        </p>
        <Snippet
          lang="js"
          code={
            'export default {\n  plugins: {\n    "@tailwindcss/postcss": {},\n  },\n};'
          }
        />
        <p>
          Add this import at the top of <code>app/globals.css</code> or{" "}
          <code>src/app/globals.css</code>.
        </p>
        <Snippet lang="css" code={'@import "tailwindcss";'} />
        <p>
          Make sure your root <code>layout.tsx</code> imports{" "}
          <code>./globals.css</code>. Restart the development server if it was
          already running.
        </p>
      </Step>
      <Step title="Set up shadcn">
        <p>
          Initialize shadcn to configure your component paths and the{" "}
          <code>cn</code> utility. Skip this step if you already have a
          configured <code>components.json</code>.
        </p>
        <Commands command="shadcn@latest init" />
      </Step>
      <Step title="Add utilities">
        <p>
          Ace UI uses <code>cn</code> to combine class names and resolve
          conflicting Tailwind utilities. Skip this step if{" "}
          <code>@/lib/utils</code> already exports <code>cn</code>.
        </p>
        <Commands install command="clsx tailwind-merge" />
        <p>
          Add this helper to <code>lib/utils.ts</code> or{" "}
          <code>src/lib/utils.ts</code>, depending on where your <code>@</code>{" "}
          alias points.
        </p>
        <Snippet
          code={
            'import { type ClassValue, clsx } from "clsx";\nimport { twMerge } from "tailwind-merge";\n\nexport function cn(...inputs: ClassValue[]) {\n  return twMerge(clsx(inputs));\n}'
          }
        />
      </Step>
      <Step title="Install the button">
        <p>
          Run this command from your project root. The example above assumes the
          default <code>@/components/ui</code> alias.
        </p>
        <Commands
          command={
            "shadcn@latest add " + getRegistryItemUrl("book-a-demo-button")
          }
        />
        <p>
          For shorter install commands, see the{" "}
          <Link href="/docs/cli#configure-a-shortcut">CLI guide</Link>.
        </p>
      </Step>
      <Step title="Run the app">
        <p>
          Paste the example into your page, then run <code>npm run dev</code> or
          the equivalent for your package manager. Open the local URL printed in
          your terminal and hover over the button to see the chevron move.
        </p>
        <p>
          Try another color in the{" "}
          <Link href="/components/book-a-demo-button">
            Book a Demo Button preview
          </Link>
          .
        </p>
      </Step>
    </Guide>
  );
}
