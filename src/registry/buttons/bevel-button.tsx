/** @description A rotating gradient rim and inset shadows give this button a beveled edge. */
/* Adapted from Pixel Perfect UI
MIT License

Copyright (c) 2026 Vansh Nagar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
"use client";
import React, { useEffect } from "react";
import { cn } from "@/lib/utils";

interface BevelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  speedMs?: number;
}

const PROPERTY_CSS = `
@media (prefers-reduced-motion: reduce) {
  [data-bevel] { animation: none !important; }
}
@property --bevel-angle {
  syntax: '<angle>';
  initial-value: 180deg;
  inherits: false;
}
@keyframes bevel-button-spin {
  to { --bevel-angle: 540deg; }
}
`;

let propertyStyleInjected = false;
const injectPropertyStyles = () => {
  if (typeof document === "undefined" || propertyStyleInjected) return;
  propertyStyleInjected = true;
  const style = document.createElement("style");
  style.setAttribute("data-bevel-button", "");
  style.textContent = PROPERTY_CSS;
  document.head.appendChild(style);
};

const BevelButton = React.forwardRef<HTMLButtonElement, BevelButtonProps>(
  ({ className, children, speedMs = 3000, style, ...props }, ref) => {
    useEffect(() => {
      injectPropertyStyles();
    }, []);

    return (
      <button
        ref={ref}
        data-bevel=""
        className={cn(
          "relative inline-flex items-center justify-center rounded-[8px] border border-solid border-transparent px-[10px] py-[10px] text-[12px] font-normal leading-none text-[color:var(--bevel-text,#fff)] focus-visible:outline-2 focus-visible:outline-offset-4 transition-transform active:scale-[0.98]",
          className,
        )}
        style={{
          fontFamily:
            '"Inter", ui-sans-serif, system-ui, -apple-system, sans-serif',
          background:
            "linear-gradient(var(--bevel-face,#2d2d2d), var(--bevel-face,#2d2d2d)) padding-box, linear-gradient(var(--bevel-angle, 180deg), rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.08) 38%, rgba(0,0,0,1) 100%) border-box",
          boxShadow:
            "inset 0px -2px 2.6px 0px rgba(0,0,0,0.57), inset 0px 1px 1.7px 0px rgba(255,255,255,0.25)",
          animation: `bevel-button-spin ${speedMs}ms linear infinite`,
          ...style,
        }}
        {...props}
      >
        {children ?? "Hello Button :)"}
      </button>
    );
  },
);

BevelButton.displayName = "BevelButton";

export default BevelButton;
