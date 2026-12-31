import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + inputName);

const swapped = bytes.map((byte) => {
  if (byte >= 65 && byte <= 90) {
    return byte + 32;
  }
  if (byte >= 97 && byte <= 122) {
    return byte - 32;
  }
  return byte;
});

writeFileSync("/output/" + inputName.replace(/\.in$/, ".out"), swapped);
