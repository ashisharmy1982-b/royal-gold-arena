import { mkdir, copyFile, access } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "www");
await mkdir(output, { recursive: true });

const required = [
  "index.html",
  "ff-hill-climb-racing.html",
  "manifest.webmanifest",
  "sw.js"
];
for (const file of required) {
  await access(resolve(root, file));
  await copyFile(resolve(root, file), resolve(output, file));
}
for (const file of ["admin.html"]) {
  try {
    await access(resolve(root, file));
    await copyFile(resolve(root, file), resolve(output, file));
  } catch (_) {}
}
await mkdir(resolve(output, "icons"), { recursive: true });
await copyFile(resolve(root, "icons/royal-arena.svg"), resolve(output, "icons/royal-arena.svg"));
console.log("Prepared Capacitor web assets in www/");
