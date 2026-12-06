import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "This codebase is one main.ts, one MIT LICENSE, and one README badge all conspiring to produce a single sentence about how great one main.ts is.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), line, "utf8");
