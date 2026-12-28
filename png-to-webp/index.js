const path = require('path');
const fs = require('fs');

const startedAt = Date.now();

const quality = /^\d+$/.test(process.argv[2]) ? parseInt(process.argv[2], 10) : 75;
const smQuality = 30;
const concurrencyArgIdx = process.argv.findIndex(a => a === '--concurrency' || a === '-c');
const concurrencyArg =
  concurrencyArgIdx !== -1 ? parseInt(process.argv[concurrencyArgIdx + 1] ?? '', 10) : undefined;
const concurrency = Math.max(1, Math.min(10, concurrencyArg || 1));
const inputDir = path.join(process.cwd(), 'input');
const outputDir = path.join(process.cwd(), 'output');

console.log(`Scanning directory: ${inputDir} for PNG/JPG files...`);

if (!fs.existsSync(inputDir)) {
  console.error(`Input directory not found: ${inputDir}`);
  process.exit(1);
}

fs.mkdirSync(outputDir, { recursive: true });

const imageFiles = fs
  .readdirSync(inputDir)
  .filter(file => /\.(png|jpe?g)$/i.test(file));

if (imageFiles.length === 0) {
  console.log('No .png/.jpg files found to convert.');
  process.exit(0);
}

console.log(
  `Found ${imageFiles.length} image(s). Converting with quality ${quality} and ${smQuality} for -sm (concurrency ${concurrency})...\n`,
);

let completed = 0;
let errors = 0;

let nextIndex = 0;

async function worker() {
  while (true) {
    const i = nextIndex++;
    if (i >= imageFiles.length) return;

    const file = imageFiles[i];
    const inputFile = path.join(inputDir, file);
    const outputBase = path.join(outputDir, path.parse(file).name);

    try {
      await Bun.file(inputFile).image().webp({ quality }).write(`${outputBase}.webp`);
      await Bun.file(inputFile).image().webp({ quality: smQuality }).write(`${outputBase}-sm.webp`);
      console.log(`✅ Converted ${file} -> ${path.basename(outputBase)}.webp, -sm.webp`);
      completed++;
    } catch (err) {
      console.error(`❌ Error converting ${file}:`, err);
      errors++;
    }
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, imageFiles.length) }, () => worker()));

console.log(`\n🎉 Done! ${completed} successful conversion(s). Errors: ${errors}`);
const elapsedMs = Date.now() - startedAt;
console.log(`⏱️ Elapsed time: ${elapsedMs}ms (${(elapsedMs / 1000).toFixed(2)}s)`);
if (errors > 0) process.exit(1);
