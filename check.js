// Validates registry.json: node check.js
const list = JSON.parse(require("fs").readFileSync(__dirname + "/registry.json", "utf8"));
const names = new Set();
for (const e of list) {
  for (const k of ["name", "title", "description", "author", "repo"]) if (typeof e[k] !== "string" || !e[k]) throw new Error(`${e.name}: missing ${k}`);
  if (!/^[\w.-]+\/[\w.-]+$/.test(e.repo)) throw new Error(`${e.name}: bad repo`);
  if (!e.manual && !e.install && !e.lua) throw new Error(`${e.name}: needs install, lua or manual`);
  if (names.has(e.name)) throw new Error(`${e.name}: duplicate`);
  names.add(e.name);
}
console.log(`ok, ${list.length} extensions`);
