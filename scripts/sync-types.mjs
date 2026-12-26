import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const source = path.join(rootDir, "shared", "types", "contracts.ts");
const targets = [
  path.join(rootDir, "server", "src", "types", "contracts.ts"),
  path.join(rootDir, "client", "src", "types", "contracts.ts"),
];

const content = fs.readFileSync(source, "utf8");
const header = `// AUTO-GENERATED from shared/types/contracts.ts — DO NOT EDIT DIRECTLY.\n// Run \`npm run sync:types\` in server/ after modifying shared/types/contracts.ts.\n\n`;

for (const target of targets) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, header + content, "utf8");
  console.log(`[sync-types] Synced -> ${path.relative(rootDir, target)}`);
}
