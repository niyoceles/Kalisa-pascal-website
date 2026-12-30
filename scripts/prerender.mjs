import { readFile, writeFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";

await build({
  build: {
    ssr: "src/App.jsx",
    outDir: "node_modules/.vite/prerender",
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "app.mjs" } },
  },
});
const { default: App } =
  await import("../node_modules/.vite/prerender/app.mjs");
const html = await readFile("dist/index.html", "utf8");
const root = '<div id="root"></div>';
if (!html.includes(root)) throw new Error("Missing React mount point");
const markup = renderToString(createElement(App));
await writeFile(
  "dist/index.html",
  html.replace(root, () => `<div id="root">${markup}</div>`),
);
