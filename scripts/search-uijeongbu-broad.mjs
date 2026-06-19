const keywords = [
  "경기도 의정부시_우수",
  "경기도 의정부시_지정",
  "경기도 의정부시_외식",
  "경기도 의정부시_맛",
  "의정부시청 음식",
];

for (const kw of keywords) {
  const html = await fetch(
    `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(kw)}`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  ).then((r) => r.text());
  const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];
  console.log(`\n=== ${kw} (${ids.length}) ===`);
  for (const id of ids.slice(0, 6)) {
    const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1]?.slice(0, 75) ?? "";
    if (/음식|맛|식당|모범|외식|식품접객/.test(title)) {
      console.log(id, title);
    }
  }
}
