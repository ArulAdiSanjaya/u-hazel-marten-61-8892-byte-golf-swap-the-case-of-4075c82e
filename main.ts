import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const inputName = readdirSync("/input")[0];
const bytes = readFileSync("/input/" + inputName);

const swapped = bytes.map((byte) => {
  if (65 <= byte && byte <= 90) {
    return byte + 32;
  }

  if (97 <= byte && byte <= 122) {
    return byte - 32;
  }
  return byte;
});

writeFileSync("/output/" + inputName.replace(/\.in$/, ".out"), swapped);
