const page = await fetch(
  "https://data.gg.go.kr/portal/data/service/selectServicePage.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1",
  { headers: { "User-Agent": "Mozilla/5.0" } }
).then((r) => r.text());

const cities = ["포천", "양주", "동두천", "의정부"];
for (const c of cities) {
  const count = (page.match(new RegExp(c, "g")) || []).length;
  console.log(c, "mentions:", count);
}

// JSON-like arrays in page
const jsonHits = [...page.matchAll(/\[\{[^\]]{20,300}\}\]/g)].slice(0, 3);
console.log("\njson arrays:", jsonHits.length);

// search for 업소명 pattern
const names = [...page.matchAll(/업소명[^,\n]{0,40}/g)].slice(0, 5);
console.log(names.map((m) => m[0]).join("\n"));

// IBSheet data variable
const vars = [...page.matchAll(/var\s+(\w+)\s*=\s*(\[|\{)/g)].slice(0, 20);
console.log("\nvars:", vars.map((m) => m[1]).join(", "));
