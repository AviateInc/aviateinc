import { spawnSync } from "node:child_process";
import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const result = spawnSync(
    process.execPath,
    [join(root, "node_modules/next/dist/bin/next"), "build"],
    {
        cwd: root,
        stdio: "inherit",
        env: { ...process.env, GITHUB_PAGES: "true" },
    },
);

if (result.error) {
    throw result.error;
}
if (result.status !== 0) {
    process.exit(result.status ?? 1);
}

await writeFile(join(root, "out/.nojekyll"), "");
console.log("GitHub Pages site is ready in out/.");
