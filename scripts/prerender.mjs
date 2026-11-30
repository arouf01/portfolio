// Writes the rendered home page into dist/index.html so crawlers that do not
// run JavaScript still receive the text. The browser re-renders it on load.
import { readFile, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
const html = await readFile(file, "utf8");
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error("prerender: root element not found");

const body = render();
if (!body.includes("<h1")) throw new Error("prerender: page rendered without a heading");

await writeFile(file, html.replace(marker, () => `<div id="root">${body}</div>`));
console.log(`prerender: wrote ${body.length} characters into dist/index.html`);
