import { copyFileSync, mkdirSync } from "node:fs";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const source = new URL("./entry.png", import.meta.url);
copyFileSync(source, `${out}/entry.png`);
