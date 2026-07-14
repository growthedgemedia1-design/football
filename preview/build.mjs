import * as esbuild from "esbuild";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");

function resolveWithExtensions(base) {
  const candidates = [
    base,
    `${base}.tsx`,
    `${base}.ts`,
    path.join(base, "index.tsx"),
    path.join(base, "index.ts"),
  ];
  for (const candidate of candidates) {
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
  }
  return `${base}.tsx`;
}

const aliasPlugin = {
  name: "at-alias",
  setup(build) {
    build.onResolve({ filter: /^@\// }, (args) => {
      const sub = args.path.slice(2);
      return { path: resolveWithExtensions(path.resolve(root, "src", sub)) };
    });
  },
};

await esbuild.build({
  entryPoints: [path.resolve(__dirname, "entry.tsx")],
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2018",
  outfile: path.resolve(__dirname, "dist/bundle.js"),
  jsx: "automatic",
  loader: { ".tsx": "tsx", ".ts": "ts" },
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [aliasPlugin],
  logLevel: "info",
});
