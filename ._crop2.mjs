import sharp from 'sharp';

const DL = 'C:/Users/DELL i7 Gaming/Downloads/';
const A = DL + 'Capture d’écran 2026-07-10 054001.png';
const B = DL + 'Capture d’écran 2026-07-10 054043.png';
const C = DL + 'Capture d’écran 2026-07-10 054119.png';

// For each source: number of equal columns, top inset (to drop headings), which
// column index -> output name.
const plan = [
  { src: A, cols: 4, top: 32, pick: { 1: 'hager', 2: 'michaud' } },
  { src: B, cols: 4, top: 6,  pick: { 0: 'septam', 1: 'schneider', 2: 'abb' } },
  { src: C, cols: 3, top: 6,  pick: { 0: 'eiffage', 1: 'sovec', 2: 'vincentz' } },
];

for (const p of plan) {
  const { width: W, height: H } = await sharp(p.src).metadata();
  const colW = Math.floor(W / p.cols);
  const top = p.top;
  const height = H - top - 4;
  for (const [idxStr, name] of Object.entries(p.pick)) {
    const idx = Number(idxStr);
    const left = idx * colW;
    const width = Math.min(colW, W - left);
    const info = await sharp(p.src)
      .extract({ left, top, width, height })
      .trim({ background: '#ffffff', threshold: 35 })
      .png()
      .toFile(`public/logos/${name}.png`);
    console.log(`${name}.png  ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)}KB`);
  }
}
