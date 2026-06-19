const keywords = [
  "의정부시 모범음식점현황",
  "경기도 의정부시 모범음식점 현황",
  "의정부 모범음식점 현황",
];

for (const kw of keywords) {
  const html = await fetch(
    `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(kw)}`,
    { headers: { "User-Agent": "Mozilla/5.0" } }
  ).then((r) => r.text());
  const titles = [...html.matchAll(/class="tit"[^>]*>\s*<a[^>]*>([^<]+)/g)].map((m) =>
    m[1].trim()
  );
  console.log(`\n=== ${kw} ===`);
  titles.slice(0, 8).forEach((t) => console.log("-", t));
}
