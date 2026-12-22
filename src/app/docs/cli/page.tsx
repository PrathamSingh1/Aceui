import { REGISTRY_BASE_URL, getRegistryItemUrl } from "@/lib/registry";
import { Guide, Step, Snippet } from "../guide";
import { Commands } from "../guide-controls";

export const metadata = { title: "CLI | Ace UI" };
export default function CliPage() {
  return (
    <Guide
      title="CLI"
      description="Install Ace UI components with the shadcn CLI."
      intro={
        <>
          <p>
            Each component has a registry URL. Pass it to{" "}
            <code>shadcn add</code> to download the source and install its
            dependencies. You can also register <code>@aceui</code> once and use
            short names in that project.
          </p>
          <Snippet
            code={
              'import { BookADemoButton } from "@/components/ui/book-a-demo-button";\n\nexport function CallToAction() {\n  return <BookADemoButton accent="violet" />;\n}'
            }
          />
        </>
      }
    >
      <Step title="Initialize shadcn">
        <p>
          Run this once in the root of your Tailwind project. If you already
          have a configured <code>components.json</code>, continue to the next
          step.
        </p>
        <Commands command="shadcn@latest init" />
      </Step>
      <Step title="Add a component">
        <p>
          Use the full registry URL for a one-time install. You can find the
          command for each button under <strong>Code</strong> in the button
          gallery.
        </p>
        <Commands
          command={
            "shadcn@latest add " + getRegistryItemUrl("book-a-demo-button")
          }
        />
      </Step>
      <Step title="Configure a shortcut">
        <p>
          For repeated installs, merge this entry into the{" "}
          <code>registries</code> object in <code>components.json</code>. Keep
          your existing aliases and other registries.
        </p>
        <Snippet
          lang="json"
          code={JSON.stringify(
            { registries: { "@aceui": REGISTRY_BASE_URL + "/{name}.json" } },
            null,
            2,
          )}
        />
        <p>
          This shorter command installs the same button. Choose either method.
        </p>
        <Commands command="shadcn@latest add @aceui/book-a-demo-button" />
      </Step>
    </Guide>
  );
}
