const ids = [
  "3071314",
  "3044660",
  "3036179",
  "15069083",
  "15109434",
  "15009613",
  "15057674",
  "15058694",
];

for (const id of ids) {
  for (const type of ["fileData", "openapi"]) {
    const page = await fetch(`https://www.data.go.kr/data/${id}/${type}.do`, {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    if (page.includes("404") || page.length < 500) continue;
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
    const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
    const rows = page.match(/전체\s*행[\s\S]{0,80}?(\d+)/)?.[1];
    const ns = page.match(/namespace=(\d+)\/v1\/uddi:([^&"']+)/)?.[0];
    console.log(`\n${type}:${id}`);
    console.log(" ", title.slice(0, 80));
    if (file) console.log("  file:", file, "rows:", rows);
    if (ns) console.log("  api:", ns);
  }
}
