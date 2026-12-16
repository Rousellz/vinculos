const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const path = require("node:path");
const read = p => fs.readFileSync(path.join(__dirname, p), "utf8");
const scripts = [...read("index.html").matchAll(/<script defer src="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(scripts, ["data.js", "labs.js", "dynamics.js", "app.js"]);
for (const script of scripts) new vm.Script(read(script), {filename: script});
const course = {};
vm.runInNewContext(read("data.js"), {window: course}, {timeout: 2000});
assert.equal(course.DATA.length, 8);
let total = 0;
for (const [i, cap] of course.DATA.entries()) {
  const topics = cap.lesson.topics;
  assert.equal(topics.length, 4);
  assert.equal(cap.quiz.length, 4);
  assert.equal(cap.lesson.words, topics.reduce((n, t) => n + t.words, 0));
  assert(cap.lesson.words >= 6000);
  for (const t of topics) {
    assert(t.concept && t.objective && t.take && t.probe.question && t.blocks.length, t.title);
    assert(t.refs.length, t.title);
  }
  for (const res of cap.catalog) assert(new URL(res.url).protocol === "https:");
  assert(fs.existsSync(path.join(__dirname, "img", (i + 1) + ".webp")));
  total += Math.round(cap.lesson.words / 200);
}
console.log("8 capítulos, 32 temas, " + total + " minutos estimados.");
if (process.argv[2]) {
  const html = fs.readFileSync(process.argv[2], "utf8");
  const js = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
  assert.equal(js.length, scripts.length + 1);
  for (const code of js) new vm.Script(code);
  assert.equal(js[1].trim(), read("data.js").trim());
  assert.equal((html.match(/data:image\/webp;base64,/g) || []).length, 9);
  assert.equal((html.match(/data:font\/woff;base64,/g) || []).length, 4);
  assert(!/<script [^>]*src=|<link rel="stylesheet"|img\/\$\{/.test(html));
  console.log("HTML autónomo verificado.");
}
