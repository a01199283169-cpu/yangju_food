const searches = [
  "동두천 모범음식점",
  "포천 맛앤멋",
  "의정부 모범음식점",
];

for (const kw of searches) {
  const html = await fetch(
    `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(kw)}`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  ).then((r) => r.text());
  const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];
  console.log(`\n=== ${kw} ===`);
  for (const id of ids.slice(0, 4)) {
    const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1]?.slice(0, 70) ?? "";
    const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
    const rows = page.match(/전체\s*행[\s\S]{0,80}?(\d+)/)?.[1];
    console.log(id, rows, file, title);
  }
}
