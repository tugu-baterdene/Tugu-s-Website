import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { deflateSync } from "node:zlib";

const width = 1600;
const height = 1000;
const pixels = new Uint8Array(width * height * 4);

function mix(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function setPixel(x, y, color) {
  if (x < 0 || y < 0 || x >= width || y >= height) return;
  const index = (y * width + x) * 4;
  const alpha = color[3] / 255;
  pixels[index] = mix(pixels[index], color[0], alpha);
  pixels[index + 1] = mix(pixels[index + 1], color[1], alpha);
  pixels[index + 2] = mix(pixels[index + 2], color[2], alpha);
  pixels[index + 3] = 255;
}

function fillRect(x, y, w, h, color) {
  for (let row = y; row < y + h; row += 1) {
    for (let col = x; col < x + w; col += 1) {
      setPixel(col, row, color);
    }
  }
}

function fillRoundedRect(x, y, w, h, radius, color) {
  const right = x + w - 1;
  const bottom = y + h - 1;
  for (let row = y; row <= bottom; row += 1) {
    for (let col = x; col <= right; col += 1) {
      const dx = col < x + radius ? x + radius - col : col > right - radius ? col - (right - radius) : 0;
      const dy = row < y + radius ? y + radius - row : row > bottom - radius ? row - (bottom - radius) : 0;
      if (dx * dx + dy * dy <= radius * radius) {
        setPixel(col, row, color);
      }
    }
  }
}

function line(x1, y1, x2, y2, color) {
  const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    setPixel(Math.round(mix(x1, x2, t)), Math.round(mix(y1, y2, t)), color);
  }
}

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const tx = x / width;
    const ty = y / height;
    const glow = Math.max(0, 1 - Math.hypot(tx - 0.78, ty - 0.26) * 1.7);
    const index = (y * width + x) * 4;
    pixels[index] = mix(mix(18, 35, tx), 196, glow * 0.4);
    pixels[index + 1] = mix(mix(27, 58, ty), 139, glow * 0.35);
    pixels[index + 2] = mix(mix(36, 70, tx), 88, glow * 0.2);
    pixels[index + 3] = 255;
  }
}

for (let i = -420; i < width; i += 95) {
  line(i, height, i + 620, 0, [255, 255, 255, 20]);
}

fillRoundedRect(840, 145, 520, 350, 28, [255, 255, 255, 42]);
fillRoundedRect(880, 205, 440, 42, 12, [255, 255, 255, 90]);
fillRoundedRect(880, 275, 160, 32, 12, [123, 184, 167, 150]);
fillRoundedRect(1060, 275, 250, 32, 12, [255, 255, 255, 72]);
fillRoundedRect(880, 340, 430, 96, 18, [24, 33, 47, 130]);

fillRoundedRect(970, 515, 440, 270, 24, [255, 255, 255, 36]);
fillRoundedRect(1018, 565, 150, 34, 10, [232, 152, 107, 140]);
fillRoundedRect(1018, 626, 332, 28, 10, [255, 255, 255, 70]);
fillRoundedRect(1018, 680, 255, 28, 10, [255, 255, 255, 58]);
fillRoundedRect(1018, 730, 190, 28, 10, [123, 184, 167, 120]);

fillRoundedRect(655, 610, 265, 210, 22, [184, 91, 116, 90]);
for (let row = 648; row < 780; row += 22) {
  fillRoundedRect(695, row, 176 + ((row / 22) % 3) * 24, 8, 4, [255, 255, 255, 85]);
}

fillRoundedRect(1120, 96, 125, 125, 18, [232, 152, 107, 105]);
fillRoundedRect(1295, 415, 92, 92, 16, [123, 184, 167, 110]);
fillRoundedRect(760, 450, 108, 108, 16, [198, 139, 49, 100]);

const raw = Buffer.alloc((width * 4 + 1) * height);
for (let y = 0; y < height; y += 1) {
  raw[y * (width * 4 + 1)] = 0;
  raw.set(pixels.subarray(y * width * 4, (y + 1) * width * 4), y * (width * 4 + 1) + 1);
}

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n += 1) {
  let c = n;
  for (let k = 0; k < 8; k += 1) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buffer) {
  let c = 0xffffffff;
  for (const byte of buffer) {
    c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuffer = Buffer.from(type);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}

const header = Buffer.alloc(13);
header.writeUInt32BE(width, 0);
header.writeUInt32BE(height, 4);
header[8] = 8;
header[9] = 6;
header[10] = 0;
header[11] = 0;
header[12] = 0;

const output = resolve("assets/portfolio-hero.png");
mkdirSync(dirname(output), { recursive: true });
writeFileSync(
  output,
  Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", header),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]),
);

console.log(output);
