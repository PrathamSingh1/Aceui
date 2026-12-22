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
    slug: "features",
    title: "Features",
    description:
      "Explore product capabilities with interactive feature cards and guided walkthroughs.",
    items: [
      {
        slug: "feature-grid",
        title: "Analytics Feature Grid",
        description:
          "Select a metric to explore traffic, signups and revenue trends.",
      },
      {
        slug: "feature-tour",
        title: "Workflow Feature Tour",
        description:
          "Step through a publishing workflow with a live progress preview.",
      },
    ],
  },
  {
    slug: "pricing",
    title: "Pricing",
    description:
      "Compare subscription plans and estimate costs for a growing team.",
    items: [
      {
        slug: "pricing-plans",
        title: "Subscription Plans",
        description:
          "Compare three plans and switch between monthly and annual billing.",
      },
      {
        slug: "team-pricing",
        title: "Team Pricing Calculator",
        description:
          "Adjust the number of seats to see the monthly cost for your team.",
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
