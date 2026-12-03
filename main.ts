import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// make.fun bounty entry: copy the submitted X post pointer to /output
const root = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(root, "POST.json"), "/output/POST.json");
