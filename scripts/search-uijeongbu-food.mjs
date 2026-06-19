const keywords = ["의정부 맛집", "의정부시 맛", "경기도 의정부시 음식"];

for (const kw of keywords) {
  const html = await fetch(
    `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(kw)}`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  ).then((r) => r.text());
  const ids = [...new Set([...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]))];
  console.log(`\n=== ${kw} ===`);
  for (const id of ids.slice(0, 5)) {
    const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
      headers: { "User-Agent": "Mozilla/5.0" },
    }).then((r) => r.text());
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1]?.slice(0, 70) ?? "";
    const file = page.match(/atchFileId=(FILE_[^&]+)/)?.[1];
    const rows = page.match(/전체\s*행[\s\S]{0,80}?(\d+)/)?.[1];
    if (/음식|맛|식당|모범/.test(title)) {
      console.log(id, rows, file, title);
    }
  }
}
