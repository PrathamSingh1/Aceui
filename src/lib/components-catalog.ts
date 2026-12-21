import registry from "../../registry.json";
export const COMPONENT_CATEGORIES = Array.from(
  new Set(registry.items.map((item) => item.files[0].path.split("/")[2])),
).map((slug) => ({
  slug,
  name: slug.replaceAll("-", " ").replace(/\b\w/g, (c) => c.toUpperCase()),
  items: registry.items
    .filter((item) => item.files[0].path.split("/")[2] === slug)
    .map((item) => ({
      name: item.title,
      slug: item.name,
      description: item.description,
      componentName: item.name,
      path: item.files[0].path,
      isNew: true,
    })),
}));
export type ComponentCategory = (typeof COMPONENT_CATEGORIES)[number];
export type ComponentItem = ComponentCategory["items"][number];
export const COMPONENT_BY_SLUG = new Map(
  COMPONENT_CATEGORIES.flatMap((cat) =>
    cat.items.map((item) => [item.slug, item] as const),
  ),
);
