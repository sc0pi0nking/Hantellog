/* Copies the web app assets into www/ so Capacitor can bundle them into the APK. */
const fs = require("fs");
const path = require("path");

const OUT = "www";
const FILES = [
  "index.html",
  "manifest.json",
  "sw.js",
  "icon-192.png",
  "icon-512.png",
  "icon-512-maskable.png"
];

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

for (const f of FILES) {
  if (fs.existsSync(f)) {
    fs.copyFileSync(f, path.join(OUT, f));
    console.log("copied", f);
  } else {
    console.warn("missing (skipped):", f);
  }
}
console.log("Web assets assembled in", OUT + "/");
