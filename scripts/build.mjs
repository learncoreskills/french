/* global process, console */
// Builds dist/subject.js (the whole subject) and dist/manifest.json, which the site lists it by.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { build } from "vite";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => JSON.parse(readFileSync(join(root, path), "utf8"));

await build({
  root,
  configFile: false,
  logLevel: "warn",
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  build: { outDir: "dist", copyPublicDir: false, lib: { entry: join(root, "src/index.ts"), formats: ["es"], fileName: () => "subject.js" } },
});

const sea = read("sea.json");
const catalogue = read("catalogue.json");
const module = await (await import(pathToFileURL(join(root, "dist/subject.js")).href)).default();
writeFileSync(join(root, "dist/manifest.json"), JSON.stringify({
  subjectId: catalogue.subjectId,
  contractVersion: read("node_modules/@learncoreskills/subject-contract/package.json").version,
  folder: sea.id,
  entryUrl: `/subjects/${sea.id}/subject.js`,
  sea,
  displayName: catalogue.name.en,
  competencyIds: module.competencies.map((c) => c.id),
  builtAt: new Date().toISOString(),
}, null, 2) + "\n");
console.log(`Built ${sea.id}: ${module.exercises.length} games`);
process.exit(0);
