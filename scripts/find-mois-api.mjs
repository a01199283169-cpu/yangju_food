const html = await fetch(
  "https://www.data.go.kr/tcs/dss/selectDataSetList.do?keyword=" +
    encodeURIComponent("행정안전부_모범음식점정보 조회"),
  { headers: { "User-Agent": "Mozilla/5.0" } }
).then((r) => r.text());

const ids = [...new Set([...html.matchAll(/data\/(\d+)\/openapi/g)].map((m) => m[1]))];
for (const id of ids.slice(0, 5)) {
  const page = await fetch(`https://www.data.go.kr/data/${id}/openapi.do`, {
    headers: { "User-Agent": "Mozilla/5.0" },
  }).then((r) => r.text());
  const title = page.match(/<title>([^<]+)/)?.[1]?.slice(0, 70);
  const api = page.match(/api\.odcloud\.kr\/api\/(\d+\/v1\/uddi:[^"'<\s]+)/)?.[1];
  console.log(id, title, api ?? "");
}
