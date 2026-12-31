import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const fileName = readdirSync("/input")[0];
const data = readFileSync("/input/" + fileName);

const result = data.map((byte) => {
  if (byte >= 65 && byte <= 90) {
    return byte + 32;
  }
  if (byte >= 97 && byte <= 122) {
    return byte - 32;
  }
  return byte;
});

writeFileSync("/output/" + fileName.replace(/\.in$/, ".out"), result);
