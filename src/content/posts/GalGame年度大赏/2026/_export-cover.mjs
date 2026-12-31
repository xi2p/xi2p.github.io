import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

// cover.svg is the editable source. This script only rasterizes that source.
const source = await readFile(new URL("./cover.svg", import.meta.url));
const output = fileURLToPath(new URL("./cover.webp", import.meta.url));
await sharp(source, { density: 144 })
	.resize(1920, 1080)
	.webp({ quality: 92, effort: 6, smartSubsample: true })
	.toFile(output);
console.log("Exported cover.svg → cover.webp (1920 × 1080)");
