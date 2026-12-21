import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const manifest = JSON.parse(readFileSync("registry.json", "utf8"));
mkdirSync("public/r", { recursive: true });
const save = (name, data) =>
  writeFileSync(
    "public/r/" + name + ".json",
    JSON.stringify(data, null, 2) + "\n",
  );
for (const item of manifest.items) {
  if (!item.files.every((f) => f.path.startsWith("src/registry/")))
    throw Error("Expected public component");
  save(item.name, {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    ...item,
    files: item.files.map((f) => ({
      ...f,
      content: readFileSync(f.path, "utf8"),
    })),
  });
}
save("registry", manifest);
