import {
  COMPONENT_BY_SLUG,
  type ComponentItem,
} from "@/lib/components-catalog";
import { sample, type Starter } from "./sample";

export type PlaygroundEntry = Pick<
  ComponentItem,
  "slug" | "name" | "description"
> & { cover?: string } & ({ starter: Starter } | { component: ComponentItem });

// Opt in to library components here, e.g. ["book-a-demo-button"].
const librarySlugs: string[] = [];

// Add standalone examples here with their own editable files.
export const playgrounds: PlaygroundEntry[] = [
  {
    slug: "save-button",
    name: "Save Button",
    description:
      "Toggle a saved state with an animated label and a color transition.",
    starter: sample,
  },
  ...librarySlugs.map((slug) => {
    const component = COMPONENT_BY_SLUG.get(slug);
    if (!component) throw new Error("Unknown playground component: " + slug);
    return {
      slug,
      name: component.name,
      description: component.description,
      component,
    };
  }),
];
