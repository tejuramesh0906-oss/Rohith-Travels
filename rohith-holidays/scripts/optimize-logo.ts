#!/usr/bin/env node
// Script to optimize logo for web use
// Run with: npx tsx scripts/optimize-logo.ts

import * as fs from 'fs';
import * as path from 'path';
import sharp from 'sharp';

async function optimizeLogo() {
  const inputDir = path.join(process.cwd(), 'Images');
  const outputDir = path.join(process.cwd(), 'public');

  // Find logo file
  let logoFile: string | undefined;
  let inputPath: string;

  if (fs.existsSync(inputDir)) {
    const files = fs.readdirSync(inputDir);
    logoFile = files.find(f =>
      f.toLowerCase().includes('logo') ||
      f.toLowerCase().includes('whatsapp')
    );
    if (logoFile) {
      inputPath = path.join(inputDir, logoFile);
    }
  }

  // If no logo found, create a placeholder logo
  if (!logoFile) {
    console.log('No logo file found in Images/ directory. Creating placeholder logo...');
    const placeholderPath = path.join(outputDir, 'placeholder-logo.png');
    await sharp({
      create: {
        width: 500,
        height: 500,
        channels: 4,
        background: { r: 22, g: 163, b: 74, alpha: 1 },
      },
    })
      .png()
      .toFile(placeholderPath);
    inputPath = placeholderPath;
    logoFile = 'placeholder-logo.png';
  } else {
    inputPath = path.join(inputDir, logoFile);
  }

  const outputPath = path.join(outputDir, 'logo.webp');

  console.log(`Processing: ${logoFile}`);

  try {
    await sharp(inputPath)
      .resize(500, 500, {
        fit: 'cover',
        position: 'center',
      })
      .webp({ quality: 85 })
      .toFile(outputPath);

    console.log(`✓ Logo optimized and saved to ${outputPath}`);

    // Also create favicon
    await sharp(inputPath)
      .resize(32, 32, { fit: 'cover' })
      .png()
      .toFile(path.join(outputDir, 'favicon.png'));

    await sharp(inputPath)
      .resize(16, 16, { fit: 'cover' })
      .png()
      .toFile(path.join(outputDir, 'favicon-16.png'));

    console.log('✓ Favicon created');

    // Create placeholder for trips
    await sharp({
      create: {
        width: 800,
        height: 600,
        channels: 3,
        background: { r: 229, g: 236, b: 246 },
      },
    })
      .webp({ quality: 80 })
      .toFile(path.join(outputDir, 'placeholder-trip.webp'));

    console.log('✓ Placeholder image created');

  } catch (error) {
    console.error('Error optimizing logo:', error);
    process.exit(1);
  }
}

optimizeLogo();