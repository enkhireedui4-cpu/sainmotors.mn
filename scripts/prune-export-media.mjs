import fs from "node:fs";
import path from "node:path";

const sourceIndex = process.argv.indexOf("--source");
const workspace = fs.realpathSync(path.join(import.meta.dirname, ".."));
const source = fs.realpathSync(sourceIndex >= 0 ? process.argv[sourceIndex + 1] : path.join(workspace, "out"));
const relative = path.relative(workspace, source);
if (!relative || relative.startsWith(`..${path.sep}`) || relative === ".." || path.isAbsolute(relative)) {
  throw new Error("Export source must be inside the project workspace");
}
if (!["mn", "en"].every(locale => fs.existsSync(path.join(source, locale, "index.html")))) {
  throw new Error("Expected a bilingual static export before pruning media");
}

const media = path.join(source, "media");
if (!fs.lstatSync(media).isDirectory()) throw new Error("Expected a generated media directory");

const imageExtension = /\.(?:webp|avif|png|jpe?g|svg)$/i;
const generatedFiles = fs.readdirSync(media, { withFileTypes: true })
  .filter(file => file.isFile() && imageExtension.test(file.name));
const references = new Set();
const referencePattern = /\/media\/([a-z\d._-]+\.(?:webp|avif|png|jpe?g|svg))\b/gi;

function collectReferences(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const location = path.join(directory, entry.name);
    if (entry.isDirectory() && location !== media) collectReferences(location);
    if (entry.isFile() && /\.(?:html|css|m?js|json|txt|xml|svg|webmanifest)$/i.test(entry.name)) {
      const contents = fs.readFileSync(location, "utf8").replaceAll("\\/", "/");
      for (const match of contents.matchAll(referencePattern)) references.add(match[1]);
    }
  }
}

collectReferences(source);
if (!generatedFiles.some(file => references.has(file.name))) {
  throw new Error("No generated images were referenced in the export");
}
const unused = generatedFiles.filter(file => !references.has(file.name));
for (const file of unused) fs.unlinkSync(path.join(media, file.name));
console.log(`Export media: removed ${unused.length} unused variants, kept ${generatedFiles.length - unused.length}.`);
