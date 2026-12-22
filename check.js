// Validates registry.json and refreshes the extension table in README.md: node check.js
const fs = require("fs");
const list = JSON.parse(fs.readFileSync(__dirname + "/registry.json", "utf8"));
const names = new Set();
for (const e of list) {
  for (const k of ["name", "title", "description", "author", "repo"]) if (typeof e[k] !== "string" || !e[k]) throw new Error(`${e.name}: missing ${k}`);
  if (!/^[\w.-]+\/[\w.-]+$/.test(e.repo)) throw new Error(`${e.name}: bad repo`);
  if (!e.manual && !e.install && !e.lua) throw new Error(`${e.name}: needs install, lua or manual`);
  if (names.has(e.name)) throw new Error(`${e.name}: duplicate`);
  names.add(e.name);
}
const rows = list.map((e) => `| [${e.title}](https://github.com/${e.repo}) | ${e.description} | ${e.shortcut ? "`" + e.shortcut + "`" : ""} | ${e.author} |`);
const table = ["| Extension | What it does | Shortcut | Author |", "| --- | --- | --- | --- |", ...rows].join("\n");
const p = __dirname + "/README.md", md = fs.readFileSync(p, "utf8");
fs.writeFileSync(p, md.replace(/<!-- list -->[\s\S]*<!-- \/list -->/, `<!-- list -->\n${table}\n<!-- /list -->`));
console.log(`ok, ${list.length} extensions`);
