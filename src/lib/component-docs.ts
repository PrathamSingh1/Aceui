import generated from "./registry-docs.generated.json";
export interface ComponentDocData {
  dependencies: string;
  includeUtils?: boolean;
  usageCode: string;
  props: {
    prop: string;
    type: string;
    defaultValue: string;
    description: string;
  }[];
}

export const COMPONENT_DOCS: Record<string, ComponentDocData> = {
  ...generated,
  "book-a-demo-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode:
      'import { BookADemoButton } from "@/components/ui/book-a-demo-button"\n\nexport function Demo() {\n  return <BookADemoButton accent="lime" />\n}',
    props: [
      {
        prop: "accent",
        type: "lime | sky | rose | amber | emerald | violet | orange | magenta",
        defaultValue: "lime",
        description: "Color of the arrow tile.",
      },
      {
        prop: "children",
        type: "React.ReactNode",
        defaultValue: "Book a demo",
        description: "Button label.",
      },
      {
        prop: "onClick",
        type: "MouseEventHandler",
        defaultValue: "—",
        description:
          "Open your booking flow. Native button props are forwarded.",
      },
    ],
  },
  "glass-premium-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { GlassPremiumButton } from "@/components/ui/glass-premium-button"

export function Demo() {
  return <GlassPremiumButton>Get Started</GlassPremiumButton>
}`,
    props: [
      {
        prop: "children",
        type: "React.ReactNode",
        defaultValue: "'Click me'",
        description: "Content inside the button.",
      },
      {
        prop: "className",
        type: "string",
        defaultValue: "''",
        description: "Additional Tailwind classes.",
      },
      {
        prop: "onClick",
        type: "() => void;",
        defaultValue: "''",
        description: "For click events",
      },
    ],
  },
  "shadow-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { ShadowButton } from "@/components/ui/shadow-button"

export function Demo() {
  return <ShadowButton>Hey, there!</ShadowButton>
}`,
    props: [
      {
        prop: "children",
        type: "React.ReactNode",
        defaultValue: "'Click me'",
        description: "Content inside the button.",
      },
      {
        prop: "className",
        type: "string",
        defaultValue: "''",
        description: "Additional Tailwind classes.",
      },
      {
        prop: "onClick",
        type: "() => void;",
        defaultValue: "''",
        description: "For click events",
      },
    ],
  },
  "blue-tonned-button": {
    dependencies: "npm install clsx tailwind-merge",
    includeUtils: true,
    usageCode: `import { BlueTonnedButton } from "@/components/ui/blue-tonned-button"

export function Demo() {
  return <BlueTonnedButton>Welcome!</BlueTonnedButton>
}`,
    props: [
      {
        prop: "children",
        type: "React.ReactNode",
        defaultValue: "'Click me'",
        description: "Content inside the button.",
      },
      {
        prop: "className",
        type: "string",
        defaultValue: "''",
        description: "Additional Tailwind classes.",
      },
      {
        prop: "onClick",
        type: "() => void;",
        defaultValue: "''",
        description: "For click events",
      },
    ],
  },
};
