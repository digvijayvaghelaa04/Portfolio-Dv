import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { build } from "esbuild";

const ROOT = process.cwd();
const ENTRY = path.join(ROOT, "lambda", "contactHandler.ts");
const OUT_DIR = path.join(ROOT, "lambda", "dist");
const BUNDLE_PATH = path.join(OUT_DIR, "index.js");
const ZIP_PATH = path.join(OUT_DIR, "contact-lambda.zip");

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function createSingleFileZip(entryName, data) {
  const fileNameBuf = Buffer.from(entryName, "utf8");
  const compressed = zlib.deflateRawSync(data, { level: 9 });
  const crc = crc32(data);

  // DOS time/date (fixed reproducible timestamp 2026-01-01 00:00:00)
  const dosTime = 0;
  const dosDate = ((2026 - 1980) << 9) | (1 << 5) | 1;

  const localHeader = Buffer.alloc(30 + fileNameBuf.length);
  localHeader.writeUInt32LE(0x04034b50, 0);
  localHeader.writeUInt16LE(20, 4); // version needed
  localHeader.writeUInt16LE(0, 6); // flags
  localHeader.writeUInt16LE(8, 8); // compression method: deflate
  localHeader.writeUInt16LE(dosTime, 10);
  localHeader.writeUInt16LE(dosDate, 12);
  localHeader.writeUInt32LE(crc, 14);
  localHeader.writeUInt32LE(compressed.length, 18);
  localHeader.writeUInt32LE(data.length, 22);
  localHeader.writeUInt16LE(fileNameBuf.length, 26);
  localHeader.writeUInt16LE(0, 28);
  fileNameBuf.copy(localHeader, 30);

  const centralHeader = Buffer.alloc(46 + fileNameBuf.length);
  centralHeader.writeUInt32LE(0x02014b50, 0);
  centralHeader.writeUInt16LE(0x031e, 4); // created on Unix for file mode compatibility
  centralHeader.writeUInt16LE(20, 6);
  centralHeader.writeUInt16LE(0, 8);
  centralHeader.writeUInt16LE(8, 10);
  centralHeader.writeUInt16LE(dosTime, 12);
  centralHeader.writeUInt16LE(dosDate, 14);
  centralHeader.writeUInt32LE(crc, 16);
  centralHeader.writeUInt32LE(compressed.length, 20);
  centralHeader.writeUInt32LE(data.length, 24);
  centralHeader.writeUInt16LE(fileNameBuf.length, 28);
  centralHeader.writeUInt16LE(0, 30);
  centralHeader.writeUInt16LE(0, 32);
  centralHeader.writeUInt16LE(0, 34);
  centralHeader.writeUInt16LE(0, 36);
  centralHeader.writeUInt32LE((0o100644 << 16) >>> 0, 38); // rw-r--r-- for AWS Lambda Linux
  centralHeader.writeUInt32LE(0, 42);
  fileNameBuf.copy(centralHeader, 46);

  const cdOffset = localHeader.length + compressed.length;
  const endRecord = Buffer.alloc(22);
  endRecord.writeUInt32LE(0x06054b50, 0);
  endRecord.writeUInt16LE(0, 4);
  endRecord.writeUInt16LE(0, 6);
  endRecord.writeUInt16LE(1, 8);
  endRecord.writeUInt16LE(1, 10);
  endRecord.writeUInt32LE(centralHeader.length, 12);
  endRecord.writeUInt32LE(cdOffset, 16);
  endRecord.writeUInt16LE(0, 20);

  return Buffer.concat([localHeader, compressed, centralHeader, endRecord]);
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  await build({
    entryPoints: [ENTRY],
    bundle: true,
    platform: "node",
    target: "node22",
    format: "cjs",
    minify: true,
    sourcemap: false,
    outfile: BUNDLE_PATH,
    logLevel: "warning",
  });

  const bundledData = fs.readFileSync(BUNDLE_PATH);
  const zipData = createSingleFileZip("index.js", bundledData);
  fs.writeFileSync(ZIP_PATH, zipData);

  console.log(
    `Lambda built cleanly (Node.js 22 CJS):\n` +
      `  Bundle: ${path.relative(ROOT, BUNDLE_PATH)} (${(bundledData.length / 1024).toFixed(1)} KB)\n` +
      `  ZIP:    ${path.relative(ROOT, ZIP_PATH)} (${(zipData.length / 1024).toFixed(1)} KB)`
  );
}

main().catch((err) => {
  console.error("Failed to package Lambda:", err);
  process.exit(1);
});
