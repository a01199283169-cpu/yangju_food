const openapiIds = ["15052324", "15057637", "15032941"];

for (const id of openapiIds) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/openapi.do`, {
    headers: { "User-Agent": "Mozilla/5.0", Accept: "text/html" },
  }).then((r) => r.text());
  console.log(`\n=== openapi ${id} ===`);
  console.log("title:", page.match(/<title>([^<]+)/)?.[1]?.slice(0, 75));
  const api = page.match(/api\.odcloud\.kr\/api\/(\d+\/v1\/uddi:[^"'<\s]+)/)?.[1];
  console.log("endpoint:", api);
}

// Test pocheon API if found
const key =
  "280a1940e2b116ae0aca2d27010253b708a1ad05a5ca3a1ca469a0ee751c796a";
const pocheonEp =
  "/15105675/v1/uddi:266dce4b-f24d-4d8a-a5db-9094c303f371_202001021740";
for (const ep of [
  pocheonEp,
  "/3070764/v1/uddi:266dce4b-f24d-4d8a-a5db-9094c303f371_202001021740",
]) {
  const j = await fetch(
    `https://api.odcloud.kr/api${ep}?serviceKey=${key}&page=1&perPage=5`
  ).then((r) => r.json());
  console.log("\n", ep, "->", j.totalCount ?? j.code, j.msg ?? "");
}
