// Generuje prostą kwadratową ikonę PNG (bez zależności) jako źródło dla `tauri icon`.
import { deflateSync } from "node:zlib";
import { writeFileSync } from "node:fs";

const SIZE = 512;
// Emerald-600 (#059669) tło, jasny "b" pośrodku jako prosty znak.
const bg = [5, 150, 105, 255];
const fg = [240, 253, 250, 255];

function inGlyph(x, y) {
  // Bardzo prosty znak: pionowa kreska + dwa "brzuszki" przybliżone prostokątami.
  const cx = SIZE / 2;
  const cy = SIZE / 2;
  const stem = Math.abs(x - (cx - 70)) < 22 && Math.abs(y - cy) < 150;
  const bowl =
    (x - (cx + 5)) ** 2 / 95 ** 2 + (y - (cy + 55)) ** 2 / 80 ** 2 < 1 &&
    !((x - (cx + 5)) ** 2 / 55 ** 2 + (y - (cy + 55)) ** 2 / 45 ** 2 < 1);
  return stem || bowl;
}

const raw = Buffer.alloc(SIZE * (1 + SIZE * 4));
for (let y = 0; y < SIZE; y++) {
  const rowStart = y * (1 + SIZE * 4);
  raw[rowStart] = 0; // filtr: none
  for (let x = 0; x < SIZE; x++) {
    const px = fgOrBg(x, y);
    const o = rowStart + 1 + x * 4;
    raw[o] = px[0];
    raw[o + 1] = px[1];
    raw[o + 2] = px[2];
    raw[o + 3] = px[3];
  }
}

function fgOrBg(x, y) {
  return inGlyph(x, y) ? fg : bg;
}

const crcTable = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const body = Buffer.concat([typeBuf, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([len, body, crc]);
}

const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(SIZE, 0);
ihdr.writeUInt32BE(SIZE, 4);
ihdr[8] = 8; // bit depth
ihdr[9] = 6; // color type RGBA
const png = Buffer.concat([
  sig,
  chunk("IHDR", ihdr),
  chunk("IDAT", deflateSync(raw)),
  chunk("IEND", Buffer.alloc(0)),
]);

writeFileSync(new URL("../app-icon.png", import.meta.url), png);
console.log("app-icon.png zapisany (512x512).");
