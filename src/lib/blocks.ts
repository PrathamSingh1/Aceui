export const collections = [
  {
    slug: "hero-sections",
    title: "Hero Sections",
    description:
      "Landing page introductions for creative tools, studios and teams.",
    items: [
      {
        slug: "hero-with-generated-prompt",
        title: "Hero With Generated Prompt",
        description:
          "A blue gradient hero with an editable brief. Enter a project idea to generate a sample site outline.",
      },
      {
        slug: "studio-hero",
        title: "Editorial Studio Hero",
        description:
          "A bold editorial headline with a switchable collection of geometric prints.",
      },
      {
        slug: "broadcast-hero",
        title: "Broadcast Hero",
        description:
          "A streaming studio with channel selection and a colorful signal meter.",
      },
      {
        slug: "journey-hero",
        title: "Journey Planner Hero",
        description:
          "Explore destinations against a layered mountain landscape.",
      },
      {
        slug: "voice-hero",
        title: "Voice Notes Hero",
        description:
          "A minimal voice recorder with selectable sample waveforms.",
      },
      {
        slug: "research-hero",
        title: "Research Canvas Hero",
        description:
          "Select a stage to follow research from sources to a final report.",
      },
    ],
  },
  {
    slug: "dashboards",
    title: "Dashboards",
    description: "Interactive views for organizing work and tracking progress.",
    items: [
      {
        slug: "release-board",
        title: "Release Board",
        description:
          "Filter planned, active and shipped tasks on a release board.",
      },
    ],
  },
];
export type BlockItem = (typeof collections)[number]["items"][number];
export const getCollection = (slug: string) =>
  collections.find((c) => c.slug === slug);
