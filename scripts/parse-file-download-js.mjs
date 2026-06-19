const js = await fetch("https://file.localdata.go.kr/res/js/app/file-download.js", {
  headers: { "User-Agent": "Mozilla/5.0" },
}).then((r) => r.text());

console.log("length", js.length);
const urls = [...js.matchAll(/["'](\/[^"']+|https?:[^"']+)["']/g)].map((m) => m[1]);
console.log([...new Set(urls)].filter((u) => /file|down|csv|api/i.test(u)).join("\n"));

const fns = [...js.matchAll(/function\s+(\w+)/g)].map((m) => m[1]);
console.log("\nfunctions:", fns.join(", "));

console.log("\nsnippet:", js.slice(0, 1500));
