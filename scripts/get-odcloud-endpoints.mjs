const ids = ["3072010", "3079041", "15105675"];

for (const id of ids) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/openapi.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  console.log(`\n=== ${id} ===`);
  console.log("title:", page.match(/<title>([^<]+)/)?.[1]?.slice(0, 70));
  const uddi = page.match(/uddi:[a-f0-9-]+_[0-9]+/g);
  console.log("uddi:", uddi);
  const ns = page.match(/api\.odcloud\.kr\/api\/(\d+)/g);
  console.log("namespace:", ns);
}
