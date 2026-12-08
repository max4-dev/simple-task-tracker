import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const ROOT = fileURLToPath(new URL("../", import.meta.url));
const config = ts.readConfigFile(path.join(ROOT, "tsconfig.json"), ts.sys.readFile);
const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, ROOT);
const LAYERS = ["shared", "entities", "features", "widgets", "pages", "app"];

const toPosix = value => value.split(path.sep).join("/");

function getSegment(file) {
  const parts = path.relative(ROOT, file).split(path.sep);
  const [root, layer, slice] = parts;
  if (root !== "src") return null;
  const hasSlices = layer !== "app" && layer !== "shared";
  return {
    layer,
    slice: hasSlices ? slice : null,
    directory: path.join(ROOT, ...parts.slice(0, hasSlices ? 4 : 3)),
  };
}

test("FSD imports follow the layers and enter through segment re-exports", () => {
  const errors = [];
  const dependencies = new Map();
  for (const folder of ["src", "app"]) {
    const base = path.join(ROOT, folder);
    for (const name of readdirSync(base, { recursive: true })) {
      if (!/\.tsx?$/.test(name)) continue;
      const file = path.join(base, name);
      const owner = getSegment(file);
      const source = ts.createSourceFile(file, readFileSync(file, "utf8"), ts.ScriptTarget.Latest);
      if (owner && path.basename(file) === "index.ts") {
        if (file !== path.join(owner.directory, "index.ts")) {
          errors.push(`${name}: index.ts belongs at the segment boundary`);
        }
        if (!source.statements.every(node => ts.isExportDeclaration(node) && node.moduleSpecifier)) {
          errors.push(`${name}: index.ts must contain only re-exports`);
        }
      }
      for (const { fileName: specifier } of ts.preProcessFile(source.text).importedFiles) {
        if (!specifier.startsWith(".") && !specifier.startsWith("@/")) continue;
        if (specifier.endsWith(".css")) continue;
        const resolved = ts.resolveModuleName(specifier, file, options, ts.sys).resolvedModule;
        if (!resolved) continue; // TypeScript reports unresolved imports.
        const target = getSegment(resolved.resolvedFileName);
        if (!target || target.directory === owner?.directory) continue;
        if (toPosix(resolved.resolvedFileName) !== toPosix(path.join(target.directory, "index.ts"))) {
          errors.push(`${name}: ${specifier} bypasses the segment API`);
        }
        if (owner && LAYERS.indexOf(target.layer) > LAYERS.indexOf(owner.layer)) {
          errors.push(`${name}: ${specifier} imports a higher layer`);
        }
        if (owner?.layer === target.layer && owner.slice !== target.slice) {
          const from = `${owner.layer}/${owner.slice}`;
          if (!dependencies.has(from)) dependencies.set(from, new Set());
          dependencies.get(from).add(`${target.layer}/${target.slice}`);
        }
      }
    }
  }
  const visited = new Set();
  function visit(slice, chain) {
    if (chain.includes(slice)) {
      errors.push(`Circular slice import: ${[...chain, slice].join(" → ")}`);
      return;
    }
    if (visited.has(slice)) return;
    for (const next of dependencies.get(slice) ?? []) visit(next, [...chain, slice]);
    visited.add(slice);
  }
  for (const slice of dependencies.keys()) visit(slice, []);
  assert.deepEqual(errors, []);
});
