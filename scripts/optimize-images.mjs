#!/usr/bin/env node
/**
 * Turns original photos into the web-ready AVIF + WebP files the site expects.
 *
 *   images-src/<folder>/<name>.jpg  ->  public/images/<folder>/<name>-<width>.avif and .webp
 *
 * Usage:  npm run images            (reads images-src, writes public/images)
 *         npm run images -- <sourceDir> <outputDir>
 *
 * For each photo it prints a snippet to paste into src/data/images.ts (editorial slots),
 * src/data/categories.ts (category photos) or src/data/products.ts (product photos).
 * Name files in descriptive kebab-case, e.g. hero-vagmi-jewellery.jpg.
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const WIDTHS = [480, 768, 1080, 1600, 2048];
const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"]);
const [sourceDir = "images-src", outputDir = "public/images"] = process.argv.slice(2);

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(fullPath);
    else if (IMAGE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) yield fullPath;
  }
}

async function optimise(file) {
  const relativeDir = path.relative(sourceDir, path.dirname(file));
  const name = path.basename(file, path.extname(file));
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name)) {
    console.warn(`! "${name}" is not descriptive kebab-case (e.g. hero-vagmi-jewellery). Rename it for clean URLs.`);
  }

  const meta = await sharp(file).metadata();
  // EXIF orientations 5-8 are rotated by 90 degrees, so width and height swap.
  const rotated = (meta.orientation ?? 1) >= 5;
  const width = rotated ? meta.height : meta.width;
  const height = rotated ? meta.width : meta.height;
  const widths = WIDTHS.filter((candidate) => candidate <= width);
  // Add the full source width only when it is meaningfully larger than the biggest standard size.
  const largest = Math.min(width, WIDTHS.at(-1));
  if (!widths.length || largest > widths.at(-1) * 1.15) widths.push(largest);

  const targetDir = path.join(outputDir, relativeDir);
  await mkdir(targetDir, { recursive: true });

  for (const w of widths) {
    const resized = () => sharp(file).rotate().resize({ width: w, withoutEnlargement: true });
    await resized().avif({ quality: 55, effort: 4 }).toFile(path.join(targetDir, `${name}-${w}.avif`));
    await resized().webp({ quality: 78, effort: 5 }).toFile(path.join(targetDir, `${name}-${w}.webp`));
  }

  const publicBase = `/${path.posix.join(...path.relative("public", targetDir).split(path.sep), name)}`;
  console.log(`\n${file}`);
  console.log(
    `{ base: "${publicBase}", widths: [${widths.join(", ")}], width: ${width}, height: ${height}, alt: "TODO: describe the photo" }`,
  );
}

try {
  let count = 0;
  for await (const file of walk(sourceDir)) {
    await optimise(file);
    count += 1;
  }
  console.log(count ? `\nDone: ${count} image(s) optimised into ${outputDir}.` : `No images found in ${sourceDir}.`);
} catch (error) {
  if (error?.code === "ENOENT") {
    console.error(`Source folder "${sourceDir}" does not exist. Create it and add your original photos.`);
  } else {
    console.error(error);
  }
  process.exitCode = 1;
}
