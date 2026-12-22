// Validates registry.json and refreshes the extension table in README.md: node check.js [--online]
// --online also checks that each repo and pinned sha exists on GitHub (uses GITHUB_TOKEN if set).
const fs = require("fs");
const list = JSON.parse(fs.readFileSync(__dirname + "/registry.json", "utf8"));
const names = new Set();
// The same rules the store applies before it runs anything.
const rel = (p) => typeof p === "string" && /^[\w./-]+$/.test(p) && !p.startsWith("/") && !p.split("/").includes("..");
const cmdOk = (c) => Array.isArray(c) && (c[0] === "node" || c[0] === "sh") && c.length > 1 && !c[1].startsWith("-")
  && c.slice(1).every(rel) && !(c[0] === "sh" && c.includes("-c"));
for (const e of list) {
  for (const k of ["name", "title", "description", "author", "repo"]) if (typeof e[k] !== "string" || !e[k]) throw new Error(`${e.name}: missing ${k}`);
  if (!/^[\w.-]+$/.test(e.name)) throw new Error(`${e.name}: bad name`);
  if (!/^[\w.-]+\/[\w.-]+$/.test(e.repo)) throw new Error(`${e.name}: bad repo`);
  for (const k of ["dir", "lua"]) if (e[k] !== undefined && !rel(e[k])) throw new Error(`${e.name}: bad ${k}`);
  for (const k of ["install", "remove"]) if (e[k] !== undefined && !cmdOk(e[k])) throw new Error(`${e.name}: bad ${k}: use ["node"|"sh", "file", ...plain args]`);
  if (e.sha !== undefined && !/^[0-9a-f]{40}$/.test(e.sha)) throw new Error(`${e.name}: sha must be a full 40-char commit`);
  if (!e.manual && !e.install && !e.lua) throw new Error(`${e.name}: needs install, lua or manual`);
  if (names.has(e.name)) throw new Error(`${e.name}: duplicate`);
  names.add(e.name);
}
const rows = list.map((e) => `| [${e.title}](https://github.com/${e.repo}) | ${e.description} | ${e.shortcut ? "`" + e.shortcut + "`" : ""} | ${e.author} |`);
const table = ["| Extension | What it does | Shortcut | Author |", "| --- | --- | --- | --- |", ...rows].join("\n");
const p = __dirname + "/README.md", md = fs.readFileSync(p, "utf8");
fs.writeFileSync(p, md.replace(/<!-- list -->[\s\S]*<!-- \/list -->/, `<!-- list -->\n${table}\n<!-- /list -->`));
console.log(`ok, ${list.length} extensions`);

if (process.argv.includes("--online")) (async () => {
  const headers = { "user-agent": "rex-registry-check", ...(process.env.GITHUB_TOKEN && { authorization: `Bearer ${process.env.GITHUB_TOKEN}` }) };
  for (const e of list) for (const u of [`repos/${e.repo}`, ...(e.sha ? [`repos/${e.repo}/commits/${e.sha}`] : [])]) {
    const r = await fetch(`https://api.github.com/${u}`, { headers });
    if (r.status !== 200) { console.error(`${e.name}: ${u} returned ${r.status}`); process.exitCode = 1; }
  }
  if (!process.exitCode) console.log("online ok");
})();
