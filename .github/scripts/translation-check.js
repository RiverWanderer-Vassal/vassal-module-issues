// The check on a wrong-translation report (core ccue.vassal.TranslationReport; Mark, 20 Dec 2026: "automation should
// verify the proposed translation in these cases"). Free and mechanical: it finds the module text the words shown come
// from, and checks that the suggestion keeps what the module fills in ({0}...), its markup and its line breaks. Whether
// the words mean the right thing is judged by Claude when reports are triaged (Mark's choice, 20 Dec 2026).
// Used by .github/workflows/translation-check.yml; `node translation-check.js <issue body file> <strings json> [<en json>]`
// runs it by hand and prints the comment.
const MARK = "<!-- ccue-translation v1 -->";
// the module's label -> its public repository (strings in tools/i18n/<lang>.json on main)
const REPOS = {
  "mod: C&C Napoleonics UE": "RiverWanderer-Vassal/ccnapoleonics-ue",
  "mod: C&C Ancients UE": "RiverWanderer-Vassal/ccancients-ue",
  "mod: C&C Medieval UE": "RiverWanderer-Vassal/ccmedieval-ue",
  "mod: C&C Samurai Battles UE": "RiverWanderer-Vassal/ccsamuraibattles-ue",
};
const GMT = /^(cardtext|tactext|arc|scen)\./;   // GMT's wording: in the private art repository, not looked at here

function parse(body) {
  if (!body || !body.includes(MARK)) return null;
  const lang = (body.match(/\*\*Language:\*\* (\S+)/) || [])[1];
  const block = name => { const m = body.match(new RegExp("\\*\\*" + name + ":\\*\\*\\n(`{3,})text\\n([\\s\\S]*?)\\n\\1")); return m ? m[2] : null; };
  return { lang, shown: block("Shown now"), suggested: block("Suggested") };
}
const strip = s => s.replace(/<br\s*\/?>/gi, "\n").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/''/g, "'");
const norm = s => strip(s).replace(/\s+/g, " ").trim().toLowerCase();
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// a string's text as a pattern: each {n} (or {n,choice,...}) matches what the module fills in
function pattern(value) {
  const parts = norm(value).split(/(\{\d+(?:[|,][^{}]*)?\})/);
  const order = [];
  const src = parts.map(p => { const m = p.match(/^\{(\d+)/); if (m) { order.push(+m[1]); return "(.+?)"; } return esc(p); }).join("");
  const literal = parts.filter(p => !/^\{\d/.test(p)).join("").replace(/\s+/g, "").length;
  return { re: new RegExp(src), order, literal };
}
function find(strings, shown) {
  const s = norm(shown), hits = [];
  for (const [key, value] of Object.entries(strings)) {
    if (typeof value !== "string" || !value.trim()) continue;
    const v = norm(value); if (!v) continue;
    let how = null, fills = [];
    if (v === s) how = "exact";
    else { const p = pattern(value); const m = s.match(new RegExp("^" + p.re.source + "$")) || s.match(p.re);
      if (m && p.order.length && p.literal >= 4 && p.literal >= 0.4 * s.replace(/\s+/g, "").length) { how = m[0] === s ? "exact" : "part"; fills = p.order.map((n, i) => [n, m[i + 1]]); }
      else if (v.includes(s) && s.length >= 6) how = "within";
      else if (s.includes(v) && v.length >= 12) how = "part"; }
    if (how) hits.push({ key, value, how, fills });
  }
  const rank = { exact: 0, part: 1, within: 2 };
  hits.sort((a, b) => rank[a.how] - rank[b.how] || b.value.length - a.value.length);
  return hits.slice(0, 5);
}
function checks(hit, shown, suggested) {
  const out = []; let ok = true;
  const sug = suggested.trim();
  if (norm(sug) === norm(shown)) { out.push("✗ The suggestion is the same as the words shown."); ok = false; }
  // what the module fills in ({0}...) must still be there, so the new text can keep its placeholders
  for (const [n, fill] of hit.fills) {
    if (norm(sug).includes(fill)) out.push(`✓ Keeps what fills in {${n}} (“${fill}”).`);
    else { out.push(`✗ “${fill}” (filled in for {${n}}) is not in the suggestion: the new text needs {${n}} where it goes.`); ok = false; }
  }
  const lines = v => strip(v).trim().split("\n").length;
  if (lines(hit.value) !== sug.split("\n").length) out.push(`• Line breaks: the module's text has ${lines(hit.value)} line(s), the suggestion ${sug.split("\n").length}.`);
  const tags = (hit.value.match(/<\/?[a-z][^>]*>/gi) || []);
  if (tags.length) out.push(`• The module's text has markup (${[...new Set(tags.map(t => t.replace(/\s.*$/, ">").replace(/>>$/, ">")))].join(" ")}): the fix keeps it.`);
  // the suggestion as the strings file would hold it: fills back to {n}
  let proposed = sug; for (const [n, fill] of hit.fills) { const i = proposed.toLowerCase().indexOf(fill); if (i >= 0) proposed = proposed.slice(0, i) + `{${n}}` + proposed.slice(i + fill.length); }
  if (/\{\d/.test(hit.value) && /'/.test(proposed)) proposed = proposed.replace(/'/g, "''");   // MessageFormat: an apostrophe doubled
  return { ok, out, proposed };
}
function comment(r, strings, en, repo) {
  if (!r || !r.lang || r.shown == null || r.suggested == null) return { body: "Translation check: this report's layout could not be read, so it was not checked.", labels: ["translation", "translation: needs a look"] };
  const hits = strings ? find(strings, r.shown) : [];
  const L = [`**Translation check** (${r.lang}; automatic, checks form only: whether the words mean the right thing is checked when the report is triaged)`, ""];
  let ok = false;
  if (!strings) L.push(`✗ The module's ${r.lang} strings could not be read${repo ? " from " + repo : ""}.`);
  else if (!hits.length) L.push("✗ No module text matches the words shown. It may be GMT's wording (cards, tacticians, Army Reference Cards, scenarios), which lives in a private repository, or the words were not copied exactly.");
  else {
    const h = hits[0], c = checks(h, r.shown, r.suggested); ok = c.ok && h.how !== "within";
    L.push(`Found in \`${h.key}\`${h.how === "exact" ? "" : h.how === "within" ? " (the words shown are part of it)" : " (part of a longer line)"}.`, "");
    if (en && en[h.key]) L.push("English: `" + en[h.key].replace(/`/g, "'") + "`");
    L.push("Now: `" + h.value.replace(/`/g, "'") + "`", "Proposed: `" + c.proposed.replace(/`/g, "'") + "`", "", ...c.out);
    if (GMT.test(h.key)) { L.push("", "This is GMT's wording: the fix goes in the private art repository."); }
    if (hits.length > 1) L.push("", "Also matched: " + hits.slice(1).map(x => "`" + x.key + "`").join(", "));
  }
  return { body: L.join("\n"), labels: ["translation", ok ? "translation: checks pass" : "translation: needs a look"] };
}
module.exports = { MARK, REPOS, parse, find, checks, comment };

if (require.main === module) {
  const fs = require("fs"), [body, s, e] = process.argv.slice(2);
  const r = comment(parse(fs.readFileSync(body, "utf8")), JSON.parse(fs.readFileSync(s, "utf8")), e ? JSON.parse(fs.readFileSync(e, "utf8")) : null);
  console.log(r.body + "\n\nlabels: " + r.labels.join(", "));
}
