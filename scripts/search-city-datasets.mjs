const cities = ["포천", "양주", "동두천", "의정부"];

for (const city of cities) {
  const url = `https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=${encodeURIComponent(`${city} 모범음식점`)}`;
  const html = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } }).then(
    (r) => r.text()
  );
  const ids = [...new Set([...html.matchAll(/data\/(\d+)\//g)].map((m) => m[1]))].slice(
    0,
    8
  );
  console.log(`\n=== ${city} dataset ids ===`, ids.join(", "));
}
