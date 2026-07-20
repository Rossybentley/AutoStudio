const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

// Directories to scan (relative to repo root)
const srcDirs = ["src/assets/images", "src/assets/images/cars"];

const widths = [480, 768, 1200];

async function processFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const dir = path.dirname(filePath);
  const name = path.basename(filePath, ext);

  for (const w of widths) {
    const outName = `${name}-${w}w${ext}`;
    const outPath = path.join(dir, outName);

    // Skip if exists
    if (fs.existsSync(outPath)) {
      console.log(`Skipping existing ${outPath}`);
      continue;
    }

    try {
      await sharp(filePath).resize({ width: w }).toFile(outPath);
      console.log(`Wrote ${outPath}`);
    } catch (err) {
      console.error(`Error processing ${filePath} -> ${outPath}:`, err.message);
    }
  }
}

async function main() {
  for (const dir of srcDirs) {
    const absDir = path.resolve(dir);
    if (!fs.existsSync(absDir)) continue;

    const files = fs
      .readdirSync(absDir)
      .filter((f) => /\.(png|jpe?g)$/i.test(f));

    for (const f of files) {
      await processFile(path.join(absDir, f));
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
