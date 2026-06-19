const res = await fetch(
  "https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=" +
    encodeURIComponent("의정부"),
  { headers: { "User-Agent": "Mozilla/5.0" } }
);
const html = await res.text();
const openapiIds = [
  ...new Set([...html.matchAll(/data\/(\d+)\/openapi/g)].map((m) => m[1])),
];
console.log("openapi ids", openapiIds.slice(0, 15));

for (const id of openapiIds.slice(0, 10)) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/openapi.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const ns = page.match(/namespace=(\d+)\/v1/)?.[1];
  const title = page.match(/<title>([^<]+)<\/title>/)?.[1] ?? "";
  if (ns && /음식|모범|식품/.test(title)) {
    console.log(id, ns, title.slice(0, 70));
  }
}
