const keywords = [
  "의정부시 모범음식점",
  "경기도 의정부시 모범음식점",
  "의정부 모범음식점 현황",
];

for (const kw of keywords) {
  const url = `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(kw)}`;
  const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } });
  const html = await res.text();
  const ids = [...html.matchAll(/data\/(\d+)\/fileData/g)].map((m) => m[1]);
  console.log(`\n=== ${kw} ===`, [...new Set(ids)].slice(0, 8));
}
