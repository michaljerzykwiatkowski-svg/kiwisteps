// Builds the source images that `npm run assets` turns into every iOS/Android icon and splash.
// Input: assets/kiwi-bird-source.png (white kiwi on transparent). Output: assets/icon-*.png, splash*.png
const path = require('path');
const sharp = require(require.resolve('sharp', { paths: [require.resolve('@capacitor/assets')] }));

const GREEN = '#094b3e';
const dir = path.join(__dirname, '..', 'assets');
const bird = path.join(dir, 'kiwi-bird-source.png');

async function birdAt(width) {
  // Crop to the solid bird only: the source has a few faint stray pixels below it.
  const { data, info } = await sharp(bird).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const opaque = (x, y) => data[(y * W + x) * 4 + 3] > 200;
  const rows = new Array(H).fill(0), cols = new Array(W).fill(0);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (opaque(x, y)) { rows[y]++; cols[x]++; }
  const MIN = 4; // a row/column needs a few solid pixels to count as bird, not a stray speck
  const x0 = cols.findIndex((c) => c >= MIN), x1 = W - 1 - [...cols].reverse().findIndex((c) => c >= MIN);
  const y0 = rows.findIndex((c) => c >= MIN), y1 = H - 1 - [...rows].reverse().findIndex((c) => c >= MIN);
  const solid = Buffer.from(data);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4 + 3;
      if (solid[i] < 60 || x < x0 || x > x1 || y < y0 || y > y1) solid[i] = 0;
    }
  return sharp(solid, { raw: info })
    .extract({ left: x0, top: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 })
    .resize({ width, fit: 'inside' })
    .png()
    .toBuffer();
}

async function canvas(size, bg, birdWidth, out) {
  const b = await birdAt(birdWidth);
  await sharp({ create: { width: size, height: size, channels: 4, background: bg } })
    .composite([{ input: b, gravity: 'center' }])
    .png()
    .toFile(path.join(dir, out));
  console.log('wrote', out);
}

(async () => {
  const clear = { r: 0, g: 0, b: 0, alpha: 0 };
  await canvas(1024, GREEN, 660, 'icon-only.png'); // iOS + legacy Android
  await canvas(1024, clear, 560, 'icon-foreground.png'); // Android adaptive (inside 66% safe zone)
  await sharp({ create: { width: 1024, height: 1024, channels: 4, background: GREEN } }).png().toFile(path.join(dir, 'icon-background.png'));
  await canvas(2732, GREEN, 640, 'splash.png');
  await canvas(2732, GREEN, 640, 'splash-dark.png');
})();
