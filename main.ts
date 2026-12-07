// main.ts — hand-in program for Kura, the Walking City.
// Copies game/ and screenshots/ to the output directory and writes
// dossier.json with the kit's buildDossier, byte-stable across runs.
import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function requireDir(name: string): string {
  const path = join(repoRoot, name);
  if (!existsSync(path)) {
    throw new Error(`missing ${name}/ beside main.ts`);
  }
  return path;
}

function copyTree(name: string): number {
  const from = requireDir(name);
  const to = join(outputDir, name);
  cpSync(from, to, { recursive: true });
  return readdirSync(to).length;
}

function validateHandIn(): string[] {
  const shots = readdirSync(requireDir("screenshots"))
    .filter((name) => /\.(png|jpe?g)$/i.test(name))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
  }
  if (!existsSync(join(requireDir("game"), "index.html"))) {
    throw new Error("game/index.html is missing");
  }
  return shots;
}

const shotNames = validateHandIn();
mkdirSync(outputDir, { recursive: true });
const gameEntries = copyTree("game");
const shotEntries = copyTree("screenshots");

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, "dossier.json"), dossier);

console.log(
  `kura hand-in: game entries=${gameEntries} screenshots=${shotEntries} (${shotNames.join(", ")}) dossier=${dossier.length} bytes -> ${outputDir}`,
);
