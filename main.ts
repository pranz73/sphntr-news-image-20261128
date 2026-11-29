// The Daily Globe — 28 November 2026 (make.fun news-image-20261128).
// Copies the pre-rendered newspaper image shipped in this repository
// to the grader's output directory. Deterministic: the same bytes every run.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUT, { recursive: true });

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const target = join(OUT, "entry.png");

copyFileSync(source, target);
const bytes = statSync(target).size;
console.log("wrote " + target + " (" + bytes + " bytes)");
