import { generateSW } from "workbox-build";

const { count, size, warnings } = await generateSW({
    globDirectory: "dist/client",
    swDest: "dist/client/sw.js",

    navigateFallback: null,

    globPatterns: ["**/*.{js,css,html,ico,png,jpg,jpeg,jxl,svg,webp,woff,woff2,ttf}"],

    globIgnores: ["**/webfonts/solid.ttf", "**/webfonts/regular.ttf", "**/webfonts/brands.ttf", "techstack/**/*.svg", "stats.html", "sw.js", "workbox-*.js"],

    cleanupOutdatedCaches: true,
    clientsClaim: true,
    skipWaiting: true,
});

for (const warning of warnings) {
    console.warn(warning);
}

console.log(`Precached ${count} files (${(size / 1024 / 1024).toFixed(2)} MB)`);
