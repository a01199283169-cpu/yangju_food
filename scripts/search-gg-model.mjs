const keywords = [
  "경기도 의정부시 모범음식점",
  "의정부시 모범음식점현황",
  "경기도 모범음식점",
  "경기도_모범음식점",
];

for (const kw of keywords) {
  const url = `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(kw)}`;
  const html = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } }).then(
    (r) => r.text()
  );
  const items = [...html.matchAll(/data\/(\d+)\/(fileData|openapi)/g)].map(
    (m) => `${m[2]}:${m[1]}`
  );
  console.log(`\n=== ${kw} ===`);
  console.log([...new Set(items)].slice(0, 10).join("\n"));
}

// 의정부 openapi 상세
for (const id of ["15059364", "15057420", "15063977", "15059092"]) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/openapi.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const title = page.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  const ns = page.match(/namespace=(\d+)\/v1\/uddi:([^&"']+)/)?.[0] ?? "";
  console.log("\n", id, title.slice(0, 60));
  if (/음식|모범|식품|위생/.test(title)) console.log(" ", ns);
}
