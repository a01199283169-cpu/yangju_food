const page = await fetch("https://www.data.go.kr/data/3072010/fileData.do", {
  headers: { "User-Agent": "Mozilla/5.0" },
}).then((r) => r.text());

// dump all uddi-like strings
const patterns = [
  ...page.matchAll(/uddi:[a-z0-9-]+_\d+/gi),
  ...page.matchAll(/api\.odcloud\.kr[^"'<\s]+/gi),
  ...page.matchAll(/3072010[^"'<\s]*/g),
];
console.log([...new Set([...patterns].map((m) => m[0]))].join("\n"));

// search page text for 의정부 dataset hints
const idx = page.indexOf("openapi");
console.log("\nopenapi snippet:", page.slice(idx, idx + 500));
