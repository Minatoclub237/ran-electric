import sharp from 'sharp';

const DL = 'C:/Users/DELL i7 Gaming/Downloads/';
const A = DL + 'Capture d’écran 2026-07-10 054001.png'; // ABB, hager, MICHAUD, SEPTAM (has heading on top)
const B = DL + 'Capture d’écran 2026-07-10 054043.png'; // SEPTAM, Schneider, ABB, hager
const C = DL + 'Capture d’écran 2026-07-10 054119.png'; // EIFFAGE, SOVEC, Vincentz

// { src, left, top, width, height, out }
const jobs = [
  // Image A (1476x142) — skip top 30px to drop the "Nos partenaires" heading
  { src: A, left: 369,  top: 30, width: 369, height: 112, out: 'hager' },
  { src: A, left: 738,  top: 30, width: 369, height: 112, out: 'michaud' },
  // Image B (1492x140)
  { src: B, left: 0,    top: 6,  width: 373, height: 128, out: 'septam' },
  { src: B, left: 373,  top: 6,  width: 373, height: 128, out: 'schneider' },
  { src: B, left: 746,  top: 6,  width: 373, height: 128, out: 'abb' },
  // Image C (1536x170)
  { src: C, left: 0,    top: 6,  width: 512, height: 158, out: 'eiffage' },
  { src: C, left: 512,  top: 6,  width: 512, height: 158, out: 'sovec' },
  { src: C, left: 1024, top: 6,  width: 512, height: 158, out: 'vincentz' },
];

for (const j of jobs) {
  const outPath = `public/logos/${j.out}.png`;
  const meta = await sharp(j.src)
    .extract({ left: j.left, top: j.top, width: j.width, height: j.height })
    .trim({ threshold: 18 })
    .png()
    .toFile(outPath);
  console.log(`${j.out}.png  ${meta.width}x${meta.height}  ${(meta.size/1024).toFixed(1)}KB`);
}
