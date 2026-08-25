import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const sourceImage = 'C:\\Users\\user\\.gemini\\antigravity-ide\\brain\\66bd71b8-6e59-42d2-be6c-b748ec309174\\kaaba_hero_photo_1787572784101.jpg';
const outputDir = path.resolve('public/images');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function processImage() {
  const metadata = await sharp(sourceImage).metadata();
  console.log('Source metadata:', metadata.width, 'x', metadata.height);

  const targetWidth = 1024;
  const targetHeight = 768;

  // AVIF output
  const avifPath = path.join(outputDir, 'hero-kaaba.avif');
  await sharp(sourceImage)
    .resize(targetWidth, targetHeight, { fit: 'cover', position: 'center' })
    .avif({ quality: 60, effort: 6 })
    .toFile(avifPath);

  const avifStats = fs.statSync(avifPath);
  console.log(`AVIF generated: ${(avifStats.size / 1024).toFixed(1)} KB`);

  // WebP output
  const webpPath = path.join(outputDir, 'hero-kaaba.webp');
  await sharp(sourceImage)
    .resize(targetWidth, targetHeight, { fit: 'cover', position: 'center' })
    .webp({ quality: 75, effort: 6 })
    .toFile(webpPath);

  const webpStats = fs.statSync(webpPath);
  console.log(`WebP generated: ${(webpStats.size / 1024).toFixed(1)} KB`);

  // OG JPG output (1200x630)
  const ogPath = path.join(outputDir, 'og-image.jpg');
  await sharp(sourceImage)
    .resize(1200, 630, { fit: 'cover', position: 'center' })
    .jpeg({ quality: 78, progressive: true })
    .toFile(ogPath);

  const ogStats = fs.statSync(ogPath);
  console.log(`OG image generated: ${(ogStats.size / 1024).toFixed(1)} KB`);
}

processImage().catch(console.error);
