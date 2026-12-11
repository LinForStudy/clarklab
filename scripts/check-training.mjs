import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

function load(relative, imports = {}, globals = {}) {
  const source = fs.readFileSync(new URL(relative, import.meta.url), "utf8");
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } });
  const testModule = { exports: {} };
  vm.runInNewContext(outputText, {module: testModule, exports: testModule.exports, require: name => {
    if (!(name in imports)) throw new Error(`Unexpected import: ${name}`);
    return imports[name];
  }, URLSearchParams, process: { env: {} }, ...globals});
  return testModule.exports;
}

const training = load("../data/training-project.ts");
const { trainingProject: project, withTrainingProject: merge, trainingContact: contact } = training;
const existing = { id: "existing", slug: "existing", type: "tool", featured: true };
assert.equal(merge([existing])[0].slug, project.slug);
assert.equal(merge([existing, project, project]).filter(item => item.slug === project.slug).length, 1);
assert.equal(merge([existing], { type: "game" }).some(item => item.slug === project.slug), false);
assert.equal(merge([], { featured: false }).length, 0);
assert.equal(merge([], { hero: true }).length, 0);
assert.equal(merge([], { type: "app", featured: true }).length, 1);
assert.equal(contact.phone || contact.wechat || contact.wechatQr, "");

const requests = [];
const api = load("../lib/projects-api.ts", { "@/data/training-project": training }, {
  fetch: async url => { requests.push(url); return { ok: true, status: 200, json: async () => ({items: [existing]}) }; },
});
assert.equal((await api.fetchProjects()).filter(item => item.slug === project.slug).length, 1);
assert.equal((await api.fetchFeaturedProjects())[0].slug, project.slug);
assert.equal((await api.fetchProjects({ type: "game" })).some(item => item.slug === project.slug), false);
assert.ok(requests.at(-1).endsWith("?type=game"));
const before = requests.length;
assert.equal((await api.fetchProjectBySlug(project.slug)).slug, project.slug);
assert.equal(requests.length, before);
const failed = load("../lib/projects-api.ts", { "@/data/training-project": training }, {
  fetch: async () => ({ ok: false, status: 503 }),
});
await assert.rejects(failed.fetchProjects(), /503/);
console.log("Training catalog checks passed: entry, filters, deduplication, contact defaults, API merge and error propagation.");