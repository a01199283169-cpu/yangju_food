const keywords = [
  "경기도 동두천시_모범음식점",
  "경기도 포천시_맛",
  "경기도 의정부시_모범",
  "동두천시_모범음식점현황",
  "포천시_맛앤멋",
];

for (const kw of keywords) {
  const html = await fetch(
    `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(kw)}`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  ).then((r) => r.text());

  const matches = [...html.matchAll(/data\/(\d+)\/(fileData|openapi)/g)];
  console.log(`\n=== ${kw} ===`);
  for (const m of [...new Set(matches.map((x) => `${x[2]}:${x[1]}`))].slice(0, 6)) {
    const [type, id] = m.split(":");
    const page = await fetch(`https://www.data.go.kr/data/${id}/${type}.do`, {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1]?.slice(0, 75) ?? "";
    const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
    const ns = page.match(/api\.odcloud\.kr\/api\/(\d+\/v1\/uddi:[^"']+)/)?.[1];
    console.log(id, title, file ?? "", ns ? "API:" + ns.slice(0, 50) : "");
  }
}
