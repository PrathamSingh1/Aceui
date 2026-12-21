import { test } from "node:test";
import assert from "node:assert/strict";
import {
  mkdtempSync,
  writeFileSync,
  readFileSync,
  mkdirSync,
  renameSync,
  existsSync,
  rmSync,
  unlinkSync,
} from "node:fs";
import { join, dirname } from "node:path";
import { tmpdir } from "node:os";
import { sync, watchRegistry } from "./build-registry.mjs";

const component = "export default function Card(){return <div/>}";
const file = "src/registry/cards/price-card.tsx";
const demo = "src/components/docs/price-card-demo.tsx";
const map = "src/components/docs/registry-demos.generated.tsx";
const pkg = "public/r/price-card.json";
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "aceui-sync-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const path = (f) => join(dir, f);
  const write = (f, data) => {
    mkdirSync(dirname(path(f)), { recursive: true });
    writeFileSync(path(f), data);
  };
  const read = (f) => readFileSync(path(f), "utf8");
  write("registry.json", JSON.stringify({ name: "test", items: [] }));
  mkdirSync(path("src/components/docs"), { recursive: true });
  write(file, component);
  return { dir, path, read, write, json: (f) => JSON.parse(read(f)) };
}
test("discovers public entries and generates docs, install metadata and demo imports", (t) => {
  const { dir, write, json, read, path } = fixture(t);
  const source = `/** @description A price preview */
 import {cn} from "@/lib/utils"
 import type {ReactNode} from "react"
 import {Icon} from "@vendor/icons/react"
 import {Button} from "@/components/ui/button"
 export const PriceCard=()=> <Button/>`;
  write(file, source);
  for (const ignored of [
    "src/registry/cards/_local.tsx",
    "src/registry/cards/card.stories.tsx",
    "src/registry/_draft/test.tsx",
    "src/components/store/private.tsx",
  ])
    write(ignored, "invalid");
  assert.equal(sync(dir).count, 1);
  const item = json(pkg);
  assert.equal(item.title, "Price Card");
  assert.equal(item.description, "A price preview");
  assert.equal(item.files[0].content, source);
  assert.deepEqual(item.dependencies, ["@vendor/icons"]);
  assert.deepEqual(item.registryDependencies, ["button"]);
  assert.match(read(map), /m\.PriceCard/);
  assert.equal(
    json("src/lib/registry-docs.generated.json")["price-card"].includeUtils,
    true,
  );
  assert.equal(sync(dir, { check: true }).updated, 0);
  const manifest = json("registry.json");
  manifest.items[0].title = "Curated";
  write("registry.json", JSON.stringify(manifest));
  write(file, component);
  write(demo, component);
  assert.throws(() => sync(dir, { check: true }), /out of date/);
  assert.equal(json(pkg).title, "Price Card");
  sync(dir);
  assert.equal(json(pkg).title, "Curated");
  assert.equal(json(pkg).dependencies, undefined);
  assert.match(read(map), /price-card-demo/);
  unlinkSync(path(demo));
  sync(dir);
  assert.match(read(map), /registry\/cards\/price-card/);
});
test("duplicate slugs and invalid edits leave published data intact", (t) => {
  const { dir, write, path, read } = fixture(t);
  sync(dir);
  const before = read(pkg);
  const duplicate = "src/registry/buttons/price-card.tsx";
  write(duplicate, component);
  assert.throws(() => sync(dir), /Duplicate/);
  unlinkSync(path(duplicate));
  write(file, "export default (");
  assert.throws(() => sync(dir));
  assert.equal(read(pkg), before);
});
test("renaming and removing only prune previously generated assets", (t) => {
  const { dir, path, write, read } = fixture(t);
  sync(dir);
  write("public/r/custom.json", "{}");
  const next = "src/registry/cards/summary.tsx";
  renameSync(path(file), path(next));
  assert.equal(sync(dir).removed, 1);
  assert.ok(!existsSync(path(pkg)));
  assert.ok(existsSync(path("public/r/summary.json")));
  assert.doesNotMatch(read(map), /price-card/);
  unlinkSync(path(next));
  assert.equal(sync(dir).count, 0);
  assert.ok(!existsSync(path("public/r/summary.json")));
  assert.equal(read("public/r/custom.json"), "{}");
});
test(
  "watch mode handles new folders, edits, custom previews and deletes",
  { timeout: 12000 },
  async (t) => {
    const { dir, path, write, read } = fixture(t);
    sync(dir);
    let notify;
    const close = watchRegistry(dir, () => notify?.());
    try {
      const change = (fn) =>
        new Promise((resolve, reject) => {
          const timer = setTimeout(
            () => reject(Error("watch event missing")),
            2500,
          );
          notify = () => {
            clearTimeout(timer);
            resolve();
          };
          fn();
        });
      await change(() => write("src/registry/badges/star.tsx", component));
      assert.ok(existsSync(path("public/r/star.json")));
      await change(() => write(file, component + " // edited"));
      assert.match(read(pkg), /edited/);
      await change(() => write(demo, component));
      assert.match(read(map), /price-card-demo/);
      await change(() => unlinkSync(path(file)));
      assert.ok(!existsSync(path(pkg)));
    } finally {
      close();
    }
  },
);
