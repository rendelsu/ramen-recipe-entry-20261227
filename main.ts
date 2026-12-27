import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const entry = `Hard-boil pork bones 6h for milky tonkotsu; season 300ml with 2 Tbsp shoyu tare and black-garlic mayu, add 120g thin noodles (45s), chashu, ajitama, scallions, and torch chashu fat till it crackles.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true, mode: 0o755 });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
