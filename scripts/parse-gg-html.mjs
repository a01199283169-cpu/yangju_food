const page = await fetch(
  "https://data.gg.go.kr/portal/data/service/selectServicePage.do?infId=85K5H77PWPLDL7B4TNMK507168&infSeq=1",
  { headers: { "User-Agent": "Mozilla/5.0" } }
).then((r) => r.text());

const patterns = ["csv", "CSV", "download", "Download", "fileType", "fn_", "ajax"];
for (const p of patterns) {
  const idx = page.indexOf(p);
  if (idx >= 0) {
    console.log(`\n=== ${p} @ ${idx} ===`);
    console.log(page.slice(Math.max(0, idx - 80), idx + 200));
  }
}

// search for uddi endpoints in page
const uddi = [...page.matchAll(/uddi:[a-f0-9-]+_[0-9]+/g)].map((m) => m[0]);
console.log("\nuddi:", [...new Set(uddi)]);

// search openapi paths
const apis = [...page.matchAll(/\/api\/[^"'\s]+/g)].map((m) => m[0]);
console.log("\napi paths:", [...new Set(apis)].slice(0, 15));
