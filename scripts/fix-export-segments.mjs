// On Windows the Next.js 16 exporter nests segment files the router requests by flat, dot-joined names.
// Without this rename those prefetches 404 and navigation falls back to full page loads.
import fs from "node:fs/promises";
import path from "node:path";

const sourceIndex = process.argv.indexOf("--source");
const OUT = path.resolve(sourceIndex >= 0 ? process.argv[sourceIndex + 1] : path.resolve(import.meta.dirname, "..", "out"));
const workspace = path.resolve(import.meta.dirname, "..");
const relativeSource = path.relative(workspace, OUT);
if (!relativeSource || relativeSource.startsWith("..") || path.isAbsolute(relativeSource)) throw new Error("Export source must be inside the project workspace");

async function filesUnder(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((e) => (e.isDirectory() ? filesUnder(path.join(dir, e.name)) : [path.join(dir, e.name)])),
  );
  return nested.flat();
}

async function walk(dir, fixed) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const file of await filesUnder(full)) {
        const rel = path.relative(full, file).split(path.sep).join(".");
        await fs.rename(file, path.join(dir, `${entry.name}.${rel}`));
        fixed.count++;
      }
      await fs.rm(full, { recursive: true, force: true });
    } else {
      await walk(full, fixed);
    }
  }
}

const fixed = { count: 0 };
await walk(OUT, fixed);
if (fixed.count) console.log(`fix-export-segments: flattened ${fixed.count} segment file(s)`);
