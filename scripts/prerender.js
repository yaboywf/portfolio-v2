import { prerender } from "../dist/server/main.js";
import { readFile, writeFile } from "node:fs/promises";

const path = new URL("../dist/client/index.html", import.meta.url);

const template = await readFile(path, "utf8");
const { html, hydrationScript } = await prerender();

if (!template.includes('<div id="app"></div>')) {
    throw new Error("Missing application root in HTML template");
}

const output = template.replace('<div id="app"></div>', () => `<div id="app">${html}</div>`).replace("</head>", () => `${hydrationScript}</head>`);

await writeFile(path, output);

console.log("Portfolio prerendered successfully.");
