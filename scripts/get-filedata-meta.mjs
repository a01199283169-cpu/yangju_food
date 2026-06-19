const ids = ["3072010", "3079041", "15105675"];

for (const id of ids) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/fileData.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  console.log(`\n=== ${id} ===`);
  console.log("title:", page.match(/<title>([^<]+)/)?.[1]?.slice(0, 70));
  const uddi = [...page.matchAll(/uddi:([a-f0-9-]+_[0-9]+)/g)].map((m) => m[0]);
  console.log("uddi:", [...new Set(uddi)]);
  const openapiLink = page.match(/data\/(\d+)\/openapi/);
  console.log("openapi id:", openapiLink?.[1]);
}

// Try odcloud dongducheon with guessed endpoints from infuser list API
const key =
  "280a1940e2b116ae0aca2d27010253b708a1ad05a5ca3a1ca469a0ee751c796a";
const endpoints = [
  "/3072010/v1/uddi:3ffeae3e-a5ad-4b4f-848c-d157aacb8642_202003271013",
];
for (const ep of endpoints) {
  const url = `https://api.odcloud.kr/api${ep}?serviceKey=${key}&page=1&perPage=100`;
  const j = await fetch(url).then((r) => r.json());
  console.log("\ntry", ep, "->", j.totalCount ?? j.code, j.msg ?? "");
}
