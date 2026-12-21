export type TemplateDetails = {
  category: string;
  updated: string;
  price?: string;
  originalPrice?: string;
  checkoutUrl?: string;
  images: { src: string; alt: string; wide?: boolean }[];
  pages: { title: string; description: string; url?: string }[];
  features: [string, string][];
};
// Public previews only. Keep paid source and future entitlement checks server-side.
export type Product = {
  kind: "templates" | "blocks";
  details?: TemplateDetails;
  slug: string;
  title: string;
  description: string;
  features: string[];
  access: "preview" | "paid";
};
export const products: Product[] = [
  {
    kind: "templates",
    slug: "orbit",
    details: {
      category: "Landing",
      // Example pricing for the preview-only Orbit listing.
      price: "$89",
      originalPrice: "$129",
      updated: "Dec 2026",
      images: [
        {
          src: "/templates/orbit/landing.png",
          alt: "Orbit landing page",
          wide: true,
        },
        { src: "/templates/orbit/board.png", alt: "All release tasks" },
        { src: "/templates/orbit/shipped.png", alt: "Filtered release board" },
        {
          src: "/templates/orbit/features.png",
          alt: "Release overview and feature grid",
          wide: true,
        },
      ],
      pages: [
        {
          title: "Landing page",
          description:
            "Product introduction, interactive release board and feature highlights.",
        },
      ],
      features: [
        [
          "Interactive release board",
          "Filter tasks by status and see how many are planned, in progress or shipped.",
        ],
        [
          "Responsive layout",
          "The feature grid stacks on small screens and the filters wrap as space changes.",
        ],
        [
          "In-page navigation",
          "Jump from the hero to the board or directly to the features section.",
        ],
        [
          "Next.js and Tailwind CSS",
          "Edit the React components and utility classes to adapt the layout to your product.",
        ],
      ],
    },
    title: "Orbit SaaS Template",
    description:
      "A landing page for a release management tool, with an interactive release dashboard and a feature overview.",
    features: [
      "Navigation",
      "Product hero",
      "Release dashboard",
      "Feature grid",
    ],
    access: "preview",
  },
  {
    kind: "blocks",
    slug: "release-board",
    title: "Release Board",
    description:
      "A compact project overview with filters for planned, active and shipped work.",
    features: ["Status filters", "Task counts", "Release list"],
    access: "preview",
  },
];
export function productFor(kind: string, slug: string) {
  return products.find((p) => p.kind === kind && p.slug === slug);
}
