import fs from "node:fs";
import vm from "node:vm";

const sourcePath = new URL("../data/projects.ts", import.meta.url);
let source = fs.readFileSync(sourcePath, "utf8");
source = source.replace(/^export type .*?;\r?$/gm, "");
source = source.replace("export const projects:Project[]=", "const projects=");
source = source.replace(/const base=\(p:.*?\):Project=>/, "const base=(p)=>");
const tail = source.indexOf("export const statusText");
if (tail < 0) throw new Error("Unable to find project collection boundary.");
source = `${source.slice(0, tail)}\nJSON.stringify(projects)`;
const projects = vm.runInNewContext(source, {}, { filename: "data/projects.ts" });
process.stdout.write(projects);