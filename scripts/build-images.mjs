// Builds responsive photo variants, brand wordmarks and the social preview
// image from the sources in /assets. Output goes to /public/media and a
// manifest at src/content/generated/media.json that components read.
//
// Run: npm run images   (also runs before `npm run build`)
//      npm run images -- --if-missing   (skips work when output exists; used by `npm run dev`)
import fs from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "assets");
const OUT = path.join(ROOT, "public", "media");
const MANIFEST = path.join(ROOT, "src", "content", "generated", "media.json");

if (process.argv.includes("--if-missing") && existsSync(MANIFEST) && existsSync(OUT)) {
  console.log("media: up to date (skipped)");
  process.exit(0);
}

const WIDTHS = [480, 768, 1080, 1440, 1920, 2560];

/**
 * Photo variants. Provenance for every source is in docs/content-sources.md.
 *  crop: source pixels { left, top, width, height }
 *  area: share of the source [x, y, width, height] (0–1), for masters that may be re-exported at another size
 * Omit both to use the whole image.
 *
 * Brand photographs appear in its vehicle collection; "showroom-hall" is a
 * 2:1 band for the locations section.
 */
const importedNewsPath = path.join(SRC, "photos", "news", "imported-photos.json");
const importedNewsPhotos = existsSync(importedNewsPath) ? JSON.parse(await fs.readFile(importedNewsPath, "utf8")) : {};
const PHOTOS = {
  ...importedNewsPhotos,
  // Homepage service cards supplied by the user, 2026-11-19.
  "home-service-cars": { file: "site/home-service-cars.jpg" },
  "home-service-financing": { file: "site/home-service-financing.png" },
  "home-service-warranty": { file: "site/home-service-warranty.png" },
  // Sain Motors festival and BYD agreement photographs supplied from Downloads, 2026-11-17.
  "news-mtd6-lineup": { file: "news/mtd6-lineup.jpg" },
  "news-mtd6-visitors": { file: "news/mtd6-visitors.jpg" },
  "news-mtd6-models": { file: "news/mtd6-models.jpg" },
  "news-mtd6-offroad": { file: "news/mtd6-offroad.jpg" },
  "news-mtd6-festival": { file: "news/mtd6-festival.jpg" },
  "news-mtd6-family": { file: "news/mtd6-family.jpg" },
  "news-mtd6-evening": { file: "news/mtd6-evening.jpg" },
  "news-byd-signing-01": { file: "news/byd-signing-01.jpg" },
  "news-byd-signing-03": { file: "news/byd-signing-03.jpg" },
  // User-supplied homepage strip, Artboards 1, 5, 3 and 4.
  "home-company-g700": { file: "site/home-company-g700.png" },
  "home-company-ti7-sunset": { file: "site/home-company-ti7.png" },
  "home-company-highland": { file: "site/home-company-highland.png" },
  "home-company-hongqi-offroad": { file: "site/home-company-hongqi-offroad.png" },
  "showroom-hall": { file: "showroom-6.webp", crop: { left: 0, top: 300, width: 2560, height: 1280 } },
  "showroom-entrance": { file: "showroom-2.webp" },
  "showroom-exterior": { file: "showroom-3.webp" },
  "showroom-gallery": { file: "showroom-4.webp" },
  "showroom-lounge": { file: "showroom-5.webp" },
  // 1.6 crop below the campaign's "JETOUR Drive Your Future" overlay (top right of the 1920×1080 source).
  "jetour-t2-idm": { file: "brands/jetour-t2-idm.jpg", crop: { left: 200, top: 150, width: 1488, height: 930 } },
  "brand-212": { file: "brands/212-mountains.webp" },
  "brand-aito-m5": { file: "brands/aito-m5.webp" },
  "brand-aito-m7": { file: "brands/aito-m7.webp" },
  "brand-aito-m9": { file: "brands/aito-m9.webp" },
  "brand-byd-atto3": { file: "brands/byd-atto3-city.webp" },
  "brand-byd-sealion6": { file: "brands/byd-sealion6.webp" },
  "brand-byd-shark6": { file: "brands/byd-shark6.webp" },
  "brand-byd-atto3-coast": { file: "brands/byd-atto3-coast.webp" },
  "brand-byd-shark6-top": { file: "brands/byd-shark6-top.webp" },
  "brand-byd-ti7": { file: "brands/byd-ti7.webp" },
  // Square studio render supplied by the user; cropped to the brand page frame (1.3:1) around the car and its reflection.
  "brand-soueast-s08": { file: "brands/soueast-s08-teal.webp", crop: { left: 0, top: 236, width: 2048, height: 1576 } },
  "brand-soueast-s08-city": { file: "brands/soueast-s08-city.jpg" },
  // User-supplied 37620.png: frame the complete vehicle, excluding excess architecture above it.
  "brand-chery-tiggo7-promax": { file: "brands/chery-tiggo7-promax.png", crop: { left: 700, top: 450, width: 1680, height: 1050 } },
  "brand-riddara-rd6": { file: "brands/riddara-rd6.webp" },
  "brand-bestune": { file: "brands/bestune-showcase.webp" },
  "brand-rely": { file: "brands/rely-showcase.webp" },
  "brand-maxus": { file: "brands/maxus-showcase.webp" },
  "brand-hongqi": { file: "brands/hongqi-showcase.webp" },
  // Sain Motors' own web photo set (Desktop sainmotorsWebPhotos, 2026-10-20): drone frames,
  // Canon/Sony photographs and Facebook exports. Masters are WebP q90 at ≤4096 px.
  "sain-hq-aerial": { file: "site/sain-hq-aerial.webp" },
  "sain-hq-sign": { file: "site/sain-hq-sign.webp" },
  "showroom-event-212": { file: "site/showroom-event-212.webp" },
  "showroom-interior": { file: "site/showroom-interior.webp" },
  "showroom-floor": { file: "site/showroom-floor.webp" },
  "showroom-advice": { file: "site/showroom-advice.webp" },
  "showroom-up-close": { file: "site/showroom-up-close.webp" },
  "service-workshop": { file: "site/service-workshop.webp" },
  "service-team": { file: "site/service-team.webp" },
  "service-battery": { file: "site/service-battery.webp" },
  "service-battery-lift": { file: "site/service-battery-lift.webp" },
  "service-lift-hv": { file: "site/service-lift-hv.webp" },
  "service-training-hv": { file: "site/service-training-hv.webp" },
  "service-training-group": { file: "site/service-training-group.webp" },
  "service-under-lift": { file: "site/service-under-lift.webp" },
  // Home hero photographs (folder 1, chosen 2026-10-22), not used anywhere else on the site.
  "sain-front-lineup": { file: "site/sain-front-lineup.webp" },
  "sain-front-ramp": { file: "site/sain-front-ramp.webp" },
  "sain-event-aerial": { file: "site/sain-event-aerial.webp" },
  "test-drive-lineup": { file: "site/test-drive-lineup.webp" },
  // MEGA TEST DRIVE 7 (off-road edition) film, Desktop SnapSave_App_1366867448896240_1080p.mp4:
  // Frame at 0:54 for the teaser and full film.
  "mtd7-river-crossing": { file: "site/mtd7-river-crossing.webp" },
};

/**
 * Brand marks. Supplied files are used as delivered: only empty margins are
 * trimmed, colours and proportions are untouched.
 *  band:  which horizontal ink band to keep: "first" | "last" | "all", or an
 *         index for files that stack several variants (BYD, RIDDARA sheets)
 *  mask:  "alpha" for marks on transparency, "luma" for light marks on an opaque dark field
 *  ink:   "original" keeps the supplied colours
 *  gap:   minimum empty-row gap between bands, as a share of image height
 *  area:  [x, y, width, height] share of a multi-variant presentation sheet
 *  optical: hand-set correction on top of the automatic optical size, judged in
 *         the brand grid so wordmark cap heights match (lockups with a tall
 *         emblem render their lettering small; dense numerals read heavy)
 *
 * RIDDARA: the wordmark band of the black variant; its "GEELY AUTO GROUP"
 * endorsement line would render at ~5 px in the grid. CHERY: the wordmark
 * band of the banner file. AITO: the wordmark band within the supplied logo sheet.
 */
const LOGOS = {
  jetour: { file: "brand-jetour.svg", band: "all", mask: "alpha", ink: "original" },
  soueast: { file: "brand-soueast.png", band: "all", mask: "alpha", ink: "original" },
  chery: { file: "brand-chery.png", band: "last", mask: "alpha", ink: "original", optical: 0.92 },
  byd: { file: "brand-byd.svg", band: 1, mask: "alpha", ink: "original" },
  riddara: { file: "brand-riddara.svg", band: 0, mask: "alpha", ink: "original", gap: 0.004 },
  aito: { file: "brand-aito-sheet.svg", area: [0, 0, 0.5, 1], band: 1, mask: "alpha", ink: "original", gap: 0.004 },
  212: { file: "brand-212.png", band: "all", mask: "alpha", ink: "original", optical: 0.85 },
  bestune: { file: "brand-bestune.png", band: "all", mask: "alpha", ink: "original", optical: 1.55 },
  rely: { file: "brand-rely.png", band: "all", mask: "alpha", ink: "original", optical: 0.9 },
  maxus: { file: "brand-maxus.png", band: "all", mask: "alpha", ink: "original", optical: 1.4 },
  hongqi: { file: "brand-hongqi.png", band: "all", mask: "alpha", ink: "original", optical: 1.32 },
};

// Manufacturer dark-background variants. Source colours and proportions stay intact.
// These are separate from the original marks used on light surfaces elsewhere.
const DARK_LOGOS = {
  jetour: { file: "brand-jetour-on-dark.svg", band: "all", mask: "alpha", ink: "original" },
  soueast: { file: "brand-soueast-on-dark.png", band: "all", mask: "alpha", ink: "original" },
  byd: { file: "brand-byd.svg", band: "last", mask: "luma", ink: "original" },
  riddara: { file: "brand-riddara.svg", band: "first", mask: "luma", ink: "original", gap: 0.004 },
  aito: { file: "brand-aito-sheet.svg", area: [0.5, 0, 0.5, 1], band: 1, mask: "luma", ink: "original", gap: 0.004 },
  212: { file: "brand-212-on-dark.png", band: "all", mask: "alpha", ink: "original", optical: 0.85 },
  bestune: { file: "brand-bestune-on-dark.png", band: "all", mask: "alpha", ink: "original", optical: 1.55 },
  rely: { file: "brand-rely-on-dark.png", band: "all", mask: "alpha", ink: "original", optical: 0.9 },
  maxus: { file: "brand-maxus-on-dark.png", band: "all", mask: "alpha", ink: "original", optical: 1.4 },
  hongqi: { file: "brand-hongqi-on-dark.png", band: "all", mask: "alpha", ink: "original", optical: 1.32 },
};

/** Sain Motors logotype: the company's own vector files (sainmotorsWebPhotos "8. Сайн Моторс үндсэн лого",
 * 2026-10-22). "sain-color" is black SAIN with red MOTORS for light surfaces, "sain-on-dark" white and red,
 * "sain-white" all white. They replace earlier PNGs whose MOTORS line and ® mark did not match the original. */
const SAIN = {
  "sain-color": "sain-color.svg",
  "sain-white": "sain-white.svg",
  "sain-on-dark": "sain-on-dark.svg",
};
/** The SVGs sit on a 3850-unit square artboard; render them large enough to trim and downscale cleanly. */
const SAIN_DENSITY = 300;
/** Sain Motors' teaser for the empty twelfth brand cell: the bar and "COMING SOON" cropped from the user's graphic
 * The "ТУН УДАХГҮЙ" line is rendered as page text. */
const MARKS = { "coming-soon": "coming-soon.png" };

async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
}

async function averageColor(pipeline) {
  const { dominant } = await pipeline.clone().stats();
  const hex = (n) => n.toString(16).padStart(2, "0");
  return `#${hex(dominant.r)}${hex(dominant.g)}${hex(dominant.b)}`;
}

async function buildPhoto(key, { file, crop, area }) {
  let base = sharp(path.join(SRC, "photos", file)).rotate();
  const meta = await base.metadata();
  if (area) {
    const [x, y, w, h] = area;
    crop = {
      left: Math.round(x * meta.width),
      top: Math.round(y * meta.height),
      width: Math.min(Math.round(w * meta.width), meta.width - Math.round(x * meta.width)),
      height: Math.min(Math.round(h * meta.height), meta.height - Math.round(y * meta.height)),
    };
  }
  if (crop) base = base.extract(crop);
  const width = crop ? crop.width : meta.width;
  const height = crop ? crop.height : meta.height;
  const top = WIDTHS[WIDTHS.length - 1];
  const widths = WIDTHS.filter((w) => w < width).concat(width > top ? [] : [width]);
  const srcset = [];
  for (const w of [...new Set(widths)]) {
    const name = `${key}-${w}.webp`;
    await base.clone().resize({ width: w }).webp({ quality: 72, effort: 5 }).toFile(path.join(OUT, name));
    srcset.push([w, `/media/${name}`]);
  }
  return { width, height, color: await averageColor(base), srcset };
}

/** Split an alpha mask into horizontal ink bands separated by empty rows. */
function findBands(mask, w, h, gapRatio = 0.03) {
  const rows = new Array(h).fill(false);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (mask[y * w + x] > 40) {
        rows[y] = true;
        break;
      }
    }
  }
  const minGap = Math.max(3, Math.round(h * gapRatio));
  const bands = [];
  let start = -1;
  let gap = 0;
  for (let y = 0; y < h; y++) {
    if (rows[y]) {
      if (start === -1) start = y;
      gap = 0;
    } else if (start !== -1) {
      gap++;
      if (gap >= minGap) {
        bands.push([start, y - gap]);
        start = -1;
        gap = 0;
      }
    }
  }
  if (start !== -1) bands.push([start, h - 1 - gap]);
  return bands;
}

async function buildLogo(slug, { file, band, mask, ink: inkMode, gap, area, optical = 1 }) {
  const input = path.join(SRC, "logos", file);
  const isSvg = file.endsWith(".svg");
  // Rasterise SVGs at ~2400 px wide whatever their canvas size.
  const svgDensity = isSvg ? Math.min(7200, (72 * 2400) / (await sharp(input).metadata()).width) : undefined;
  const raw = sharp(input, isSvg ? { density: svgDensity } : {})
    .resize({ width: 2400, withoutEnlargement: !isSvg })
    .ensureAlpha();
  const { data, info } = await raw.raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const m = Buffer.alloc(w * h);
  for (let i = 0; i < w * h; i++) {
    const r = data[i * 4];
    const g = data[i * 4 + 1];
    const b = data[i * 4 + 2];
    const a = data[i * 4 + 3];
    const x = i % w;
    const y = Math.floor(i / w);
    const inside = !area || (x >= area[0] * w && x < (area[0] + area[2]) * w && y >= area[1] * h && y < (area[1] + area[3]) * h);
    m[i] = inside ? (mask === "luma" ? Math.round(((0.2126 * r + 0.7152 * g + 0.0722 * b) * a) / 255) : a) : 0;
  }
  const bands = findBands(m, w, h, gap);
  if (!bands.length) throw new Error(`No ink found in ${file}`);
  if (typeof band === "number" && !bands[band]) throw new Error(`${file}: band ${band} not found (${bands.length} bands)`);
  const [top, bottom] =
    typeof band === "number"
      ? bands[band]
      : band === "first"
        ? bands[0]
        : band === "last"
          ? bands[bands.length - 1]
          : [bands[0][0], bands[bands.length - 1][1]];

  let minX = w;
  let maxX = 0;
  for (let y = top; y <= bottom; y++) {
    for (let x = 0; x < w; x++) {
      if (m[y * w + x] > 40) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
      }
    }
  }
  const cw = maxX - minX + 1;
  const ch = bottom - top + 1;
  const out = Buffer.alloc(cw * ch * 4);
  let ink = 0;
  const sum = [0, 0, 0];
  for (let y = 0; y < ch; y++) {
    for (let x = 0; x < cw; x++) {
      const i = (y + top) * w + (x + minX);
      const a = m[i];
      const o = (y * cw + x) * 4;
      const rgb = [data[i * 4], data[i * 4 + 1], data[i * 4 + 2]];
      out[o] = rgb[0];
      out[o + 1] = rgb[1];
      out[o + 2] = rgb[2];
      out[o + 3] = a;
      ink += a / 255;
      for (let c = 0; c < 3; c++) sum[c] += (rgb[c] * a) / 255;
    }
  }
  const density = ink / (cw * ch);
  const color = "#" + sum.map((v) => Math.round(v / ink).toString(16).padStart(2, "0")).join("");
  // ~4x the largest display size; keeps files small without visible softening.
  const targetH = Math.min(ch, Math.round(Math.min(160, (640 * ch) / cw)));
  const name = `brand-${slug}.png`;
  const meta = await sharp(out, { raw: { width: cw, height: ch, channels: 4 } })
    .resize({ height: targetH })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, name));
  return { src: `/media/${name}`, width: meta.width, height: meta.height, density: +density.toFixed(3), optical, color, ink: inkMode };
}

async function buildSainLogo(key, file) {
  const name = `${key}.png`;
  const meta = await sharp(path.join(SRC, "logos", file), { density: SAIN_DENSITY })
    .trim()
    .resize({ height: 120 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, name));
  return { src: `/media/${name}`, width: meta.width, height: meta.height };
}

async function buildSocialImage() {
  const W = 1200;
  const H = 630;
  const logo = await sharp(path.join(SRC, "logos", "sain-on-dark.svg"), { density: SAIN_DENSITY }).trim().resize({ width: 300 }).toBuffer();
  const photo = await sharp(path.join(SRC, "photos", "showroom-6.webp"))
    .extract({ left: 560, top: 380, width: 2000, height: 1050 })
    .resize(W, H, { fit: "cover" })
    .toBuffer();
  const shade = Buffer.from(
    `<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/></svg>`,
  );
  await sharp(photo)
    .composite([{ input: shade }, { input: logo, left: 56, top: H - 56 - 88 }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(OUT, "social-default.jpg"));
  return { src: "/media/social-default.jpg", width: W, height: H };
}

async function buildIcons() {
  // The supplied mark is the white logo on a red square; crop in so the
  // wordmark stays legible at favicon sizes.
  const mark = sharp(path.join(SRC, "logos", "sain-mark.png")).extract({ left: 80, top: 78, width: 290, height: 290 });
  const appDir = path.join(ROOT, "src", "app");
  await mark.clone().resize(512, 512).png().toFile(path.join(appDir, "icon.png"));
  await mark.clone().resize(180, 180).png().toFile(path.join(appDir, "apple-icon.png"));
}

await fs.rm(OUT, { recursive: true, force: true });
await ensureDir(OUT);
await ensureDir(path.dirname(MANIFEST));

const manifest = { photos: {}, logos: {}, logosOnDark: {}, sain: {}, marks: {}, social: null };
for (const [key, def] of Object.entries(PHOTOS)) manifest.photos[key] = await buildPhoto(key, def);
for (const [slug, def] of Object.entries(LOGOS)) manifest.logos[slug] = await buildLogo(slug, def);
for (const [slug, def] of Object.entries(DARK_LOGOS)) manifest.logosOnDark[slug] = await buildLogo(`${slug}-on-dark`, def);
for (const [key, file] of Object.entries(SAIN)) manifest.sain[key] = await buildSainLogo(key, file);
for (const [key, file] of Object.entries(MARKS)) manifest.marks[key] = await buildSainLogo(key, file);
manifest.social = await buildSocialImage();
await buildIcons();

await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
const files = await fs.readdir(OUT);
console.log(`media: ${files.length} files, ${Object.keys(manifest.logos).length} brand marks`);
