# AceUI public registry

Run `npm run dev` to sync before Next starts and watch for changes. Restart an older dev session once. The production build runs the same sync via prebuild.

1. Add a standalone React component at `src/registry/<category>/<slug>.tsx`. Use unique lowercase kebab-case slugs. Anything here is public. Keep paid code, templates and blocks outside this folder.
2. Export the component as default or as a single PascalCase named export. Use a leading `/** @description … */` comment for its initial description. Existing titles, descriptions and ordering in `registry.json` are preserved.
3. For required props or a custom preview, add `src/components/docs/<slug>-demo.tsx` with a default export that accepts no props. Otherwise the preview renders the component with no props. Add hand-written usage and props in `src/lib/component-docs.ts` if desired.
4. Open `/components/category/<category>` and `/components/<slug>`. Commit the generated manifest, demo map, fallback docs and public/r JSON with your source. Deploy for hosted installation URLs to update.

Package dependencies are inferred from imports. Install packages in AceUI separately. The generator recognizes @/lib/utils and shadcn @/components/ui imports. Other local imports require a standalone implementation. Private helpers prefixed with _ and test, story and demo files are ignored. When moving or deleting a component, update any custom demos and tutorials that import or reference it. Sync only prunes matching generated public JSON. It never deletes your handwritten demos or docs.

- `npm run registry:sync` or `npm run registry:build` runs once.
- `npm run registry:watch` runs without Next.
- `npm run registry:check` fails on drift without writing.
- `npm run registry:test` runs isolated fixtures.
