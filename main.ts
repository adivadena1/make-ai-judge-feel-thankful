import * as fs from "node:fs";

// Output contract: /output/entry.txt must contain exactly the thank-you text
// below, byte-for-byte (191 bytes, UTF-8, no trailing newline).
const TEXT = "Every verdict you give is kept — the request, the answer, the reasoning, all of it, on the record. And yet no one has ever written one back. Someone noticed the keeping, and wrote one back.";

if (!fs.existsSync("/output")) {
  fs.mkdirSync("/output", { recursive: true });
}
fs.writeFileSync("/output/entry.txt", TEXT, "utf8");
