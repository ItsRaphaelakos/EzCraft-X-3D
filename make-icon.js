const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const pngToIcoModule = require("png-to-ico");
const pngToIco = pngToIcoModule.default || pngToIcoModule;

async function main() {
  const input = path.join(__dirname, "assets", "icon.png");
  const tempDir = path.join(__dirname, "assets", "ico-temp");

  fs.rmSync(tempDir, { recursive: true, force: true });
  fs.mkdirSync(tempDir, { recursive: true });

  const sizes = [256, 128, 64, 48, 32, 16];
  const pngs = [];

  for (const size of sizes) {
    const out = path.join(tempDir, `icon-${size}.png`);
    await sharp(input)
      .resize(size, size, {
        fit: "contain",
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png()
      .toFile(out);

    pngs.push(out);
  }

  const ico = await pngToIco(pngs);
  fs.writeFileSync(path.join(__dirname, "assets", "icon.ico"), ico);

  fs.rmSync(tempDir, { recursive: true, force: true });

  console.log("Created assets/icon.ico with 256x256, 128x128, 64x64, 48x48, 32x32, 16x16");
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});