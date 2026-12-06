import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, delimiter } from "node:path";

const require = createRequire(import.meta.url);
const sharpRequire = createRequire(require.resolve("vite-imagetools"));

const verify = `
    const sharp = require(${JSON.stringify(sharpRequire.resolve("sharp"))});

    sharp({
        create: {
            width: 1,
            height: 1,
            channels: 3,
            background: "white"
        }
    }).jxl().toBuffer().catch(() => process.exit(1));
`;

function supportsJxl() {
    try {
        execFileSync(process.execPath, ["-e", verify], {
            stdio: "ignore",
        });

        return true;
    } catch {
        return false;
    }
}

if (supportsJxl()) {
    console.log("[sharp] JXL support available.");
    process.exit(0);
}

console.log("[sharp] JXL unavailable. Rebuilding...");

let sharpDir = dirname(sharpRequire.resolve("sharp"));

while (!existsSync(join(sharpDir, "package.json"))) {
    const parent = dirname(sharpDir);

    if (parent === sharpDir) {
        throw new Error("Cannot locate Sharp package.");
    }

    sharpDir = parent;
}

const env = {
    ...process.env,
    SHARP_FORCE_GLOBAL_LIBVIPS: "1",
};

if (process.platform === "darwin") {
    const libarchive = execFileSync("brew", ["--prefix", "libarchive"], { encoding: "utf8" }).trim();

    env.PKG_CONFIG_PATH = [join(libarchive, "lib", "pkgconfig"), process.env.PKG_CONFIG_PATH].filter(Boolean).join(delimiter);
}

const nodeGyp = require.resolve("node-gyp/bin/node-gyp.js");

execFileSync(process.execPath, [nodeGyp, "rebuild", "--directory=src"], {
    cwd: sharpDir,
    env,
    stdio: "inherit",
});

if (!supportsJxl()) {
    throw new Error("Sharp compilation completed without JXL support.");
}

console.log("[sharp] JXL support successfully restored.");
