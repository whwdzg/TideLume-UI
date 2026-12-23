import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const dir = resolve(process.argv[2] ?? "packages/web/dist");
let changed = 0;
function walk(path) {
  for (const entry of readdirSync(path)) {
    const full = join(path, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (full.endsWith(".d.ts")) {
      const source = readFileSync(full, "utf8");
      const cleaned = source.replace(/^import\s+["'][^"']+\.css["'];?\r?\n?/gm, "");
      if (cleaned !== source) {
        writeFileSync(full, cleaned);
        changed += 1;
      }
    }
  }
}
walk(dir);
console.log(`Stripped CSS side-effect imports from ${changed} declaration file(s).`);
