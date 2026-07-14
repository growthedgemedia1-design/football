import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const css = fs.readFileSync(path.resolve(__dirname, "dist/styles.css"), "utf8");
const js = fs.readFileSync(path.resolve(__dirname, "dist/bundle.js"), "utf8");

const html = `<title>Nourish — Diet Plan Preview</title>
<style>
:root {
  --font-geist-sans: "Geist", "Geist Fallback", ui-sans-serif, system-ui, sans-serif;
  --font-geist-mono: "Geist Mono", "Geist Mono Fallback", ui-monospace, monospace;
  --font-fraunces: "Fraunces", "Fraunces Fallback", ui-serif, Georgia, serif;
}
html, body { margin: 0; padding: 0; }
${css}
</style>
<div id="root"></div>
<script>${js}</script>
`;

fs.writeFileSync(path.resolve(__dirname, "dist/preview.html"), html);
console.log("HTML written, size:", (html.length / 1024 / 1024).toFixed(2), "MB");
