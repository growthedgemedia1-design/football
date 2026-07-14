import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

const cssPath = path.resolve(root, ".next/static/chunks/2d47ueqvwkcz9.css");
let css = fs.readFileSync(cssPath, "utf8");

const mediaDir = path.resolve(root, ".next/static/media");
const urlPattern = /url\(\.\.\/media\/([^)]+)\)/g;

css = css.replace(urlPattern, (match, filename) => {
  const filePath = path.join(mediaDir, filename);
  if (!fs.existsSync(filePath)) return match;
  const ext = path.extname(filename).slice(1);
  const mime = ext === "woff2" ? "font/woff2" : `font/${ext}`;
  const data = fs.readFileSync(filePath).toString("base64");
  return `url(data:${mime};base64,${data})`;
});

fs.writeFileSync(path.resolve(__dirname, "dist/styles.css"), css);
console.log("CSS written, size:", (css.length / 1024).toFixed(1), "KB");
