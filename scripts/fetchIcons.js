import { readFile, writeFile, mkdir, access, readdir } from "node:fs/promises";
import { resolve, basename } from "node:path";
import { optimize } from "svgo";

const data = JSON.parse(await readFile("src/components/Techstack/techstack.json", "utf8"));

const cacheDirectory = resolve("src/assets/techstack");
const localDirectory = resolve("src/assets/techstack");
const spritePath = resolve("public/techstack.svg");

await mkdir(cacheDirectory, { recursive: true });

const symbols = [];
const symbolIds = new Set();

function addSymbol(id, source) {
    if (symbolIds.has(id)) {
        throw new Error(`Duplicate symbol ID: ${id}`);
    }

    const result = optimize(source, {
        plugins: [
            {
                name: "preset-default",
                params: {
                    overrides: {
                        cleanupIds: false,
                    },
                },
            },
            {
                name: "prefixIds",
                params: {
                    prefix: id,
                },
            },
            {
                name: "convertToSymbol",
                fn: () => ({
                    element: {
                        enter(node, parentNode) {
                            if (node.name !== "svg" || parentNode.type !== "root") {
                                return;
                            }

                            if (!node.attributes.viewBox) {
                                const width = Number(node.attributes.width);
                                const height = Number(node.attributes.height);

                                if (!width || !height) {
                                    throw new Error(`Missing viewBox: ${id}`);
                                }

                                node.attributes.viewBox = `0 0 ${width} ${height}`;
                            }

                            node.name = "symbol";
                            node.attributes.id = id;

                            delete node.attributes.xmlns;
                            delete node.attributes.width;
                            delete node.attributes.height;
                        },
                    },
                }),
            },
        ],
    });

    symbols.push(result.data);
    symbolIds.add(id);

    console.log(`Added to sprite: ${id}`);
}

// Download and process Iconify icons.
const icons = new Set(
    Object.values(data)
        .flat()
        .filter((item) => !item.custom)
        .map((item) => item.icon),
);

for (const icon of icons) {
    const id = icon.replace(":", "-");
    const filename = `${id}.svg`;
    const destination = resolve(cacheDirectory, filename);

    let exists = false;

    try {
        await access(destination);
        exists = true;
    } catch {
        // Icon has not been downloaded.
    }

    if (!exists) {
        const [prefix, name] = icon.split(":");

        const response = await fetch(`https://api.iconify.design/${prefix}/${name}.svg`);

        if (!response.ok) {
            throw new Error(`Failed to download ${icon}: ${response.status}`);
        }

        await writeFile(destination, await response.text());

        console.log(`Downloaded: ${filename}`);
    } else {
        console.log(`Cached: ${filename}`);
    }

    const source = await readFile(destination, "utf8");

    addSymbol(id, source);
}

// Discover and process all local SVG icons.
const localFiles = (
    await readdir(localDirectory, {
        withFileTypes: true,
    })
)
    .filter((file) => file.isFile() && file.name.endsWith(".svg"))
    .map((file) => file.name)
    .sort();

for (const filename of localFiles) {
    const id = `local-${basename(filename, ".svg")}`;

    const source = await readFile(resolve(localDirectory, filename), "utf8");

    addSymbol(id, source);
}

// Combine all symbols into one SVG.
const sprite = ['<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">', ...symbols, "</svg>"].join("");

await writeFile(spritePath, sprite);

console.log(`\nGenerated ${symbols.length} icons.`);
console.log(`Iconify icons: ${icons.size}`);
console.log(`Local icons: ${localFiles.length}`);
console.log(`Size: ${(Buffer.byteLength(sprite) / 1024).toFixed(2)} KB`);
console.log(`Output: ${spritePath}`);
