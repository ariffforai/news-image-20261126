/**
 * Entry program for news-image-20261126.
 *
 * Writes the pre-rendered front page for Thursday 26 November 2026
 * (entry.png: THE WORLD TODAY, 36 real stories led by the Iranian
 * drone strike in Kuwait and the mined tankers off Oman) to the
 * output directory.
 *
 * Node.js 22, standard library only. No network access, no clock
 * reads, no randomness: the program copies fixed bytes, so two runs
 * always produce byte-identical output. Before writing, it verifies
 * the source file against the known-good SHA-256 of the approved
 * front page, and it verifies the written copy's hash too, so a
 * corrupted or swapped entry.png can never be submitted silently.
 */
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
// SHA-256 of the approved front page (entry.png, 385018 bytes, 1024x1024).
const EXPECTED_SHA256 =
  "78390444a0cf4ceb3cdc8c46ddfedb4b1239d6a825428c8f60f9e2f138d7628b";

function sha256(data: Buffer): string {
  return createHash("sha256").update(data).digest("hex");
}

function die(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "entry.png");

let bytes: Buffer;
try {
  bytes = readFileSync(sourcePath);
} catch {
  die(`cannot read ${sourcePath}`);
}

if (bytes.length > MAX_BYTES) {
  die(`entry.png is ${bytes.length} bytes, over the 1 MiB limit`);
}
// Integrity check: the source must be the approved front page exactly.
if (sha256(bytes) !== EXPECTED_SHA256) {
  die(`entry.png SHA-256 mismatch: expected ${EXPECTED_SHA256}`);
}
if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
  die("entry.png does not start with the PNG signature");
}
if (bytes.length < 33) {
  die("entry.png is too short to hold an IHDR chunk");
}
const ihdrBytes = bytes.readUInt32BE(8);
const ihdrName = bytes.subarray(12, 16).toString("ascii");
if (ihdrName !== "IHDR" || ihdrBytes !== 13) {
  die("first chunk is not a 13-byte IHDR");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  die(`image is ${width}x${height}, expected 1024x1024`);
}
// Whole-image check: the file must end with a complete IEND chunk.
const tailLength = bytes.readUInt32BE(bytes.length - 12);
const tailName = bytes.subarray(bytes.length - 8, bytes.length - 4).toString("ascii");
if (tailName !== "IEND" || tailLength !== 0) {
  die("entry.png does not end with a complete IEND chunk");
}

mkdirSync(outDir, { recursive: true });
copyFileSync(sourcePath, targetPath);

const written = readFileSync(targetPath);
if (!written.equals(bytes)) {
  die("read-back does not match entry.png");
}
if (sha256(written) !== EXPECTED_SHA256) {
  die("written entry.png SHA-256 mismatch");
}
const size = statSync(targetPath).size;
console.log(`wrote ${size} bytes (${width}x${height}) to ${targetPath}`);
console.log("verified: read-back matches, SHA-256 matches, whole PNG, within size limits");
