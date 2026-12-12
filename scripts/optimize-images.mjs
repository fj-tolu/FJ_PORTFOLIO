import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const IMAGE_ROOT = path.resolve('public/assets/image');
const SOURCE_EXTS = new Set(['.jpg', '.jpeg', '.png']);

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(fullPath)));
    } else if (SOURCE_EXTS.has(path.extname(entry.name).toLowerCase())) {
      files.push(fullPath);
    }
  }
  return files;
}

function getTargetConfig(filePath) {
  const normalized = filePath.replace(/\\/g, '/').toLowerCase();
  if (normalized.endsWith('/fj.png')) {
    return { maxDim: 1000, quality: 85, makeSmall: false };
  }
  if (normalized.includes('/carousel/')) {
    return { maxDim: 1200, quality: 82, makeSmall: true, smallDim: 540 };
  }
  return { maxDim: 1400, quality: 82, makeSmall: true, smallDim: 640 };
}

async function optimizeFile(filePath) {
  const dir = path.dirname(filePath);
  const ext = path.extname(filePath);
  const baseName = path.basename(filePath, ext);

  // Skip already-generated small variants if ever re-run
  if (baseName.endsWith('-sm')) return null;

  const { maxDim, quality, makeSmall, smallDim } = getTargetConfig(filePath);
  const inputStat = await fs.stat(filePath);
  const inputBuffer = await fs.readFile(filePath);

  const webpPath = path.join(dir, `${baseName}.webp`);
  const pipeline = sharp(inputBuffer).rotate();

  await pipeline
    .clone()
    .resize({
      width: maxDim,
      height: maxDim,
      fit: 'inside',
      withoutEnlargement: true,
    })
    .webp({ quality, effort: 5 })
    .toFile(webpPath);

  const webpStat = await fs.stat(webpPath);
  let smallBytes = 0;

  if (makeSmall) {
    const smallPath = path.join(dir, `${baseName}-sm.webp`);
    await pipeline
      .clone()
      .resize({
        width: smallDim,
        height: smallDim,
        fit: 'inside',
        withoutEnlargement: true,
      })
      .webp({ quality: Math.max(76, quality - 4), effort: 5 })
      .toFile(smallPath);
    smallBytes = (await fs.stat(smallPath)).size;
  }

  // Remove the uncompressed source file now that .webp succeeded
  await fs.unlink(filePath);

  return {
    file: path.relative(IMAGE_ROOT, filePath),
    beforeKB: inputStat.size / 1024,
    afterKB: webpStat.size / 1024,
    smallKB: smallBytes / 1024,
  };
}

async function main() {
  const files = await walk(IMAGE_ROOT);
  if (files.length === 0) {
    console.log('No uncompressed .jpg/.jpeg/.png files found.');
    return;
  }

  console.log(`Optimizing ${files.length} images to WebP...`);
  let totalBefore = 0;
  let totalAfter = 0;

  for (const file of files) {
    const res = await optimizeFile(file);
    if (!res) continue;
    totalBefore += res.beforeKB;
    totalAfter += res.afterKB + res.smallKB;
    console.log(
      `  ${res.file}: ${res.beforeKB.toFixed(1)} KB -> ${res.afterKB.toFixed(1)} KB` +
        (res.smallKB ? ` (+ ${res.smallKB.toFixed(1)} KB thumb)` : '')
    );
  }

  const savedPct = totalBefore > 0 ? ((1 - totalAfter / totalBefore) * 100).toFixed(1) : '0';
  console.log(
    `\nDone! Total before: ${(totalBefore / 1024).toFixed(2)} MB -> Total after (incl. thumbs): ${(totalAfter / 1024).toFixed(2)} MB (${savedPct}% smaller)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
