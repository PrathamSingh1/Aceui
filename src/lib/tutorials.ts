export type Step = {
  title: string;
  body: string;
  code: string;
  off: string;
  hint: string;
};
export type Lesson = {
  slug: string;
  title: string;
  heading: string;
  summary: string;
  tags: string[];
  steps: Step[];
};
// Each step applies a scoped Tailwind override to the real demo when switched off.
const press: Step = {
  title: "Press feedback",
  body: "Hold the button down. Scaling the surface to 98% suggests travel without moving its neighbors.",
  code: "button:active { scale: .98; }",
  off: "[&_button]:scale-100!",
  hint: "Hold again to compare the fixed size.",
};
export const tutorials: Lesson[] = [
  {
    slug: "book-a-demo-button",
    title: "Book a Demo Button",
    heading: "How the chevron slides",
    summary:
      "Hover or focus the button to move two copies of a dotted arrow through one tile.",
    tags: ["SVG", "CSS", "Interaction"],
    steps: [
      {
        title: "Shape the dots",
        body: "Five rows form each column. The center dot shifts eight pixels to the right. Fading the columns from left to right makes the tip stand out.",
        code: "const x = 11 + column * 5 + (2 - Math.abs(row - 2)) * 4\nconst opacity = .25 + column * .37",
        off: "[&_circle]:opacity-100!",
        hint: "Turn off the fade to see all three columns at equal weight.",
      },
      {
        title: "Clip the track",
        body: "A 40px tile hides half of an 80px strip. Both halves contain the same arrow, so the icon looks unchanged when the slide ends.",
        code: ".tile { width: 40px; overflow: hidden; }\n.track { width: 200%; translate: -50% 0; }",
        off: "[&_button>span]:overflow-visible! [&_svg]:bg-lime-300!",
        hint: "Switch off clipping to expose the second arrow.",
      },
      {
        title: "Slide on hover or focus",
        body: "The strip travels one icon width in 200ms. The transition lives on the strip so it can reverse mid-slide. Reduced motion keeps it still.",
        code: "@media (prefers-reduced-motion: no-preference) {\n  .track { transition: translate 200ms cubic-bezier(.23,1,.32,1); }\n  button:is(:hover,:focus-visible) .track { translate: 0; }\n}",
        off: "[&_button>span>span]:-translate-x-1/2! [&_button>span>span]:transition-none!",
        hint: "Hover again with the track locked.",
      },
      press,
    ],
  },
  {
    slug: "shadow-button",
    title: "Shadow Button",
    heading: "Build depth with two shadows",
    summary:
      "Separate the shadow cast by the button from the highlights inside its rim.",
    tags: ["CSS", "Shadow"],
    steps: [
      {
        title: "Cast shadow",
        body: "A tight contact shadow anchors the button. A second blur spreads farther below it.",
        code: "box-shadow: 0 1px 1px #0006, 0 6px 14px -4px #0008;",
        off: "[&_button]:shadow-none!",
        hint: "Look at the space just below the button.",
      },
      {
        title: "Inset rim",
        body: "Inside the face, a pale top edge and a dark lower edge suggest a raised surface.",
        code: "box-shadow: inset 0 1px #ffffff14, inset 0 -1px 2px #0006;",
        off: "[&_button>div]:shadow-none!",
        hint: "Compare the top edge with the outer frame.",
      },
      press,
    ],
  },
  {
    slug: "glass-premium-button",
    title: "Glass Premium Button",
    heading: "Layer a glass finish",
    summary:
      "Separate the reflective rim, curved face and colored light beneath the button.",
    tags: ["CSS", "Gradient"],
    steps: [
      {
        title: "Reflective rim",
        body: "Three pixels of padding expose a second gradient behind the face.",
        code: "padding: 3px;\nbackground: linear-gradient(#f4f4f4,#565656,#93b3ae);",
        off: "[&_button]:bg-none!",
        hint: "Watch the thin white highlight disappear.",
      },
      {
        title: "Curved face",
        body: "A light top and darker bottom make a flat capsule look round.",
        code: "background: linear-gradient(#d5d8d8,#818c8a);",
        off: "[&_button>div]:bg-none! [&_button>div]:bg-neutral-300!",
        hint: "The label stays in place as the face flattens.",
      },
      {
        title: "Reflected light",
        body: "A faint teal shadow ties the bottom edge to the surrounding surface.",
        code: 'className="shadow-lg shadow-teal-200/20"',
        off: "[&_button]:shadow-none!",
        hint: "Look under the capsule for the change in color.",
      },
    ],
  },
  {
    slug: "blue-tonned-button",
    title: "Blue Tonned Button",
    heading: "Light a button from below",
    summary:
      "Explore how a colored inset shadow changes the outline and apparent depth.",
    tags: ["CSS", "Lighting"],
    steps: [
      {
        title: "Blue edge",
        body: "A negative vertical offset brings the blue inset up from the lower edge. Softer layers feather it into the center.",
        code: "box-shadow: inset 0 -8px 6px -2px #144ccd;",
        off: "[&_button]:shadow-none!",
        hint: "Disable this layer to isolate the surface.",
      },
      {
        title: "Hover highlight",
        body: "Move the pointer over the button. In dark mode a brightness filter lifts the label and blue edge together.",
        code: "button:hover { filter: brightness(1.1); }",
        off: "[&_button]:brightness-100!",
        hint: "Use dark mode to compare the two states.",
      },
      press,
    ],
  },
];
