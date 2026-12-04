// Starts a shell command in the background: detached from cc-pace, and without a window.
//
// A detached shell has no console, so on Windows the console program it runs gets a window of its
// own, which `windowsHide` - applied to the shell only - leaves visible. This file is run instead by a
// detached node with no console, which runs the command and waits for it; the console Windows then
// creates for the command honours `windowsHide`.

import { spawn, spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = fileURLToPath(import.meta.url);

/** Fire and forget: the render never waits for the command, and the command outlives cc-pace. */
export function launchHidden(command) {
    const child = spawn(process.execPath, [HERE, command], { detached: true, stdio: "ignore", windowsHide: true });
    child.on("error", () => {});
    child.unref();
}

if (process.argv[1] && resolve(process.argv[1]) === HERE && process.argv[2]) {
    spawnSync(process.argv[2], { shell: true, stdio: "ignore", windowsHide: true });
}
