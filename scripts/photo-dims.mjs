/**
 * Vypíše rozměry všech fotek v public/fotky/ rovnou ve tvaru pro lib/site.ts.
 * Spuštění: node scripts/photo-dims.mjs
 */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = 'public/fotky';

/** Přečte rozměry z hlaviček JPEG/PNG bez závislostí. */
function dims(buf) {
  if (buf[0] === 0x89 && buf[1] === 0x50) {
    return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
  }
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    }
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

for (const file of readdirSync(dir).filter((f) => /\.(jpe?g|png)$/i.test(f))) {
  const d = dims(readFileSync(join(dir, file)));
  if (!d) { console.error(`nelze přečíst: ${file}`); continue; }
  console.log(`  {
    src: '/fotky/${file}',
    alt: '',
    caption: '',
    group: '',
    w: ${d.w},
    h: ${d.h},
  },`);
}
