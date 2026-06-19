const ids = ["15057674", "15057234", "3072010", "15105675"];

for (const id of ids) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/openapi.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const title = page.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const endpoints = [
    ...page.matchAll(/https:\/\/api\.odcloud\.kr\/api\/(\d+\/v1\/uddi:[^"'<\s]+)/g),
  ].map((m) => m[1]);
  const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
  console.log(`\n${id}: ${title.slice(0, 70)}`);
  console.log(" files:", file);
  console.log(" apis:", [...new Set(endpoints)].slice(0, 3).join("\n  "));
}

// fileData for 15057674
const fd = await fetch("https://www.data.go.kr/data/15057674/fileData.do", {
  headers: { "User-Agent": "Mozilla/5.0" },
}).then((r) => r.text());
console.log("\n15057674 fileData title:", fd.match(/<title>([^<]+)/)?.[1]);
console.log("file:", fd.match(/atchFileId=(FILE_[^&]+)/)?.[1]);
