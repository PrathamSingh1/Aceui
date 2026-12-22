// This bundle executes only inside an opaque-origin sandbox, never in the editor.
import "@tailwindcss/browser";
import { cn } from "../src/lib/utils";
import React from "react";
import { createRoot } from "react-dom/client";
import * as motion from "motion/react";
import { transform } from "sucrase";

const modules = new Map([
  ["react", React],
  ["@/lib/utils", { cn }],
  ["motion/react", motion],
  ["./styles.css", {}],
]);
function load(name) {
  if (!modules.has(name))
    throw new Error(
      "Unsupported import: " +
        name +
        ". Available modules: " +
        [...modules.keys()].join(", ") +
        ".",
    );
  return modules.get(name);
}
const errorBox = document.getElementById("errors");
function report(error) {
  errorBox.hidden = false;
  errorBox.textContent = error?.message ?? String(error);
}
window.addEventListener("error", (event) =>
  report(event.error || event.message),
);
window.addEventListener("unhandledrejection", (event) => report(event.reason));
const styles = document.getElementById("styles");
window.addEventListener("message", (event) => {
  if (event.source === parent && typeof event.data?.css === "string")
    styles.textContent = event.data.css;
});
function compile(js, filePath) {
  const { code } = transform(js, {
    transforms: ["typescript", "jsx", "imports"],
    production: true,
    filePath,
  });
  const exports = {};
  const run = new Function("require", "exports", "React", code);
  run(load, exports, React);
  return exports;
}
try {
  const { js, css, component } = JSON.parse(
    document.getElementById("files").textContent,
  );
  styles.textContent = css;
  if (component !== undefined)
    modules.set("./Component", compile(component, "Component.tsx"));
  const exports = compile(js, "App.js");
  if (!exports.default)
    throw new Error("App.js needs a default component export.");
  createRoot(document.getElementById("root"), {
    onUncaughtError: report,
  }).render(React.createElement(exports.default));
} catch (error) {
  report(error);
}
