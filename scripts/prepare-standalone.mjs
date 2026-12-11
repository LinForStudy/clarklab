import { copyFileSync, cpSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const standaloneDir = join(root, ".next", "standalone");
const nextStaticDir = join(root, ".next", "static");
const standaloneNextDir = join(standaloneDir, ".next");
const publicDir = join(root, "public");

if (!existsSync(join(standaloneDir, "server.js"))) {
  throw new Error("Missing .next/standalone/server.js. Run next build before preparing standalone output.");
}

mkdirSync(standaloneNextDir, { recursive: true });
cpSync(nextStaticDir, join(standaloneNextDir, "static"), { recursive: true, force: true });
cpSync(publicDir, join(standaloneDir, "public"), { recursive: true, force: true });

const trainingContentDir = join(root, "content", "knowledge", "02-招生项目");
const trainingOutputDir = join(standaloneDir, "content", "knowledge", "02-招生项目");
const trainingNote = "low-altitude-training.md";
mkdirSync(trainingOutputDir, { recursive: true });
copyFileSync(join(trainingContentDir, trainingNote), join(trainingOutputDir, trainingNote));
console.log("Prepared standalone output with static assets and training content.");
