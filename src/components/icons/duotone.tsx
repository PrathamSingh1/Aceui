import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number | string;
  secondaryFill?: string;
};

// Both layers inherit the surrounding text color unless a second hue is supplied.
function duotone(name: string, solid: string, secondary: string) {
  function Icon({
    size = 16,
    fill = "currentColor",
    secondaryFill = fill,
    ...props
  }: IconProps) {
    return (
      <svg
        aria-hidden="true"
        focusable="false"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={fill}
        fillRule="evenodd"
        {...props}
      >
        <path d={secondary} fill={secondaryFill} opacity={0.38} />
        <path d={solid} />
      </svg>
    );
  }
  Icon.displayName = name;
  return Icon;
}

export const Download = duotone(
  "Download",
  "M10.5 3a1.5 1.5 0 0 1 3 0v8.2l2.4-2.4a1.4 1.4 0 0 1 2 2l-4.9 5a1.4 1.4 0 0 1-2 0l-4.9-5a1.4 1.4 0 0 1 2-2l2.4 2.4Z",
  "M2 14a1.5 1.5 0 0 1 3 0v3a1.5 1.5 0 0 0 1.5 1.5h11A1.5 1.5 0 0 0 19 17v-3a1.5 1.5 0 0 1 3 0v3a4.5 4.5 0 0 1-4.5 4.5h-11A4.5 4.5 0 0 1 2 17Z",
);

export const MousePointerClick = duotone(
  "MousePointerClick",
  "M8 9.5A1.25 1.25 0 0 1 9.6 8l11 4a1.2 1.2 0 0 1 0 2.3l-4 1.4 4.5 4.4-2 2-4.5-4.5-1.4 4a1.2 1.2 0 0 1-2.3-.1Z",
  "M1 5a4 4 0 0 1 4-4h14a4 4 0 0 1 4 4v5L10 5.5a3.5 3.5 0 0 0-4.5 4.4L7 15H5a4 4 0 0 1-4-4Z",
);

export const Shapes = duotone(
  "Shapes",
  "M11 2a1.2 1.2 0 0 1 2 0l5 8H6ZM2 17.5a4.5 4.5 0 1 0 9 0 4.5 4.5 0 1 0-9 0",
  "M13 14.5q0-1.5 1.5-1.5h6q1.5 0 1.5 1.5v6q0 1.5-1.5 1.5h-6q-1.5 0-1.5-1.5Z",
);

export const Blocks = duotone(
  "Blocks",
  "M12 1 22 6.5 12 12 2 6.5ZM2 9l9 5v9l-9-5Z",
  "M22 9v9l-9 5v-9Z",
);

export const PanelsTopLeft = duotone(
  "PanelsTopLeft",
  "M2 7V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v1Zm0 2h6v12H5a3 3 0 0 1-3-3Z",
  "M10 9h12v9a3 3 0 0 1-3 3h-9Z",
);

export const BookOpen = duotone(
  "BookOpen",
  "M1.5 4Q6 2 11 5v16q-5-3-9.5-1Z",
  "M22.5 4Q18 2 13 5v16q5-3 9.5-1Z",
);

export const Components = duotone(
  "Components",
  "M12 1l5 5-5 5-5-5ZM1 12l5-5 5 5-5 5Z",
  "M13 12l5-5 5 5-5 5ZM7 18l5-5 5 5-5 5Z",
);

export const Search = duotone(
  "Search",
  "M2 10a8 8 0 1 0 16 0 8 8 0 1 0-16 0m2.5 0a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0M15 17l2-2 5 5-2 2Z",
  "M4.5 10a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0",
);

export const Moon = duotone(
  "Moon",
  "M11 2a10 10 0 1 0 11 11A8.5 8.5 0 0 1 11 2Z",
  "M17 1l1.5 4L22 6.5 18.5 8 17 12l-1.5-4L12 6.5 15.5 5Z",
);

export const Sun = duotone(
  "Sun",
  "M6 12a6 6 0 1 0 12 0 6 6 0 1 0-12 0",
  "M11 0h2v4h-2Zm0 20h2v4h-2ZM0 11h4v2H0Zm20 0h4v2h-4ZM3 4.5 4.5 3 7 5.5 5.5 7Zm14 14 1.5-1.5 2.5 2.5-1.5 1.5ZM3 19.5 5.5 17 7 18.5 4.5 21ZM17 5.5 19.5 3 21 4.5 18.5 7Z",
);

export const Copy = duotone(
  "Copy",
  "M8 11a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3Z",
  "M2 5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v1h-5a5 5 0 0 0-5 5v5H5a3 3 0 0 1-3-3Z",
);

export const Eye = duotone(
  "Eye",
  "M8 12a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
  "M1 12Q12-5 23 12 12 29 1 12Zm5.5 0a5.5 5.5 0 1 0 11 0 5.5 5.5 0 1 0-11 0",
);

export const Code2 = duotone(
  "Code",
  "M6.5 5.5 8.5 7.5 4 12l4.5 4.5-2 2L0 12Zm11 0 6.5 6.5-6.5 6.5-2-2L20 12l-4.5-4.5Z",
  "M13 3h2.7L11 21H8.3Z",
);

export const LockKeyhole = duotone(
  "LockKeyhole",
  "M3 12a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm8 1h2v6h-2Z",
  "M6 10V7a6 6 0 1 1 12 0v3h-3V7a3 3 0 1 0-6 0v3Z",
);

export const AlignLeft = duotone(
  "AlignLeft",
  "M2 4h20v3H2Zm0 13h15v3H2Z",
  "M2 10.5h11v3H2Z",
);
